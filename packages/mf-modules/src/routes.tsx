import ModulesList from './pages/ModulesList';
import ModuleDetail from './pages/ModuleDetail';

export const routes = [
  {
    path: '/modules',
    element: ModulesList,
  },
  {
    path: '/modules/:id',
    element: ModuleDetail,
  },
];
