import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { BTN_SM } from "../../styles/typography";

interface Props {
  items: string[];
  selectedItem: string;
  onSelect: (item: string) => void;
}

export default function FilterBar({ items, selectedItem, onSelect }: Props) {
  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          gap: 8,
          paddingBottom: 12,
        }}
      >
        {items.map((item) => {
          const isActive = item === selectedItem;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => onSelect(item)}
              className={`px-4 py-2 rounded-full border ${
                isActive
                  ? "bg-primary border-primary"
                  : "bg-white border-gray-200"
              }`}
            >
              <Text
                className={`${BTN_SM} ${isActive ? "text-white" : "text-text-secondary"}`}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
