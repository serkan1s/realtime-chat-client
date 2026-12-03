import { createHashRouter, RouterProvider } from 'react-router-dom';
import { routes } from './routes';

const router = createHashRouter(routes);

function AppRoutes() {
   return <RouterProvider router={router} />;
}

export default AppRoutes;
