import {View, Text} from 'native-base';
import React from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';

export default function Footer() {
  return (
    <View>
      <View mt={5} justifyContent="space-around" flexDir="row">
        <Feather style={{fontSize: 25, color: '#D9D5C9'}} name="instagram" />
        <Feather style={{fontSize: 25, color: '#D9D5C9'}} name="github" />
        <AntDesign
          style={{fontSize: 25, color: '#D9D5C9'}}
          name="linkedin-square"
        />
      </View>
      <View mt={5} justifyContent="center">
        <Text
          color="#D9D5C9"
          textAlign="center"
          justifyContent="center"
          fontSize={16}>
          Copyright &copy; 2022
        </Text>
      </View>
    </View>
  );
}
