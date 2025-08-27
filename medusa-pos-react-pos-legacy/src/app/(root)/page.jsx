"use client"

import MainMenu from "../components/mainMenu/MainMenu";
import styles from "../styles/home.module.css"
import { useRegions } from "medusa-react"
import { redirect } from 'next/navigation'
import React, { useEffect, useState } from "react";
import Header from "../components/header/Header";
import { initializeTerminal } from "../teminal";
import { Toaster } from "@medusajs/ui"
import { useToast } from "@medusajs/ui"

export const SearchContext = React.createContext({searchQuery:'', setSearchQuery: ()=>{}});
export const ToasterContext = React.createContext({toast: ()=>{}});
export default function Home() {
  // For POS, we don't need admin authentication - using store API
  const [searchQuery, setSearchQuery] = useState('')

  const { regions, isLoading: regionsLoading } = useRegions()
  useEffect(() => {
    if (regions) {
      console.log("Regions:")
      console.table(regions, ["id", "name"]);
      }
    }, [regions, regionsLoading])

    const [terminal, setTerminal] = useState(null)

    useEffect(() => {
        initializeTerminal().then(setTerminal);
    }, []);

    const { toast } = useToast()
    
    return (
    <ToasterContext.Provider value={{toast}}>
    <SearchContext.Provider value={{searchQuery, setSearchQuery}}>
    <Header toast={toast} terminal={terminal}/>
    <main className={styles.main}>
      <MainMenu toast={toast} terminal={terminal}/>
    </main>
    <Toaster />
    </SearchContext.Provider>
    </ToasterContext.Provider>
  );
}
