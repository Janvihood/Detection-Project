import {Text, View, Image} from 'native-base';
import React from 'react';
import {ImageBackground} from 'react-native';
import splashScreen from '../../assets/images/splashScreen.webp';

interface ISplashScreen {
  navigation: any;
}

function SplashScreen(props: ISplashScreen) {
  const {navigation} = props;
  setTimeout(() => {
    navigation.navigate('Login');
  }, 2000);
  return (
    <ImageBackground
      style={{height: '100%', width: '100%'}}
      
      source={splashScreen}>
      <View flex={1} alignItems="center" justifyContent="center">
        <Image
          alt="img"
          height={20}
          width={20}
          source={require('../../assets/images/gif/CubeLoader.gif')}
        />
      </View>
    </ImageBackground>
  );
}

export default SplashScreen;
