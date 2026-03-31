/**
 * @format
 */
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// Screens
import DrawerNav from './DrawerNav';
import Home from '../../src/screens/Home';
import Resume from '../screens/Resume';
import About from '../screens/About';
import SplashScreen from '../components/SplashScreen';
import Contact from '../screens/Contact';
import Login from '../screens/Auth/login';
import useInfo from '../hook/useInfo';
import HealthCare from '../screens/health-care';
import Electricity from '../screens/Electricity';
import GovermentScheme from '../screens/goverment-scheme';
import WaterManagement from '../screens/water-management';


export type RootStackParamList = {
  DrawerNav: undefined;
  Login: undefined;
  Home: undefined;
  About: undefined;
  Resume: undefined;
  Contact: undefined;
  SplashScreen: undefined;
  WaterManagement: undefined;
  GovermentScheme: undefined;
  HealthCare: undefined;
  Electricity: undefined;

};

const Stack = createNativeStackNavigator<RootStackParamList>();

function NavContainer() {
  const {loginStatus} = useInfo();
  console.log('loginStatus', loginStatus);
  return (
    <>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="SplashScreen"
          screenOptions={{headerShown: false}}>
          {!loginStatus ? (
            <>
             
              <Stack.Screen component={DrawerNav} name="DrawerNav" />
              <Stack.Screen component={Home} name="Home" />
              <Stack.Screen component={About} name="About" />
              <Stack.Screen component={Resume} name="Resume" />
              <Stack.Screen component={Contact} name="Contact" />
              <Stack.Screen component={HealthCare} name="HealthCare" />
              <Stack.Screen component={Electricity} name="Electricity" />
              <Stack.Screen
                component={GovermentScheme}
                name="GovermentScheme"
              />
              <Stack.Screen
                component={WaterManagement}
                name="WaterManagement"
              />
            </>
          ) : (
            <>
              <Stack.Screen component={DrawerNav} name="DrawerNav" />
              <Stack.Screen component={Home} name="Home" />
              <Stack.Screen component={About} name="About" />
              <Stack.Screen component={Resume} name="Resume" />
              <Stack.Screen component={Contact} name="Contact" />
              <Stack.Screen component={HealthCare} name="HealthCare" />
              <Stack.Screen component={Electricity} name="Electricity" />
              <Stack.Screen
                component={GovermentScheme}
                name="GovermentScheme"
              />
              <Stack.Screen
                component={WaterManagement}
                name="WaterManagement"
              />

            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default NavContainer;
