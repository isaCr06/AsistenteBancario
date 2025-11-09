import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './src/screens/login';
import DashboardScreen from './src/screens/DashboardScreen';
import TransferScreen from './src/screens/TransferScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import BalanceScreen from './src/screens/BalanceScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Dashboard" 
          component={DashboardScreen}
          options={{ 
            title: 'Asistente Bancario',
            headerBackVisible: false
          }}
        />
        <Stack.Screen 
          name="History" 
          component={HistoryScreen}
          options={{ 
            title: 'Historial de Movimientos'
          }}
        />
        <Stack.Screen 
          name="Balance" 
          component={BalanceScreen}
          options={{ 
          title: 'Consultar Saldo'
      }}
/>
        <Stack.Screen 
          name="Transfer" 
          component={TransferScreen}
          options={{ 
          title: 'Realizar Transferencia'
  }}
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}