import { useState, useCallback, useEffect } from 'react';
import { MODULES, TOPICS, FLOW_PATH } from './data';
import Landing from './components/Landing';
import Topbar from './components/Topbar';
import GrowthSidebar from './components/GrowthSidebar';
import MindmapCanvas from './components/MindmapCanvas';
import CybokBar from './components/CybokBar';
import DetailPanel from './components/DetailPanel';
import FlowBar from './components/FlowBar';
import SearchModal from './components/SearchModal';
import ReflectieModal from './components/ReflectieModal';
import Particles from './components/Particles';
import './App.css';

export default function App() {
  const [started, setStarted] = useState(false);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [activeCybok, setActiveCybok] = useState(null);
  const [flowIndex, setFlowIndex] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [showReflectie, setShowReflectie] = useState(false);

  const handleStart = useCallback(() => setStarted(true), []);

  const handleGoHome = useCallback(() => {
    setSelectedModule(null);
    setSelectedTopic(null);
    setActiveCybok(null);
  }, []);

  const handleSelectModule = useCallback((idx) => {
    setSelectedModule(idx);
    setSelectedTopic(null);
  }, []);

  const handleSelectTopic = useCallback((topicId) => {
    const topic = TOPICS.find(t => t.id === topicId);
    if (topic) {
      setSelectedTopic(topicId);
      setSelectedModule(topic.moduleIndex);
    }
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedTopic(null);
  }, []);

  // Flow navigation
  const handleFlowGoto = useCallback((index) => {
    if (index < 0 || index >= FLOW_PATH.length) return;
    setFlowIndex(index);
    const step = FLOW_PATH[index];
    if (step.type === 'overview') handleGoHome();
    else if (step.type === 'module') handleSelectModule(step.index);
    else if (step.type === 'topic') handleSelectTopic(step.id);
    else if (step.type === 'reflectie') setShowReflectie(true);
  }, [handleGoHome, handleSelectModule, handleSelectTopic]);

  const handleFlowNext = useCallback(() => {
    if (flowIndex + 1 < FLOW_PATH.length) handleFlowGoto(flowIndex + 1);
  }, [flowIndex, handleFlowGoto]);

  const handleFlowPrev = useCallback(() => {
    if (flowIndex - 1 >= 0) handleFlowGoto(flowIndex - 1);
  }, [flowIndex, handleFlowGoto]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.closest('input')) return;
      if ((e.ctrlKey && e.key === 'k') || e.key === '/') {
        e.preventDefault(); setShowSearch(s => !s); return;
      }
      if (e.key === 'Escape') {
        if (showSearch) { setShowSearch(false); return; }
        if (showReflectie) { setShowReflectie(false); return; }
        if (selectedTopic) { handleCloseDetail(); return; }
        if (selectedModule !== null) { handleGoHome(); return; }
      }
      if (e.key === 'ArrowRight') handleFlowNext();
      if (e.key === 'ArrowLeft') handleFlowPrev();
      if (e.key === '1') handleSelectModule(0);
      if (e.key === '2') handleSelectModule(1);
      if (e.key === '3') handleSelectModule(2);
      if (e.key === 'r') setShowReflectie(true);
      if (e.key === 'f') {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
        else document.exitFullscreen().catch(() => {});
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [showSearch, showReflectie, selectedTopic, selectedModule, handleFlowNext, handleFlowPrev, handleCloseDetail, handleGoHome, handleSelectModule]);

  if (!started) return <><Particles /><Landing onStart={handleStart} /></>;

  return (
    <div className="app">
      <Particles />
      <Topbar
        selectedModule={selectedModule}
        selectedTopic={selectedTopic}
        onGoHome={handleGoHome}
        onSelectModule={handleSelectModule}
        onToggleSearch={() => setShowSearch(true)}
      />

      <main className="main-canvas">
        <GrowthSidebar selectedModule={selectedModule} onSelectModule={handleSelectModule} onGoHome={handleGoHome} />

        <MindmapCanvas
          selectedModule={selectedModule}
          selectedTopic={selectedTopic}
          activeCybok={activeCybok}
          onSelectModule={handleSelectModule}
          onSelectTopic={handleSelectTopic}
          onGoHome={handleGoHome}
        />

        <CybokBar
          activeCybok={activeCybok}
          onToggle={setActiveCybok}
          panelOpen={!!selectedTopic}
        />
      </main>

      {selectedTopic && (
        <DetailPanel
          topicId={selectedTopic}
          onClose={handleCloseDetail}
          onSelectTopic={handleSelectTopic}
        />
      )}

      <FlowBar
        flowIndex={flowIndex}
        onGoto={handleFlowGoto}
        onNext={handleFlowNext}
        onPrev={handleFlowPrev}
        onReflectie={() => setShowReflectie(true)}
      />

      {showSearch && (
        <SearchModal
          onClose={() => setShowSearch(false)}
          onSelectTopic={handleSelectTopic}
          onSelectModule={handleSelectModule}
          onToggleCybok={setActiveCybok}
        />
      )}

      {showReflectie && <ReflectieModal onClose={() => setShowReflectie(false)} />}
    </div>
  );
}
