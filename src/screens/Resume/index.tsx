import React from 'react';
import {Pressable} from 'react-native';
import {Text, View} from 'native-base';
import Header from '../../components/Header';

interface Props {
  navigation: any;
}

function Resume(props: Props) {
  const {navigation} = props;
  const handlePort = () => navigation.navigate('Portfolio');

  return (
    <>
      <Header />
      <View bg="#212224">
        <Pressable>
          <Text>Resume</Text>
        </Pressable>
      </View>
    </>
  );
}

export default Resume;
