import { useEffect, useState } from "react";
import { Folder } from "~/components";
import { GridView, TableView } from "~/components/Folder/View";

export const Favorites = () => {
  const [data, setData] = useState([]);

  /** Same as home page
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
      navTitle="Favorites"
      data={data}
      gridView={GridView}
      tableView={TableView}
      options={[
        {
          label: "Remove from Favorites",
          onClick(item: any) {
            alert(`${item.name} removed from Favorites`);
          },
        },
        {
          label: "Open item location",
          onClick() {
            alert("Opened");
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
          onClick(item: unknown) {
            alert("Deleted");
          },
        },
      ]}
    />
  );
};
