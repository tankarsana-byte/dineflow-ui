"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// Derive the prop types directly from the component instead of importing
// from the "next-themes/dist/types" subpath — that internal path was
// removed in next-themes 0.4+ and breaks the build with
// "Cannot find module 'next-themes/dist/types'". This approach works on
// any version of next-themes.
type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
