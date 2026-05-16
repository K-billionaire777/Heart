import React from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Colors, useTheme } from '../theme';
import TabIcon from './TabIcon';

import ChatScreen from '../screens/ChatScreen';
import ChallengeScreen from '../screens/ChallengeScreen';
import DayEntryScreen from '../screens/DayEntryScreen';
import CompletedDaysScreen from '../screens/CompletedDaysScreen';
import JournalScreen from '../screens/JournalScreen';
import ProfileScreen from '../screens/ProfileScreen';

export type ChallengeStackParamList = {
  ChallengeList: undefined;
  DayEntry: {
    challengeId: string;
    dayNumber: number;
    taskDescription: string;
  };
  CompletedDays: {
    challengeId: string;
    challengeTitle: string;
  };
};

export type TabParamList = {
  ChatTab: undefined;
  JournalTab: undefined;
  ChallengesTab: undefined;
  ProfileTab: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();
const ChallengeStack = createNativeStackNavigator<ChallengeStackParamList>();

function ChallengeNavigator() {
  const { mode } = useTheme();

  return (
    <ChallengeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.bgHeader },
        headerTintColor: Colors.textPrimary,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <ChallengeStack.Screen
        name="ChallengeList"
        component={ChallengeScreen}
        options={{ headerShown: false }}
      />
      <ChallengeStack.Screen
        name="DayEntry"
        component={DayEntryScreen}
        options={{ title: 'Nhiem Vu' }}
      />
      <ChallengeStack.Screen
        name="CompletedDays"
        component={CompletedDaysScreen}
        options={{ title: 'Nhat Ky 7 Ngay' }}
      />
    </ChallengeStack.Navigator>
  );
}

export default function RootNavigator() {
  const { mode } = useTheme();

  const navTheme: Theme = {
    ...DefaultTheme,
    dark: mode === 'dark',
    colors: {
      ...DefaultTheme.colors,
      primary: Colors.accent,
      background: Colors.bg,
      card: Colors.bgHeader,
      text: Colors.textPrimary,
      border: Colors.border,
      notification: Colors.accentWarning,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: Colors.tabActive,
          tabBarInactiveTintColor: Colors.tabInactive,
          tabBarStyle: {
            backgroundColor: Colors.bgHeader,
            borderTopColor: Colors.border,
          },
        }}
      >
        <Tab.Screen
          name="ChatTab"
          component={ChatScreen}
          options={{
            title: 'Tarot',
            tabBarIcon: ({ focused }) => <TabIcon label="Chat" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="JournalTab"
          component={JournalScreen}
          options={{
            title: 'Nhat Ky',
            tabBarIcon: ({ focused }) => <TabIcon label="NK" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="ChallengesTab"
          component={ChallengeNavigator}
          options={{
            title: 'Thu Thach',
            tabBarIcon: ({ focused }) => <TabIcon label="TT" focused={focused} />,
          }}
        />
        <Tab.Screen
          name="ProfileTab"
          component={ProfileScreen}
          options={{
            title: 'Ho So',
            tabBarIcon: ({ focused }) => <TabIcon label="HS" focused={focused} />,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
