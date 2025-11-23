import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import TopNav from './components/TopNav';
import AssistantBubble from './components/AssistantBubble';
import MarketplaceHome from './pages/MarketplaceHome';

// Lazy load microfrontends (will be implemented when MFEs are ready)
// const ModulesApp = React.lazy(() => import('mfModules/App'));
// const PluginsApp = React.lazy(() => import('mfPlugins/App'));
// etc.

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-neutral-50">
        <TopNav />
        
        <main className="max-w-[1440px] mx-auto px-24 py-32">
          <Routes>
            <Route path="/" element={<MarketplaceHome />} />
            
            {/* Marketplace Routes - will be replaced with MFE routes */}
            <Route path="/modules" element={<div className="text-h1">Modules (MFE Coming Soon)</div>} />
            <Route path="/plugins" element={<div className="text-h1">Plugins (MFE Coming Soon)</div>} />
            <Route path="/models" element={<div className="text-h1">Models (MFE Coming Soon)</div>} />
            <Route path="/agents" element={<div className="text-h1">Agents (MFE Coming Soon)</div>} />
            <Route path="/templates" element={<div className="text-h1">Templates (MFE Coming Soon)</div>} />
            <Route path="/assistants" element={<div className="text-h1">Assistants (MFE Coming Soon)</div>} />
            <Route path="/insights" element={<div className="text-h1">Insights (MFE Coming Soon)</div>} />
            
            {/* Dashboard Routes */}
            <Route path="/dashboard/*" element={<div className="text-h1">Dashboard (MFE Coming Soon)</div>} />
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <AssistantBubble />
      </div>
    </BrowserRouter>
  );
}

export default App;
