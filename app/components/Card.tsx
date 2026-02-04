import React from "react";
import { View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: React.ReactNode;
}

/**
 * A reusable Card component following the theme's border radius and shadows.
 * Background and spacing are controlled via Tailwind classes.
 */
export default function Card({ children, className, ...props }: CardProps) {
  return (
    <View
      // Uses the --radius (0.625rem) and --card color from theme.css
      className={`bg-card rounded-DEFAULT shadow-sm p-4 ${className}`}
      {...props}
    >
      {children}
    </View>
  );
}
