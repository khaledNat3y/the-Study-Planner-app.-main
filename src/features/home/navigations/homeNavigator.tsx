import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screen/homeScreen";



export type HomeStackParamList = {
     Home: undefined 
};


const Stack = createNativeStackNavigator<HomeStackParamList>();


export default function HomeNavigator(){
    return(
        <Stack.Navigator
        initialRouteName="Home"
        screenOptions={
{             headerShown: false,
            animation: "slide_from_right",}
        }
        >



            
                  <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                  />
        </Stack.Navigator>
    )
}