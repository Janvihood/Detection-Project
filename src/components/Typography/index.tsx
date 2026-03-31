import {IInputProps, Text} from 'native-base';
import React from 'react';

export function Caption(props: IInputProps) {
  const {children, ...rest} = props;

  return (
    <Text fontSize="sm" color="#818488" {...rest}>
      {children}
    </Text>
  );
}

export function Title(props: IInputProps) {
  const {children, ...rest} = props;

  return (
    <Text fontSize="sm" fontWeight="bold" color="black.900" {...rest}>
      {children}
    </Text>
  );
}

export function SubTitle(props: IInputProps) {
  const {children, ...rest} = props;

  return (
    <Text fontSize="sm" fontWeight="light" color="black.500" {...rest}>
      {children}
    </Text>
  );
}
