import React, { useEffect } from 'react';
import {Image, ScrollView, Text, View} from 'native-base';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Header from '../../components/Header';
// import Profile from '../../assets/images/profile.png';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import reactQuery from '../../assets/images/svg/reactQuery.svg';
import Svg, {G, Path, SvgUri} from 'react-native-svg';
import Profile from './component/Profile';
import Info from './component/Info';
import Languages from './component/Languages';
import Footer from './component/Footer';
import {useDispatch} from 'react-redux';
import {Alert, TouchableOpacity} from 'react-native';
import {logout} from '../../redux/auth/authSlice';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { DrawerParamList } from '../..//navigation/DrawerNav';

interface IHome {
  navigation: any;
}

function Home(props: IHome) {

  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const dispatch = useDispatch();
  return (
    <>
      <Header />
      {/* <TouchableOpacity onPress={() => dispatch(logout())}>
        <Text>logOut</Text>
      </TouchableOpacity> */}
      <ScrollView>
        <View p={8} bg="#212224">
          <Profile />
          <Info navigation={navigation} />
          {/* <Languages />
          <Footer /> */}
        </View>
      </ScrollView>
    </>
  );
}

export default Home;
