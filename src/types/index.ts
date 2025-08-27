import type React from "react";

export type Style = {
  header: string;
  body: string;
  content: string;
  fontColor: string;
  fontSize: string;
  muiColor: string;
  fontFamily: string;
};

export type TPallete = {
  primary: Style;
  dark: Style;
  custom: Style;
};

export type TPalleteMode = "primary" | "dark" | "custom";
export type SetPalleteMode = React.Dispatch<React.SetStateAction<TPalleteMode>>;

export type ThemeOptions = "header" | "content" | "fontColor" | "muiColor";

export type TMUIToggleOptions<T extends string> = {
  content: React.ReactNode;
  value: T;
};
