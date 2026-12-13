import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Tasks } from "./pages/Tasks";
import { Notes } from "./pages/Notes";
import { Reading } from "./pages/Reading";
import { Blog } from "./pages/Blog";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Layout,
      children: [
        { index: true, Component: Dashboard },
        { path: "tasks", Component: Tasks },
        { path: "notes", Component: Notes },
        { path: "reading", Component: Reading },
        { path: "blog", Component: Blog },
      ],
    },
  ],
  {
    basename: "/WorkStream-Manager",
  },
);
