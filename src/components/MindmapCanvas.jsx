import { useState, useCallback, useEffect, useMemo } from 'react';
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  Handle,
  Position,
  Background,
  ReactFlowProvider,
  useReactFlow,
  getBezierPath,
  BaseEdge
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { MODULES, TOPICS } from '../data';
import './MindmapCanvas.css';

// ---- Custom Edges ----

function BezierCrossEdge({ id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, style, markerEnd }) {
  const [edgePath] = getBezierPath({ sourceX, sourceY, sourcePosition, targetX, targetY, targetPosition });
  return <BaseEdge id={id} path={edgePath} style={style} markerEnd={markerEnd} />;
}

const edgeTypes = {
  bezierCross: BezierCrossEdge,
};

// ---- Custom Nodes ----

function CenterNode({ data }) {
  return (
    <div className={`mn-center ${data.hovered ? 'hov' : ''} ${data.pathActive ? 'path-active' : ''} ${data.dimmed ? 'dimmed' : ''}`}
      onPointerEnter={() => data.setHovered('center')}
      onPointerLeave={() => data.setHovered(null)}>
      <Handle type="source" position={Position.Top} style={{ top: '50%', left: '50%', opacity: 0 }} />
      <Handle type="target" position={Position.Top} style={{ top: '50%', left: '50%', opacity: 0 }} />
      <div className="mn-center-body">
        <div className="mn-center-ring" />
        <div className="mn-center-title">Keuzemodule<br/>Cybersecurity</div>
        <div className="mn-center-sub">CyBOK · CGI</div>
      </div>
    </div>
  );
}

function ModuleNode({ data }) {
  const isExp = data.isExpanded;
  return (
    <div className={`mn-mod ${isExp ? 'expanded' : ''} ${data.hovered ? 'hov' : ''} ${data.pathActive ? 'path-active' : ''} ${data.dimmed ? 'dimmed' : ''}`}
      style={{ '--c': data.color }}
      onPointerEnter={() => data.setHovered(`m${data.mi}`)}
      onPointerLeave={() => data.setHovered(null)}
      onDoubleClick={() => data.onDoubleClick(`m${data.mi}`)}>
      <Handle type="target" position={Position.Top} style={{ top: '50%', left: '50%', opacity: 0 }} />
      <Handle type="source" position={Position.Top} style={{ top: '50%', left: '50%', opacity: 0 }} />
      <div className="mn-mod-body">
        <div className="mn-mod-ring" />
        <span className="mn-mod-num">Module {data.number}</span>
        <span className="mn-mod-name">{data.title}</span>
        <span className="mn-mod-hint">{isExp ? 'Klik om te sluiten' : `${data.topicCount} onderwerpen`}</span>
      </div>
    </div>
  );
}

function TopicNode({ data }) {
  const isSel = data.isSelected;
  const isPulse = data.topic.voorbeeldvraag;
  return (
    <div className={`mn-topic ${isSel ? 'selected' : ''} ${data.hovered ? 'hov' : ''} ${data.pathActive ? 'path-active' : ''} ${data.dimmed ? 'dimmed' : ''} ${isPulse ? 'cgi-pulse' : ''}`}
      style={{ '--c': data.color }}
      onPointerEnter={() => data.setHovered(`t-${data.topic.id}`)}
      onPointerLeave={() => data.setHovered(null)}>
      <Handle type="target" position={Position.Top} style={{ top: '70%', left: '70%', opacity: 0 }} />
      <Handle type="source" position={Position.Top} style={{ top: '70%', left: '70%', opacity: 0 }} />
      <div className="mn-topic-body">
        <span className="mn-topic-dot" />
        <span className="mn-topic-label">{data.topic.label}</span>
        {isPulse && <span className="mn-topic-cgi">CGI</span>}
      </div>
    </div>
  );
}

const nodeTypes = {
  center: CenterNode,
  module: ModuleNode,
  topic: TopicNode,
};

// ---- Layout Generator ----

function generateLayout() {
  const nodes = [];
  const edges = [];
  const moduleRadius = 600; // Increased spacing significantly
  const topicRadius = 380; // Pushed topics further from modules
  const moduleAngles = [-90, 30, 150];
  const origin = [0.5, 0.5];

  nodes.push({
    id: 'center',
    type: 'center',
    position: { x: 0, y: 0 },
    origin,
    data: {},
  });

  MODULES.forEach((mod, mi) => {
    const aRad = (moduleAngles[mi] * Math.PI) / 180;
    const mx = Math.cos(aRad) * moduleRadius;
    const my = Math.sin(aRad) * moduleRadius;

    nodes.push({
      id: `m${mi}`,
      type: 'module',
      position: { x: mx, y: my },
      origin,
      data: { mi, number: mod.number, title: mod.title, color: mod.color, topicCount: TOPICS.filter(t => t.moduleIndex === mi).length },
    });

    edges.push({
      id: `e-center-m${mi}`,
      source: 'center',
      target: `m${mi}`,
      type: 'straight',
      animated: true,
      style: { stroke: mod.color, strokeWidth: 3, opacity: 0.5 },
      zIndex: -1,
    });

    const topics = TOPICS.filter(t => t.moduleIndex === mi);
    // Sort just in case order isn't perfect, though data.js is strictly ordered
    topics.sort((a, b) => a.order - b.order);

    const spreadDeg = 32;

    topics.forEach((topic, ti) => {
      // Reversing offset to draw clockwise (top-to-bottom reading order)
      const offset = ((topics.length - 1) / 2 - ti) * spreadDeg;
      const tRad = ((moduleAngles[mi] + offset) * Math.PI) / 180;
      const tx = Math.cos(tRad) * topicRadius;
      const ty = Math.sin(tRad) * topicRadius;

      nodes.push({
        id: `t-${topic.id}`,
        type: 'topic',
        parentId: `m${mi}`,
        position: { x: tx, y: ty },
        origin,
        data: { topic, color: mod.color, mi },
      });

      edges.push({
        id: `e-m${mi}-t${topic.id}`,
        source: `m${mi}`,
        target: `t-${topic.id}`,
        type: 'straight',
        animated: true,
        style: { stroke: mod.color, strokeWidth: 2, opacity: 0.3 },
        hidden: true,
        zIndex: -1,
      });
    });
  });

  return { initialNodes: nodes, initialEdges: edges };
}

// ==== Flow Engine ====
function FlowEngine({ selectedModule, selectedTopic, activeCybok, onSelectModule, onSelectTopic, onGoHome }) {
  const { fitView } = useReactFlow();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [hoveredNode, setHoveredNode] = useState(null);

  // Initialize
  useEffect(() => {
    const { initialNodes, initialEdges } = generateLayout();
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [setNodes, setEdges]);

  // Focus Mode
  const handleFocus = useCallback((nodeId) => {
    fitView({ nodes: [{ id: nodeId }], duration: 800, padding: 0.5, maxZoom: 1.2 });
  }, [fitView]);

  // Sync state into node and edge data for rendering
  useEffect(() => {
    // Determine path tracing targets
    let activePaths = new Set();
    if (hoveredNode) {
      activePaths.add('center');
      if (hoveredNode.startsWith('m')) {
        activePaths.add(hoveredNode);
        activePaths.add(`e-center-${hoveredNode}`);
        TOPICS.filter(t => t.moduleIndex === parseInt(hoveredNode[1])).forEach(t => {
          activePaths.add(`t-${t.id}`);
          activePaths.add(`e-${hoveredNode}-t${t.id}`);
        });
      } else if (hoveredNode.startsWith('t-')) {
        activePaths.add(hoveredNode);
        const t = TOPICS.find(x => x.id === hoveredNode.slice(2));
        if (t) {
          activePaths.add(`m${t.moduleIndex}`);
          activePaths.add(`e-center-m${t.moduleIndex}`);
          activePaths.add(`e-m${t.moduleIndex}-t${t.id}`);
        }
      }
    }

    setNodes(nds => nds.map(n => {
      const isExpanded = selectedModule === n.data.mi;
      const isPathActive = activePaths.has(n.id);
      
      return {
        ...n,
        hidden: n.type === 'topic' ? selectedModule !== n.data.mi : false,
        data: {
          ...n.data,
          isExpanded,
          isSelected: !!(n.type === 'topic' && selectedTopic === n.data.topic.id),
          hovered: hoveredNode === n.id,
          setHovered: setHoveredNode,
          onDoubleClick: handleFocus,
          pathActive: isPathActive,
          dimmed: hoveredNode ? !isPathActive : !!(
            (activeCybok && n.type === 'topic' && !n.data.topic.cybokAreas.includes(activeCybok)) ||
            (selectedModule !== null && n.type === 'topic' && n.data.topic.moduleIndex !== selectedModule) ||
            (selectedModule !== null && n.type === 'module' && n.data.mi !== selectedModule)
          )
        }
      };
    }));

    setEdges(eds => eds.map(e => {
      let hidden = e.hidden;
      if (e.id.startsWith('e-m')) {
        const miStr = e.source.replace('m', '');
        hidden = parseInt(miStr) !== selectedModule;
      }
      
      const isPathActive = activePaths.has(e.id);
      const isCross = e.id.startsWith('cross-');

      return {
        ...e,
        hidden,
        animated: isPathActive || isCross,
        style: {
          ...e.style,
          opacity: hoveredNode ? (isPathActive ? 1 : 0.05) : (isCross ? 0.6 : (e.id.startsWith('e-center-') ? 0.5 : 0.3)),
          strokeWidth: isPathActive ? (e.id.startsWith('e-center-') ? 4 : 3) : (e.id.startsWith('e-center-') ? 3 : 2),
        }
      };
    }));

  }, [selectedModule, selectedTopic, hoveredNode, activeCybok, handleFocus, setNodes, setEdges]);

  // Cross-connections
  useEffect(() => {
    setEdges(eds => {
      const baseEdges = eds.filter(e => !e.id.startsWith('cross-'));
      if (!selectedTopic) return baseEdges;

      const topic = TOPICS.find(t => t.id === selectedTopic);
      if (!topic || !topic.verbindingen) return baseEdges;

      const crossEdges = topic.verbindingen.map(targetId => ({
        id: `cross-${topic.id}-${targetId}`,
        source: `t-${topic.id}`,
        target: `t-${targetId}`,
        type: 'bezierCross',
        animated: true,
        style: { stroke: '#e966ff', strokeWidth: 3, opacity: 0.6, filter: 'drop-shadow(0 0 4px #e966ff)' },
        zIndex: 10, // Bring to front
      }));

      return [...baseEdges, ...crossEdges];
    });
  }, [selectedTopic, setEdges]);

  const onNodeClick = useCallback((event, node) => {
    if (node.type === 'center') {
      onGoHome();
    } else if (node.type === 'module') {
      if (selectedModule === node.data.mi) onGoHome();
      else onSelectModule(node.data.mi);
    } else if (node.type === 'topic') {
      onSelectTopic(node.data.topic.id);
    }
  }, [selectedModule, onGoHome, onSelectModule, onSelectTopic]);

  const onPaneClick = useCallback(() => {
    fitView({ duration: 800 });
  }, [fitView]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={onNodeClick}
      onPaneClick={onPaneClick}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      fitView
      fitViewOptions={{ padding: 0.5, maxZoom: 1 }}
      minZoom={0.1}
      maxZoom={2}
      proOptions={{ hideAttribution: true }}
      nodesDraggable={true}
      nodesConnectable={false}
    >
      <Background gap={40} size={2} color="rgba(129,236,255,0.05)" />
    </ReactFlow>
  );
}

export default function MindmapCanvas(props) {
  return (
    <div className="mm-wrap">
      <ReactFlowProvider>
        <FlowEngine {...props} />
      </ReactFlowProvider>
    </div>
  );
}
