import { createStackNavigator } from "@react-navigation/stack";
import HomeScreen from "../screens/HomeScreen";
import IntroScreen from "../screens/IntroScreen";
import PayScreen from "../screens/PayScreen";
import ContactUsScreen from "../screens/ContactUsScreen";

const Stack = createStackNavigator()

function MainStackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="HomeScreen" component={HomeScreen}/>
            <Stack.Screen name="IntroScreen" component={IntroScreen}/>
            <Stack.Screen name="PayScreen" component={PayScreen}/>
            <Stack.Screen name="ContactUsScreen" component={ContactUsScreen}/>
        </Stack.Navigator>
    )
}