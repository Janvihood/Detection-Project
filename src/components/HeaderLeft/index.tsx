/**
 * @format
 */
import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';

// import {SafeTouchable} from '../SafeTouchable';

interface IHeaderLeftProps {
  onPress?: () => void;
}

function HeaderLeft(props: IHeaderLeftProps) {
  const {onPress} = props;

  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <Feather name="chevron-left" size={25} />
        <Text>Back</Text>
      </View>
    </Pressable>
  );
}

HeaderLeft.defaultProps = {
  onPress: null,
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    height: 35,
    justifyContent: 'center',
    flexDirection: 'row',
    width: 35,
  },
});

export {HeaderLeft};
