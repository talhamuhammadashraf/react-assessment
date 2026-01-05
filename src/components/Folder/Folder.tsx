import { Paper, Stack, Tabs } from "@mantine/core";
import { useState, type FC } from "react";
import { FolderNavigation } from "./FolderNavigation";
import type { Item, Option, ViewComponent } from "./View/types";

/**
 * Since types has to be used in multiple places, it's will be better to define them separately in a types.ts/types.d.ts file
 * right now i am just exporting them from here
 */

export const Folder = (props: {
  data: Array<Item>;
  navTitle: string;
  gridView: FC<ViewComponent>;
  tableView: FC<ViewComponent>;
  /**
   * If we have to keep things open, it's better to keep options as an array of objects.
   * However, we could have also used a Record to define a key-value pair
   * for each option item. In this case, both key and value types should have
   * been defined (e.g., label as a string and onClick as a function
   * with specific arguments and return types).
   */
  options?: Array<Option>;
}) => {
  // const [data, setData] = useState<any>();
  const [activeTab, setActiveTab] = useState("grid");

  /**
   * Multiple issues
   * 1) the dependency array is [props]. props is an object  In JavaScript, {} === {} is false
   * Because a new object literal is created every render, useEffect thinks its dependencies have changed,
   * set data is called and the component re-renders. Again the dependency array is [props] and the process repeats.
   * This creates an infinite loop.
   *
   * 2) Component is is onnly using "data" not updating with setData so it's unnecessary
   * we can directly use props.data
   * even if component had to update on any event we could have used const [data, setData] = useState(props.data) useEffect would have been unnecessary in that case too;
   */

  // useEffect(() => {
  //   setData(props.data);
  // }, [props]);

  let ViewComponent: any;
  if (activeTab === "grid") {
    ViewComponent = props.gridView;
  } else {
    ViewComponent = props.tableView;
  }

  return (
    // should have avoided inline styles
    <Paper p="md" style={{ margin: 20 }}>
      <FolderNavigation title={props.navTitle} />

      <Tabs
        value={activeTab}
        onChange={(val) => setActiveTab(val as any)}
        style={{ marginTop: 20, marginBottom: 20 }}
      >
        <Tabs.List>
          <Tabs.Tab value="grid">Grid View</Tabs.Tab>
          <Tabs.Tab value="table">Table View</Tabs.Tab>
        </Tabs.List>
      </Tabs>

      <Stack>
        {/* replace data with props.data */}
        <ViewComponent items={props.data} options={props.options} />
      </Stack>
    </Paper>
  );
};
