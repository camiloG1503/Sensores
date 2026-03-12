import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from '../screens/HomeScreen';
import SensorScreen from '../screens/SensorScreen';
import CameraScreen from '../screens/CameraScreen';

const Stack = createStackNavigator();
const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headersTitleStyle: { fontWeight: '700' }, headersTitleVisible: false }}>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Sensor" component={SensorScreen} />
                <Stack.Screen name="Camera" component={CameraScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigator;