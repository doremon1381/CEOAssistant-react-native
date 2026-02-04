import React, { createContext, useContext, useState } from "react";
import { mockUser } from "../data/mockData";
import { UserProfile } from "../types";

interface UserContextType {
  user: UserProfile;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user] = useState<UserProfile>(mockUser);

  const logout = () => {
    console.log("Logging out...");
    // Implement actual logout logic here
  };

  return (
    <UserContext.Provider value={{ user, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used within UserProvider");
  return context;
};
