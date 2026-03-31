import {
    FloatingLabelInput,
    FloatingLabelProps,
  } from "react-native-floating-label-input";
  import React, { useState } from "react";
  import { styles } from "react-native-floating-label-input/src/styles";
  import {
    NativeSyntheticEvent,
    StyleSheet,
    TextInputFocusEventData,
    TextInputProps,
    TextInput,
    ColorValue,
  } from "react-native";
  import { Text, View } from "native-base";
  import { IViewProps } from "native-base/lib/typescript/components/basic/View/types";
  import Icon from "react-native-vector-icons/Fontisto";
  
  interface Props extends FloatingLabelProps, TextInputProps {
    error: string | undefined;
    lowerCaseOnly?: boolean;
    iconColor?: string | undefined;
    icon?: string | undefined;
    lable?: string;
  }
  
  interface RenderErrorProps extends IViewProps {
    error: string | undefined;
  }
  
  export function RenderError(props: RenderErrorProps) {
    const { error, ...rest } = props;
    if (error) {
      return (
        <View {...rest}>
          <Text color="red.500">{error}</Text>
        </View>
      );
    }
    return null;
  }
  
  const FloatingInput = React.forwardRef<TextInput, Props>(
    (props: Props, ref) => {
      const { onFocus, onBlur, error, ...rest } = props;
      const [focused, setFocused] = useState(false);
  
      const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
        setFocused(true);
        onFocus?.(e);
      };
  
      const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
        setFocused(false);
        onBlur?.(e);
      };
  
      const containerStyle = { ...styles.container, borderWidth: 0 };
      const inputStyles = { ...styles.input, paddingLeft: 5, marginTop: 5 };
  
      const borderColor: ColorValue = error
        ? "red"
        : focused
        ? "#86b7fe"
        : "#e8e8e8";
      return (
        <>
          <Text
            style={{ color: "#2e2e2e", fontSize: 15, fontWeight: "400", margin: 5 }}
          >
            {props.lable}
          </Text>
          <View style={[customStyles.container, { borderColor }]}>
            {/* <View>
        <Icon
                    style={{top:30, }}
                    name={props.icon}
                    size={15}
                    color={props.iconColor}
                  />
                  </View> */}
  
            <View>
              <FloatingLabelInput
                ref={ref}
                autoCapitalize="none"
                autoCorrect={false}
                isFocused={focused}
                containerStyles={containerStyle}
                // leftComponent={
                //   <Icon
                //     name={props.icon}
                //     size={16}
                //     color={props.iconColor}
                //     style={{ margin: 5 }}
                //   />
                // }
                inputStyles={inputStyles}
                onFocus={handleFocus}
                onBlur={handleBlur}
                defaultValue=""
                {...rest}
              />
            </View>
          </View>
          <RenderError ml={3} error={error} />
        </>
      );
    }
  );
  
  const customStyles = StyleSheet.create({
    container: {
      borderRadius: 12,
      borderWidth: 3,
      // display: "flex",
      flex:1
      // backgroundColor:'red',
      // flexDirection:'row'
    },
  });
  
  FloatingInput.defaultProps = {
    lowerCaseOnly: false,
  };
  
  export default FloatingInput;