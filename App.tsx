import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import IntroScreen from './src/screens/IntroScreen';
import ContactUsScreen from './src/screens/ContactUsScreen';
import HomeScreen from './src/screens/HomeScreen';
import PayScreen from './src/screens/PayScreen';

export default function App() {
  return (
    //<IntroScreen/>
    //<ContactUsScreen/>
    <HomeScreen/>
    //<PayScreen/>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
