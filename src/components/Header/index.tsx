/**
 * @format
 */
import React from 'react';
import {
  Button as NativeButton,
  IconButton,
  Pressable,
  Text,
  View,
} from 'native-base';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
  DrawerActions,
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import {DrawerParamList} from '../../navigation/DrawerNav';
import {DrawerNavigationProp} from '@react-navigation/drawer';

function Header() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const goHome = () => navigation.navigate('Home');
  const route = useRoute();
  const focus = useIsFocused();
  console.log('focus', focus);
  // Access the current route name
  const currentRouteName = route.name;
  console.log('currentRouteName', currentRouteName);
  console.log('checkNavigation', JSON.stringify(navigation, null, 2));
  return (
    <View bg="#333639" key="common-header">
      <View
        flexDirection="row"
        height={60}
        justifyContent="space-between"
        width="100%">
        <View flexDirection="row" justifyContent="center">
          <View alignItems="flex-start" justifyContent="center">
            <IconButton
              alignItems="center"
              icon={
                <MaterialIcons
                  color="white"
                  name={
                    currentRouteName === 'Home' ? 'menu' : 'keyboard-backspace'
                  }
                  size={20}
                />
              }
              justifyContent="center"
              onPress={() =>
                currentRouteName === 'Home'
                  ? navigation.openDrawer()
                  : navigation.goBack()
              }
            />
          </View>
        </View>
        <View
          alignItems="center"
          flex={1}
          flexDirection="row"
          justifyContent="flex-end">
          <View alignItems="center" justifyContent="center" mx={5}>
            <Pressable onPress={goHome}>
              <Text fontWeight="bold" color="white" fontSize={20}>
                Rural Voice
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

export default Header;
