import React from 'react';
import {Text, View} from 'native-base';
import Header from '../../components/Header';

interface IPortfolio {
  navigation: any;
}

function About(props: IPortfolio) {
  const {navigation} = props;
  return (
    <>
      <Header />
      <View bg="#212224">
        <Text>Portfolio</Text>
      </View>
    </>
  );
}

export default About;
