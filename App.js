import React, { useState } from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './login';
import HomeScreen from './homescreen';
import Comentarios from './comentarios';
import NovaEnquete from './novaenquete';
import PerfilScreen from './perfil';
import Votacao from './votacao';

const Stack = createNativeStackNavigator();

export default function App() {

  const [darkMode, setDarkMode] = useState(false);
  const [enquetes, setEnquetes] = useState([]);

  const theme = {
    dark: darkMode,
    colors: {
      background: darkMode ? '#121212' : '#F3F4F6',
      text: darkMode ? '#FFF' : '#000',
      card: darkMode ? '#1E1E1E' : '#FFF',
      primary: '#2563EB',
    },
  };

  return (
    <NavigationContainer>

      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen name="HomeScreen">
          {(props) => (
            <HomeScreen
              {...props}
              theme={theme}
              enquetes={enquetes}
              setEnquetes={setEnquetes}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="NovaEnquete">
          {(props) => (
            <NovaEnquete
              {...props}
              theme={theme}
              enquetes={enquetes}
              setEnquetes={setEnquetes}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Comentarios">
          {(props) => (
            <Comentarios
              {...props}
              theme={theme}
              enquetes={enquetes}
              setEnquetes={setEnquetes}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Votacao">
          {(props) => (
            <Votacao
              {...props}
              theme={theme}
              enquetes={enquetes}
              setEnquetes={setEnquetes}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Perfil">
          {(props) => (
            <PerfilScreen
              {...props}
              theme={theme}
              setDarkMode={setDarkMode}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>

    </NavigationContainer>
  );
}