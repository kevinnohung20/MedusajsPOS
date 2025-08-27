"use client"

import "../styles/globals.css"
import "../styles/colors.css"
import "../styles/tailwind.css"
import { MedusaProvider } from "medusa-react";
import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient()

const BASE_URL = "http://localhost:9000";
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_PUBLISHABLE_API_KEY;

export default function RootLayout({ children }) {
  return (
    <MedusaProvider
      queryClientProviderProps={{ client: queryClient }}
      baseUrl={BASE_URL}
      publishableApiKey={PUBLISHABLE_API_KEY}
    >
      <html lang="en">
        <head>
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
        </head>
        <body>
          {children}
        </body>
      </html>
    </MedusaProvider>
  );
}