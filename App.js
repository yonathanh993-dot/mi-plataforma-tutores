import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// Importación de todas tus pantallas
import Login from './screens/Login';
import TutorHome from './screens/TutorHome'; 
import TutorChats from './screens/TutorChats';
import TutorProfile from './screens/TutorProfile';
import StudentHome from './screens/StudentHome';      
import StudentChats from './screens/StudentChats';    
import StudentProfile from './screens/StudentProfile'; 
import ChatScreen from './screens/ChatScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// --- BARRA INFERIOR DEL TUTOR (INTACTA) ---
function TutorTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2ec4b6',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 8 }
      }}
    >
      <Tab.Screen name="Inicio" component={TutorHome} options={{ title: 'Inicio' }} />
      <Tab.Screen name="Chats" component={TutorChats} options={{ title: 'Chats' }} />
      <Tab.Screen name="Perfil" component={TutorProfile} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

// --- BARRA INFERIOR DEL ESTUDIANTE (NUEVA E INDEPENDIENTE) ---
function StudentTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#2ec4b6',
        tabBarInactiveTintColor: '#888',
        tabBarStyle: { height: 60, paddingBottom: 8, paddingTop: 8 }
      }}
    >
      <Tab.Screen name="Inicio" component={StudentHome} options={{ title: 'Inicio' }} />
      <Tab.Screen name="Chats" component={StudentChats} options={{ title: 'Chats' }} />
      <Tab.Screen name="Perfil" component={StudentProfile} options={{ title: 'Perfil' }} />
    </Tab.Navigator>
  );
}

// --- NAVEGADOR PRINCIPAL (STACK) ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        {/* Pantalla de acceso */}
        <Stack.Screen name="Login" component={Login} />
        
        {/* Contenedores de navegación por pestañas */}
        <Stack.Screen name="TutorDashboard" component={TutorTabs} />
        <Stack.Screen name="StudentDashboard" component={StudentTabs} />
        
        {/* Pantalla completa para los mensajes */}
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}