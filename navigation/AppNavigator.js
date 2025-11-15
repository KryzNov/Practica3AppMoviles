import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

import LoginScreen from '../screens/LoginScreen';
import Simulando from '../screens/Simulando';
import ProfileScreen from '../screens/profileScreen';
import dysplayScreen from '../screens/dysplayScreen';
import DrawerContent from './DrawerContent';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function MainNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: '#003572ff',
        },
        headerTitleStyle: {
          color: '#fff',
          fontSize: 24,
          fontWeight: 'bold',
          textAlign: 'center',
        },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen
        name="Simulando"
        component={Simulando}
        options={({ navigation }) => ({
          headerTitle: 'Cristian Gonzalez',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ marginLeft: 15 }}
            >
              <Text style={{ fontSize: 24, color: '#fff' }}>☰</Text>
            </TouchableOpacity>
          ),
        })}
        
      />

      <Drawer.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={({ navigation }) => ({
          headerTitle: 'Cristian Gonzalez',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ marginLeft: 15 }}
            >
              <Text style={{ fontSize: 24, color: '#fff' }}>☰</Text>
            </TouchableOpacity>
          ),
        })}
        
      />
      
      <Drawer.Screen
        name="dysplayScreen"
        component={dysplayScreen}
        options={({ navigation }) => ({
          headerTitle: 'Cristian Gonzalez',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ marginLeft: 15 }}
            >
              <Text style={{ fontSize: 24, color: '#fff' }}>☰</Text>
            </TouchableOpacity>
          ),
        })}
        
      />

    </Drawer.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Main" component={MainNavigator} />
        <Stack.Screen name="profileScreen" component={ProfileScreen} />
        <Stack.Screen name="dysplayScreen" component={dysplayScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
