import React from 'react';
import './styles/theme.css';
import App from './App';
import ProjectPage from './pages/ProjectPage';
import { resolveRoute } from './routes';

const Root: React.FC<{ path: string }> = ({ path }) => {
  const route = resolveRoute(path);
  return route.kind === 'project' ? <ProjectPage project={route.project} /> : <App />;
};

export default Root;
