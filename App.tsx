// 🔥 MUST BE THE FIRST IMPORT — FIXES THE ERROR POPUP
import { LogBox } from "react-native";
LogBox.ignoreLogs(["AxiosError"]);
LogBox.ignoreAllLogs();

import { StatusBar } from "expo-status-bar";
import React from "react";
import "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { AuthProvider } from "./src/context/AuthContext";
import { TasksProvider } from "./src/context/TasksContext";
import RootNavigator from "./src/navigation/RootNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <TasksProvider>
          <SafeAreaView style={{ flex: 1 }}>
            <StatusBar style="dark" />
            <RootNavigator />
          </SafeAreaView>
        </TasksProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}  