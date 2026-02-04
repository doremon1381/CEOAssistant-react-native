import { Drawer } from "expo-router/drawer";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Providers
import { NotificationProvider } from "../app/context/NotificationContext";
import { UserProvider } from "../app/context/UserContext";

// Components
import CustomDrawerContent from "../app/components/CustomDrawer";

// Styles
import "../global.css";

export default function RootLayout() {
  return (
    <UserProvider>
      <NotificationProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <Drawer
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
              headerShown: false, // We hide the Drawer header because Tabs will show the TopBar
              drawerStyle: { width: "75%" },
              drawerType: "front",
              drawerActiveBackgroundColor: "#011f4b",
              drawerActiveTintColor: "#fff",
              drawerInactiveTintColor: "#333",
            }}
          >
            {/* The (tabs) folder contains our Bottom Tab Navigator */}
            <Drawer.Screen
              name="(tabs)"
              options={{
                drawerLabel: "Tổng quan",
                title: "Tổng quan",
              }}
            />

            <Drawer.Screen
              name="modal"
              options={{
                drawerItemStyle: { display: "none" }, // Hide from menu
              }}
            />
          </Drawer>
          <StatusBar style="dark" />
        </GestureHandlerRootView>
      </NotificationProvider>
    </UserProvider>
  );
}
