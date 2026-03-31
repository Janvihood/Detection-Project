import React from 'react';
import {ImageBackground, Image, TouchableOpacity} from 'react-native';
import {View, Text} from 'native-base';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import Logout from '../../components/Logout';
// import {logout} from '../../redux/auth/authSlice';

const CustomDrawer = (props: any) => {
  return (
    <View style={{flex: 1}}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{backgroundColor: '#000'}}>
        <ImageBackground
          source={require('../../assets/images/background.webp')}
          style={{padding: 20}}>
          <Image
            source={require('../../assets/images/user-profile.jpg')}
            style={{height: 80, width: 80, borderRadius: 40, marginBottom: 10}}
          />
          <Text color="#fff" fontSize={18} fontFamily="Roboto-Medium" mb={5}>
            Rural Voice
          </Text>
        </ImageBackground>
        <View flex={1} backgroundColor="#fff" paddingTop={5}>
          <DrawerItemList {...props} />
        </View>

        <Logout />  
        {/* <TouchableOpacity>
          <Text color="#fff" fontSize={18} fontFamily="Roboto-Medium" mb={5}>
           Admin
          </Text>
        </TouchableOpacity> */}
      </DrawerContentScrollView>
    </View>
  );
};

export default CustomDrawer;
