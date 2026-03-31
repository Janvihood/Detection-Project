import React from 'react';
import {Alert, TouchableOpacity} from 'react-native';
import {View, Text, useToast, Box} from 'native-base';
import {useDispatch} from 'react-redux';
import {logout} from '../../redux/auth/authSlice';
import {useNavigation} from '@react-navigation/native';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {DrawerParamList} from '../../navigation/DrawerNav';
import useInfo from '../../hook/useInfo';

function Logout() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const toast = useToast()
  const dispatch = useDispatch();
  const loginStatus = useInfo();
  return (
    <View flex={1} backgroundColor="#fff" paddingTop={5} paddingLeft={5}>
      {loginStatus ? (
        <TouchableOpacity
          onPress={() => {
            dispatch(logout());
            toast.show({
              render: () => {
                return (
                  <Box bg="green.500" px="2" py="1" rounded="sm" mb={5}>
                    <Text color="#fff">Logout Successfully</Text>
                  </Box>
                );
              },
            });
            //   navigation.navigate('Home');
          }}>
          <Text>Logout</Text>
        </TouchableOpacity>
      ) : (
        <Text></Text>
      )}
    </View>
  );
}

export default Logout;
