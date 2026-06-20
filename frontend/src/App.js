import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import IssueDegree from './components/IssueDegree';
import VerifyDegree from './components/VerifyDegree';
import AuditLogs from './components/AuditLogs';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <span className="logo-icon">⛓️</span>
          <span>BlockAttest — Degree Verification System</span>
        </div>
        <div className="network-status">
          <span className="dot"></span> Private Blockchain Active
        </div>
      </header>

      <nav className="nav">
        <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>📊 Dashboard</button>
        <button className={activeTab === 'issue' ? 'active' : ''} onClick={() => setActiveTab('issue')}>🎓 Issue Degree</button>
        <button className={activeTab === 'verify' ? 'active' : ''} onClick={() => setActiveTab('verify')}>🔍 Verify Degree</button>
        <button className={activeTab === 'audit' ? 'active' : ''} onClick={() => setActiveTab('audit')}>📋 Audit Logs</button>
      </nav>

      <main className="main">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'issue' && <IssueDegree />}
        {activeTab === 'verify' && <VerifyDegree />}
        {activeTab === 'audit' && <AuditLogs />}
      </main>
    </div>
  );
}

export default App;