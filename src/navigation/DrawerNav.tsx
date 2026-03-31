/**
 * @format
 */
import React from 'react';
import {
  createDrawerNavigator,
  DrawerNavigationProp,
  DrawerScreenProps,
} from '@react-navigation/drawer';

import {
  CompositeNavigationProp,
  CompositeScreenProps,
} from '@react-navigation/native';
import {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import Home from '../screens/Home';
import {RootStackParamList} from '.';
import CustomDrawer from './component/CustomDrawer';
import About from '../screens/About';
import Resume from '../screens/Resume';
import Contact from '../screens/Contact';
import SplashScreen from '../components/SplashScreen';
import WaterManagement from '../screens/water-management';
import Electricity from '../screens/Electricity';
import HealthCare from '../screens/health-care';
import GovermentScheme from '../screens/goverment-scheme';
import Complaints from '../screens/Complaints';
import Login from '../screens/Auth/login';
import useInfo from '../hook/useInfo';
import Header from '../components/Header';

export type DrawerParamList = {
  SplashScreen: undefined;
  Home: undefined;
  WATERMANAGEMENT: undefined;
  ELECTRICITY: undefined;
  HEALTHCARE: undefined;
  GOVERNMENTSCHEMES: undefined;
  Admin: undefined;
  Complaints: undefined;
};

export type DrawerNavProps<T extends keyof DrawerParamList> =
  CompositeScreenProps<
    DrawerScreenProps<DrawerParamList, T>,
    NativeStackScreenProps<RootStackParamList>
  >;

export type RootStackScreenProps<Screen extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, Screen>;

export type RootStackNavigationProps<Screen extends keyof RootStackParamList> =
  NativeStackNavigationProp<RootStackParamList, Screen>;

export type AppNavigationType<T extends keyof DrawerParamList> =
  CompositeNavigationProp<
    DrawerNavigationProp<DrawerParamList, T>,
    NativeStackNavigationProp<RootStackParamList>
  >;

const Drawer = createDrawerNavigator<DrawerParamList>();

function DrawerNav() {
  const {loginStatus} = useInfo();

  return (
    <Drawer.Navigator
      drawerContent={CustomDrawer}
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        drawerType: 'front',
        drawerStyle: {width: '85%'},
      }}>
      <Drawer.Screen component={Home} name="Home" />
      <Drawer.Screen component={WaterManagement} name="WATERMANAGEMENT" />
      <Drawer.Screen component={Electricity} name="ELECTRICITY" />
      <Drawer.Screen component={HealthCare} name="HEALTHCARE" />
      <Drawer.Screen component={GovermentScheme} name="GOVERNMENTSCHEMES" />
      <Drawer.Screen component={Login} name="Admin" />
      {loginStatus && (
        <Drawer.Screen component={Complaints} name="Complaints" />
      )}
    </Drawer.Navigator>
  );
}

export default DrawerNav;
