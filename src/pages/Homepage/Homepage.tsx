import { useEffect, useState } from "react";
import { Folder } from "~/components";
import { GridView, TableView } from "~/components/Folder/View/";

export const Homepage = () => {
  const [data, setData] = useState([]);

  /**
   * the dependency array is [{}].  In JavaScript, {} === {} is false
   * Because a new object literal is created every render, useEffect thinks its dependencies have changed,
   * triggers the fetch, updates state and re-renders the component.
   * This creates an infinite loop.
   *
   * To fix this, we can use an empty dependency array []
   * So it should only fetch on mount
   */
  useEffect(() => {
    fetch("/items.json")
      .then((res) => {
        return res.json();
      })
      .then((result) => {
        setData(result.items);
      });
    // }, [{}]);
  }, []);

  return (
    <Folder
      navTitle="Homepage"
      data={data}
      gridView={GridView}
      tableView={TableView}
      /**
       * Personal opinion: options [] could have been placed separately as a constant for cleaner code
       */
      options={[
        {
          label: "Mark as Favorite",
          onClick() {
            alert("Marked as Favorite");
          },
        },
        {
          label: "Share",
          onClick() {
            alert("Shared");
          },
        },
        {
          label: "Delete",
          onClick() {
            alert("Deleted");
          },
        },
      ]}
    />
  );
};
