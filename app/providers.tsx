"use client";

import { CacheProvider } from "@chakra-ui/next-js";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

// Pharmacy green (mirrors `brand` in tailwind.config.js).
const brand = {
  50: "#EEF8F1",
  100: "#D7EFDF",
  200: "#B0DFC1",
  300: "#7FC89C",
  400: "#4AAB74",
  500: "#147446",
  600: "#0F5D39",
  700: "#0D4A2F",
  800: "#0B3B26",
  900: "#05231A",
};

// Keep Chakra-built parts (chatbot, order history, modals, toasts) on the same
// fonts and colors as the Tailwind pages. Existing `colorScheme="blue" | "teal"`
// props pick up the pharmacy green without touching each component.
const theme = extendTheme({
  fonts: {
    heading: "var(--font-display), system-ui, sans-serif",
    body: "var(--font-sans), system-ui, sans-serif",
  },
  colors: { brand, blue: brand, teal: brand },
  components: {
    Button: { baseStyle: { borderRadius: "full", fontWeight: 600 } },
    Modal: { baseStyle: { dialog: { borderRadius: "2xl" } } },
  },
  styles: {
    global: {
      body: { bg: "#FFFFFF", color: "#0E1F18" },
    },
  },
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 30_000,
          },
        },
      }),
  );

  return (
    <CacheProvider>
      <ChakraProvider theme={theme}>
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
      </ChakraProvider>
    </CacheProvider>
  );
}
