import {View, Text} from 'native-base';
import React from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export default function Languages() {
  return (
    <View>
      <View mt={5} p={9} bg="#333639" borderRadius={10}>
        <View justifyContent="center">
          <Text color="#D9D5C9" fontWeight="500" fontSize={29}>
            Stuff I Like
          </Text>
        </View>
        <View mt={5} flexDir="row" justifyContent="space-around">
          <Fontisto style={{fontSize: 40, color: '#D9D5C9'}} name="react" />
          <MaterialCommunityIcons
            style={{fontSize: 40, color: '#D9D5C9'}}
            name="language-typescript"
          />
          <FontAwesome style={{fontSize: 40, color: '#D9D5C9'}} name="html5" />
        </View>

        <View mt={5} flexDir="row" justifyContent="space-around">
          <FontAwesome style={{fontSize: 40, color: '#D9D5C9'}} name="css3" />
          <MaterialCommunityIcons
            style={{fontSize: 40, color: '#D9D5C9'}}
            name="bootstrap"
          />
        </View>
      </View>
    </View>
  );
}
