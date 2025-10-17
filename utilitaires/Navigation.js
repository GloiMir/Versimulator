// Structure des fenetres
import Home from "../composants/Home";
import Add from "../composants/Add";
import Edit from "../composants/Edit";

import { createStackNavigator } from "@react-navigation/stack";

const MyStack =  createStackNavigator()
const Stack = () => {
    return (
        <MyStack.Navigator screenOptions={{headerTintColor:'#FFFFFF'}}>
            <MyStack.Screen name='Home' component={Home} options={{ headerStyle: { backgroundColor: '#1A2902', height: 50 }, headerTitleStyle: { fontSize: 18, fontWeight: 'bold',color:'#FFFFFF' }, headerTitle:"Tous les coupons"}} />     
            <MyStack.Screen name='Add' component={Add} options={{ headerStyle: { backgroundColor: '#1A2902', height: 50 }, headerTitleStyle: { fontSize: 18, fontWeight: 'bold',color:'#FFFFFF' }, headerTitle:"Nouveau coupon"}} />     
            <MyStack.Screen name='Edit' component={Edit} options={{ headerStyle: { backgroundColor: '#1A2902', height: 50 }, headerTitleStyle: { fontSize: 18, fontWeight: 'bold',color:'#FFFFFF' }, headerTitle:"Mise à jour du coupon"}} />     
        </MyStack.Navigator>
    )
}

const Navigation = () => {
    return(
        <Stack />
    )
}

export default Navigation