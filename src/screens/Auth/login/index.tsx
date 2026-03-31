/**
 * @format
 */
import React from 'react';
import {View, Text, Image, useToast, Box, Divider} from 'native-base';

import {ILogin, useLoginForm} from './useLoginForm';
import {RootStackScreenProps} from '../../../navigation/DrawerNav';
import {TextField} from '../../../components/TextField';
import imgBg from '../../../assets/images/splash.webp';

import {
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Dimensions,
  Keyboard,
} from 'react-native';
import {Counter} from './count';
import {useUserLogin} from './useLogin';
import {useDispatch} from 'react-redux';
import {login} from '../../../redux/auth/authSlice';

function Login(props: RootStackScreenProps<'Login'>) {
  const {navigation, route} = props;
  const [loading, setLoading] = React.useState(false);
  const [show, setShow] = React.useState(false);
  const {tryLogin} = useUserLogin();
  const toast = useToast();
  const dispatch = useDispatch();
  const initValues: ILogin = {
    email: '',
    password: '',
  };

  const onSubmit = (values: ILogin) => {
    // setLoading(false);
    // navigation.navigate("Home")
    // tryLogin(initValues);
    if (values.email === 'admin@gmail.com' && values.password === 'Admin@123') {
      dispatch(login(true));
      toast.show({
        render: () => {
          return (
            <Box bg="green.500" px="2" py="1" rounded="sm" mb={5}>
              <Text color="#fff">Login Successfully</Text>
            </Box>
          );
        },
      });
      resetForm()
      navigation.navigate('Home');
    } else {
      toast.show({
        render: () => {
          return (
            <Box bg="red.900" px="2" py="1" rounded="sm" mb={5}>
              <Text color="#fff">Please enter valid credential</Text>
            </Box>
          );
        },
      });
    }
  };

  const formik = useLoginForm(onSubmit, initValues);
  const {
    values,
    touched,
    errors,
    isValid,
    handleBlur,
    handleSubmit,
    handleChange,
    resetForm
  } = formik;

  const togglePasswordView = () => setShow(s => !s);

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View flex={1}>
        <View style={{flex: 1}}>
          <Image flex={1} marginTop="-500" source={imgBg} alt="img" />
        </View>
        <View
          backgroundColor="#fff"
          opacity={0.95}
          position="absolute"
          bottom={0}
          height="70%"
          left={0}
          right={0}
          borderTopLeftRadius={30}
          borderTopRightRadius={30}
          pt={5}
          pb={5}
          px={5}>
          <Text fontSize={24}>Login</Text>
          <View>
            <TextField
              mt={5}
              placeholder="Email"
              error={touched.email ? errors.email : undefined}
              maxLength={35}
              value={values.email}
              onBlur={handleBlur('email')}
              onChangeText={handleChange('email')}
            />
          </View>
          <View>
            <TextField
              mt={5}
              placeholder="Password"
              error={touched.password ? errors.password : undefined}
              maxLength={35}
              value={values.password}
              onBlur={handleBlur('password')}
              onChangeText={handleChange('password')}
            />
          </View>
          <TouchableOpacity
            onPress={() => handleSubmit()}
            style={styles.loginButton}>
            <Text color="#fff" alignSelf="center" fontSize={18}>
              Login
            </Text>
          </TouchableOpacity>
          <Box display="flex" justifyContent="space-around">
            <Text color="#333" alignSelf="center" fontSize={18}>
              OR
            </Text>
          </Box>

          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}
            style={styles.loginButton}>
            <Text color="#fff" alignSelf="center" fontSize={18}>
              Go to Home
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  titleText: {
    position: 'absolute',
    top: Dimensions.get('screen').height * 0.1,
    alignSelf: 'center',
    color: '#fff',
    fontSize: 60,
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
  loginButton: {
    backgroundColor: '#5352ed',
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 10,
  },
});

export default Login;
