import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { ShelfProvider } from './src/context/ShelfContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  return (
    <ShelfProvider>
      <NavigationContainer>
        <StatusBar style="dark" />
        <RootNavigator />
      </NavigationContainer>
    </ShelfProvider>
  );
}
