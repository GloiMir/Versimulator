// Structure des fenetres
import Home from "../composants/Home";
import Add from "../composants/Add";
import Edit from "../composants/Edit";

import { createStackNavigator } from "@react-navigation/stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MyStack =  createStackNavigator()
const Stack = () => {
    const insets = useSafeAreaInsets()
    return (
        <MyStack.Navigator screenOptions={{headerTintColor:'#FFFFFF'}}>
            <MyStack.Screen name='Home' component={Home} options={{ headerStyle: { backgroundColor: '#1A2902', height: 50+insets.top }, headerTitleStyle: { fontSize: 18, fontWeight: 'bold',color:'#FFFFFF' }, headerTitle:"Tous les coupons"}} />     
            <MyStack.Screen name='Add' component={Add} options={{ headerStyle: { backgroundColor: '#1A2902', height: 50+insets.top }, headerTitleStyle: { fontSize: 18, fontWeight: 'bold',color:'#FFFFFF' }, headerTitle:"Nouveau coupon"}} />     
            <MyStack.Screen name='Edit' component={Edit} options={{ headerStyle: { backgroundColor: '#1A2902', height: 50+insets.top }, headerTitleStyle: { fontSize: 18, fontWeight: 'bold',color:'#FFFFFF' }, headerTitle:"Mise à jour du coupon"}} />     
        </MyStack.Navigator>
    )
}

const Navigation = () => {
    return(
        <Stack />
    )
}

export default Navigation