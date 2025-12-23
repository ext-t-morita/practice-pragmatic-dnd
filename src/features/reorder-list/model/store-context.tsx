"use client";

import { createContext, useContext } from "react";
import { useStore } from "zustand";
import type { ListState, ListStore } from "./store";

const ListStoreContext = createContext<ListStore | null>(null);

export function ListStoreProvider(props: { store: ListStore; children: React.ReactNode }) {
  return (
    <ListStoreContext.Provider value={props.store}>{props.children}</ListStoreContext.Provider>
  );
}

export function useListStore<T>(selector: (s: ListState) => T): T {
  const store = useContext(ListStoreContext);
  if (!store) throw new Error("ListStoreProvider is missing");
  return useStore(store, selector);
}
