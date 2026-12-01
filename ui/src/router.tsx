import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

let _router: ReturnType<typeof createRouter> | null = null;

export const getRouter = (native = false) => {
  if (_router) return _router;

  _router = createRouter({
    routeTree,
    history: native ? createMemoryHistory({ initialEntries: ["/"] }) : undefined,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
  });

  return _router;
};
