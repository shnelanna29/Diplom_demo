import { createContext, useMemo, useState } from "react";

export const AppContext = createContext(null);

const roles = ["guest", "student", "teacher", "admin"];

export function AppProvider({ children }) {
  const [role, setRole] = useState("guest");
  const [activeMenu, setActiveMenu] = useState("home");

  const value = useMemo(
    () => ({
      role,
      setRole,
      roles,
      activeMenu,
      setActiveMenu
    }),
    [role, activeMenu]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
