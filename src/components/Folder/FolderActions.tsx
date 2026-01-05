/**
 * As we are using Mantine, I might have used Menu from Mantine
 */
import { ActionIcon, Paper, Text } from "@mantine/core";
import { IconDots } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";

export const FolderActions = (props: any) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  /**
   * No dependency array
   * so it will run on every render and add the event listener on every render
   * No cleanup function
   * that will cause memory leaks and will slow down the browser
   * a cleanup function is needed to remove the event listener when the component unmounts
   */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      /**
       * "ref.current &&" can be replaced with "ref.current?."
       * ref.current as any may not have been needed(and also putting any might be a bad practice) if
       * we used a proper typing for ref.current
       */
      // if (ref.current && !(ref.current as any).contains(e.target)) {
      if (ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        display: "inline-block",
      }}
    >
      <ActionIcon
        variant="transparent"
        onClick={() => {
          setOpen(!open);
        }}
      >
        <IconDots size={24} />
      </ActionIcon>

      {open ? (
        <Paper
          withBorder
          shadow="md"
          p="xs"
          style={{
            position: "absolute",
            right: 0,
            minWidth: 180,
            top: "100%",
            zIndex: 999999,
            background: "white",
          }}
        >
          {props.options.map((option: any, index: number) => {
            return (
              <Text
                key={index}
                size="sm"
                style={{
                  cursor: "pointer",
                  padding: 4,
                }}
                onClick={() => {
                  option.onClick(props.item);
                  setOpen(false);
                }}
              >
                {option.label}
              </Text>
            );
          })}
        </Paper>
      ) : null}
    </div>
  );
};
