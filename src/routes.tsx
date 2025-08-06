

import { createRouter, createRoute, createRootRoute, Outlet } from '@tanstack/react-router';
import CharacterList from './CharacterList';
import CharacterDetails from './CharacterDetails';
// import CharacterList from './CharacterList';
// import CharacterDetails from './CharacterDetails';

const NotFound = () => <div style={{ padding: "2rem", textAlign: "center" }}><h1>404 - Page Not Found</h1></div>;

const rootRoute = createRootRoute({
  // component: () => <Outlet />,
  notFoundComponent: NotFound,
});

const characterListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: CharacterList,
});

const characterDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/character/$id',
  component: CharacterDetails,
});

export const router = createRouter({
  routeTree: rootRoute.addChildren([
    characterListRoute,
    characterDetailsRoute,
  ]),
});
