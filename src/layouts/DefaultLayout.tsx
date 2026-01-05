import { Link, Outlet, useLocation } from "react-router-dom";

import { Button, Flex, Paper, Stack } from "@mantine/core";

export const Sidebar = () => {
  /**
   * Using window.location.href bypasses React Router and forces a full browser refresh.
   * This wipes out the React state, slows down navigation, and ruins the "App" feel.
   * Let's use Link from React Router to navigate between pages and avoid full page refreshes, and
   * useLocation from React Router to get the current location.
   * This way we can have a true SPA experience.
   */
  const location = useLocation();

  return (
    <Paper
      withBorder
      style={{
        // we could have used Mantine's Flex here or a css module
        width: 200,
        height: "100vh",
        background: "#f9f9f9",
        padding: 20,
      }}
    >
      <Stack>
        {/* Its fine for now to write <Button two times but for more complex apps with many routes, we could have used a loop */}
        <Button
          component={Link}
          to="/"
          variant={location.pathname === "/" ? "filled" : "default"}
        >
          Homepage
        </Button>

        <Button
          component={Link}
          to="/favorites"
          variant={location.pathname === "/favorites" ? "filled" : "default"}
        >
          Favorites
        </Button>
      </Stack>
    </Paper>
  );
};

export const DefaultLayout = () => {
  /**
   * removed unnecessary div and style
   * Simplest way could have been to use Flex from Mantine
   */
  return (
    <Flex>
      <Sidebar />

      <Outlet />
    </Flex>
  );
};
