# Assessment Notes & Reasoning

Hey! Here’s a summary of the bits I improved in the app and why. I tried to focus on making the code more stable, easier to read, and friendlier for future developers. Please review changes also comments added there describing issue and fix along with further suggestions

## 1. What I noticed

A few things stood out that were making the app a bit unstable or hard to maintain:

- **The Request Loop:** The Homepage and Favorites were accidentally "overloading" themselves. You can see the loop [In Homepage](src/pages/Homepage/Homepage.tsx#L17) and [In Favorites](src/pages/Favorites/Favorites.tsx#L18), where they were fetching data thousands of times due to a `{}` in the dependency array. I added detailed comments explaining how `{} === {}` is always false in JavaScript, creating infinite re-renders.
- **The Navigation "BUMP":** Navigation was using full-page refreshes. [In Sidebar](src/layouts/DefaultLayout.tsx#L27-L41), the buttons were using `window.location.href` every time a link was clicked. I documented how this bypasses React Router and ruins the SPA experience.
- **Redundant Background Tasks:** The dropdown menu was leaving behind "messy" code. [In FolderActions](src/components/Folder/FolderActions.tsx#L19-L39), listeners were being added without any "cleanup" step. Added comments about memory leaks and proper ref typing.
- **Double Work (Types):** The same descriptions of what a "File" or "Folder" looks like were being written in multiple places. It was a mess to keep track of!
- **HTML Mistakes:** Found a nested cell [here](src/components/Folder/View/Table.tsx)—standard HTML doesn't allow one table cell inside another.
- **Code Organization:** Added notes about potential Mantine Menu usage, better constant placement, and TypeScript improvements throughout the codebase.

---

## 2. What I changed and why

- **Peaceful Data Fetching:** Fixed the pages ([Homepage](src/pages/Homepage/Homepage.tsx#L26) / [Favorites](src/pages/Favorites/Favorites.tsx#L27)) so they only fetch once when you first open them.
- **Smooth Navigation:** Swapped the links to use proper React Router navigation [In Sidebar](src/layouts/DefaultLayout.tsx#L27-L41).
- **Cleaning up the Background:** Added a "cleanup" step and smarter listener logic [here](src/components/Folder/FolderActions.tsx#L36-L38).
- **Centralized "Types":** I moved all the definitions into a shared [types.d.ts](src/components/Folder/View/types.d.ts) file. Now [Folder](src/components/Folder/Folder.tsx#L4), [GridView](src/components/Folder/View/Grid.tsx#L4), and [TableView](src/components/Folder/View/Table.tsx#L4) all share the same source of truth.
- **Theme "Openness":** I added a note [here](src/App.tsx#L9-L13) about using a "Record" setup to make theme customization easier later on.
- **Cleaner Layouts:** Swapped manual CSS for Mantine's `<Flex>` component [In DefaultLayout](src/layouts/DefaultLayout.tsx#L53).

---

## 3. Further Suggestions (Trade-offs)

- **Record vs. Array for Menus**: We chatted about how to handle the dropdown [options](src/components/Folder/Folder.tsx#L16-L23).
  - **The Array way**: We kept it as an array so the order stays exactly how we want it.
  - **The Record way**: A "Record" would be sturdier for unique keys, but the array is much more flexible for changing lists.
- **Keep it Custom:** I fixed the bugs [here](src/components/Folder/FolderActions.tsx) instead of replacing it with Mantine's `Menu`. It preserves the exact original look but keeps the code safe.
- **Lean Components:** I removed the redundant state [here](src/components/Folder/Folder.tsx#L25) to make it faster and smaller.

---

## 4. What I would improve next (with more time)

- **Reusable Data Fetching**: I'd build a single custom hook (potentially using React Query/TanStack Query) for getting data so we don't have to repeat the fetch logic on different pages. This would provide caching, error handling, loading states, and background refetching out of the box.
- **Common Page Component**: Create a shared component that both Homepage and Favorites could use, passing only the differences as props. This would eliminate code duplication between the two pages.
- **Better UX Alerts**: Swapping those browser popups for nice Mantine Notifications would make the app feel more professional.
- **Error Pages**: Adding an "Oops, something went wrong" page for 404s or failed fetches would be a great safety net ([In App](src/App.tsx#L20)).
