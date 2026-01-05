import type { FC } from "react";
import { createTheme, MantineProvider } from "@mantine/core";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { DefaultLayout } from "./layouts";
import { Favorites, Homepage } from "./pages";

import "@mantine/core/styles.css";

/**
 * For theme also, if we had to keep things open (to provide more flexibility
 * for customization), we could have used a Record to manage different
 * theme configurations.
 */
const theme = createTheme({});

const router = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    // errorElement: <ErrorPage />,//we could have added a custom error page to show 404 error in case user visits a non existing route
    children: [
      { index: true, element: <Homepage /> },
      { path: "favorites", element: <Favorites /> },
    ],
  },
]);

export const App: FC = () => {
  return (
    <MantineProvider theme={theme}>
      <RouterProvider router={router} />
    </MantineProvider>
  );
};
