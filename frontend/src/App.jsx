import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Workspaces from './pages/Workspaces';
import JobScheduler from './pages/JobScheduler';
import Connections from './pages/Connections';
import BIConnections from './pages/BIConnections';
import BIDashboard from './pages/BIDashboard';
import Monitoring from './pages/Monitoring';
import Login from './pages/Login';
import PipelineBuilder from './pages/PipelineBuilder';
import PipelineDetail from './pages/PipelineDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/workspaces" element={<Workspaces />} />
      <Route path="/jobs" element={<JobScheduler />} />
      <Route path="/connections" element={<Connections />} />
      <Route path="/bi-connections" element={<BIConnections />} />
      <Route path="/bi-dashboard" element={<BIDashboard />} />
      <Route path="/monitoring" element={<Monitoring />} />
      <Route path="/login" element={<Login />} />
      <Route path="/pipelines/build" element={<PipelineBuilder />} />
      <Route path="/pipelines/:id" element={<PipelineDetail />} />
    </Routes>
  );
}