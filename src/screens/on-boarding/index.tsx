import {StyleSheet, View} from 'react-native';
import React from 'react';
import SvgUri from 'react-native-svg-uri';
//@ts-ignore
import Onboarding from 'react-native-onboarding-swiper';
// import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
// import {RootStackParamList} from '../../../navigation';

// export type RootNavigationType = NativeStackNavigationProp<
//   RootStackParamList,
//   any
// >;

const Onboardings = () => {
//   const navigation = useNavigation<RootNavigationType>();
  return (
    <Onboarding
    //   onDone={() => navigation.navigate('Login')}
      pages={[
        {
          backgroundColor: '#fff',
          image: (
            <>
              <View style={styles.rotateBox}>
                <View style={styles.rotateBorderBox} />
                <View
                  style={{
                    transform: [{rotate: '-45deg'}],
                  }}>
                  <SvgUri
                    width="50"
                    height="50"
                    source={{
                      uri: 'http://thenewcode.com/assets/images/thumbnails/homer-simpson.svg',
                    }}
                  />
                </View>
              </View>
            </>
          ),
          title: 'Product',
          subtitle: '',
        },
        {
          backgroundColor: '#fff',
          image: (
            <>
              <View style={styles.rotateBox}>
                <View style={styles.rotateBorderBox} />
                <View
                  style={{
                    transform: [{rotate: '-45deg'}],
                  }}>
                  <SvgUri
                    width="50"
                    height="50"
                    source={{
                      uri: 'http://thenewcode.com/assets/images/thumbnails/homer-simpson.svg',
                    }}
                  />
                </View>
              </View>
            </>
          ),
          title: 'Price',
          subtitle: '',
        },
        {
          backgroundColor: '#fff',
          image: (
            <>
              <View style={styles.rotateBox}>
                <View style={styles.rotateBorderBox} />
                <View
                  style={{
                    transform: [{rotate: '-45deg'}],
                  }}>
                  <SvgUri
                    width="50"
                    height="50"
                    source={{
                      uri: 'http://thenewcode.com/assets/images/thumbnails/homer-simpson.svg',
                    }}
                  />
                </View>
              </View>
            </>
          ),
          title: 'Devlivery',
          subtitle: '',
        },
        {
          backgroundColor: '#fff',
          image: (
            <>
              <View style={styles.rotateBox}>
                <View style={styles.rotateBorderBox} />
                <View
                  style={{
                    transform: [{rotate: '-45deg'}],
                  }}>
                  <SvgUri
                    width="50"
                    height="50"
                    source={{
                      uri: 'http://thenewcode.com/assets/images/thumbnails/homer-simpson.svg',
                    }}
                  />
                </View>
              </View>
            </>
          ),
          title: 'Support',
          subtitle: '',
        },
      ]}
    />
  );
};

const styles = StyleSheet.create({
  rotateBox: {
    height: 128,
    width: 128,
    backgroundColor: '#587bef',
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{rotate: '45deg'}],
    borderRadius: 10,
  },
  rotateBorderBox: {
    height: 130,
    width: 130,
    borderColor: '#587bef',
    borderWidth: 1,
    position: 'absolute',
    left: 10,
    top: -10,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{rotate: '90deg'}],
    borderRadius: 10,
  },
});

export default Onboardings;
