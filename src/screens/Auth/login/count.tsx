import {Text, View} from 'native-base';
import React from 'react';
import {TouchableOpacity} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {increment, decrement} from '../../../redux/auth/counterSlice';
import {RootState} from '../../../redux/store';

export function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <View>
      <View>
        <TouchableOpacity onPress={() => dispatch(increment())}>
          <Text>{count}</Text>
        </TouchableOpacity>
        <View>{Counter}</View>
        <TouchableOpacity onPress={() => dispatch(decrement())}>
          <Text>{count}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
