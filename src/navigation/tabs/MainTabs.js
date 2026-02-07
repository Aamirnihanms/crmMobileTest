// Main bottom tab navigator for the admin panel.
// Put the main admin sections here: Dashboard, Customers, Deals, Settings, etc.

import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useTheme } from "tamagui";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Layers,
  CreditCard,
  UserCog
} from "lucide-react-native";

import DashboardScreen from "../../screens/dashboard/DashboardScreen";
import LeadsScreen from "../../screens/leads/LeadsScreen";
import StudentsScreen from "../../screens/students/StudentsScreen";
import BatchesScreen from "../../screens/batches/BatchesScreen";
import PaymentsScreen from "../../screens/payments/PaymentsScreen";
import UsersScreen from "../../screens/users/UsersScreen";

const Tab = createBottomTabNavigator();

export default function MainTabs() {
  const theme = useTheme();
  const activeColor = theme.colorFocus.val;
  const inactiveColor = theme.color.val;

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarStyle: {
          paddingBottom: 5,
          height: 60
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "500"
        }
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <LayoutDashboard color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Leads"
        component={LeadsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Users color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Students"
        component={StudentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <GraduationCap color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Batches"
        component={BatchesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Layers color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <CreditCard color={color} size={size} />
        }}
      />
      <Tab.Screen
        name="Users"
        component={UsersScreen}
        options={{
          tabBarIcon: ({ color, size }) => <UserCog color={color} size={size} />
        }}
      />
    </Tab.Navigator>
  );
}

