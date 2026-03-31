import {Image, Text, View} from 'native-base';
import React from 'react';
import {useColorScheme} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import ProfileImg from '../../../assets/images/profile.png';

export default function Profile() {
  return (
    <View>
      <View p={9} bg="#333639" borderRadius={10}>
        <Image alt="img" width="100" height="100" source={ProfileImg} />
        <View justifyContent="space-between" flexDirection="row">
          <View width="60%">
            <Text mt={8} color="white" fontSize={25}>
              Hey 👋,  WelCome{'\n'} to {'\n'}Rural Voice.
            </Text>
          </View>
          {/* <View style={{transform: [{rotateZ: '45deg'}]}}>
            <Text mt={9} fontSize={20}>
              👋
            </Text>
          </View> */}
        </View>
        <View mt={5} justifyContent="space-between" flexDirection="row">
          <View width="100%">
            <Text fontSize={20} color="#D9D5C9">
             Sevagram
            </Text>
            <Text fontSize={15} color="#D9D5C9" style={{flexWrap:"nowrap"}}>
              Sevagram is a town in the state of Maharashtra, India. It was the
              place of Mahatma Gandhi's ashram and his residence from 1936 to
              his death in 1948. After Sabarmati, Sevagram Ashram holds immense
              importance due to the residence of Mahatma Gandhi.{"\n"}
              Sunita Dhavale (Sarpanch) Grampanchayat{"\n"}warud (Railway) +91-9860664459,{"\n"}Gaurav Raut (Ward Member){"\n"}+91-8329139794

            </Text>
          </View>
          {/* <View justifyContent="center">
            <Text>
              <FontAwesome
                style={{fontSize: 20, color: '#D9D5C9'}}
                name="angle-double-right"
              />
            </Text>
          </View> */}
        </View>
      </View>
    </View>
  );
}
