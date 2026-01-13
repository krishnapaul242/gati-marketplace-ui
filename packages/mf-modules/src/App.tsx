import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ModulesList from './pages/ModulesList';
import ModuleDetail from './pages/ModuleDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ModulesList />} />
        <Route path="/modules" element={<ModulesList />} />
        <Route path="/modules/:id" element={<ModuleDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
