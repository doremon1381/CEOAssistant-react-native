// context/ConsultingContext.tsx
import React, { createContext, useContext, useState, useMemo } from "react";
import {
  Expert,
  ChatThread,
  generateExperts,
  generateChats,
} from "../data/consultingMock";

interface ConsultingContextType {
  experts: Expert[];
  chats: ChatThread[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
  filteredExperts: Expert[];
  filteredChats: ChatThread[];
}

const ConsultingContext = createContext<ConsultingContextType | undefined>(
  undefined,
);

export const ConsultingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [experts] = useState(generateExperts());
  const [chats] = useState(generateChats());
  const [selectedCategory, setSelectedCategory] = useState("Tất cả");
  const [selectedTag, setSelectedTag] = useState("Tất cả");

  const filteredExperts = useMemo(() => {
    if (selectedCategory === "Tất cả") return experts;
    return experts.filter((e) => e.category === selectedCategory);
  }, [experts, selectedCategory]);

  const filteredChats = useMemo(() => {
    if (selectedTag === "Tất cả") return chats;
    return chats.filter((c) => c.tags.includes(selectedTag));
  }, [chats, selectedTag]);

  return (
    <ConsultingContext.Provider
      value={{
        experts,
        chats,
        selectedCategory,
        setSelectedCategory,
        selectedTag,
        setSelectedTag,
        filteredExperts,
        filteredChats,
      }}
    >
      {children}
    </ConsultingContext.Provider>
  );
};

export const useConsulting = () => {
  const context = useContext(ConsultingContext);
  if (!context)
    throw new Error("useConsulting must be used within ConsultingProvider");
  return context;
};
