import { createContext, useContext } from "react";
import { defaultSettings } from "../../../shared/content.js";
import { useApi } from "./api.js";

const SiteContext = createContext({ settings: defaultSettings, pages: [] });

export function SiteProvider({ children }) {
  const { data } = useApi("/site");
  // Until the API answers, render with the built-in defaults so the header/footer never flash empty.
  const value = data || { settings: defaultSettings, pages: [], loading: true };
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
