import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerStyle: { backgroundColor: '#1565c0' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
          drawerActiveTintColor: '#1565c0',
        }}
      >
        <Drawer.Screen
          name="Main"
          component={MainScreen}
          options={{ title: 'Pay Calculator' }}
        />
        <Drawer.Screen
          name="About"
          component={AboutScreen}
          options={{ title: 'About' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
