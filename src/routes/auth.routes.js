import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Signin from "../pages/Signin";
import SignUp from "../pages/SignUp";

const AuthStack = createNativeStackNavigator();

export default function AuthRoutes() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen
        name="Signin"
        component={Signin}
        options={{ headerShown: false, title: "Entrar" }}
      />
      <AuthStack.Screen
        name="SignUp"
        component={SignUp}
        options={{
          headerShown: true,
          title: "Criar Conta",
          headerStyle: { backgroundColor: '#0b8702d8' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center',
          headerBackTitleVisible: false,
        }}
      />
    </AuthStack.Navigator>
  );
}