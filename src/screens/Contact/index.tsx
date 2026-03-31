import {Button, Text, View} from 'native-base';
import React from 'react';
import {TextField} from '../../components/TextField';
import Header from '../../components/Header';
import {IContact, useContactForm} from './useContact';
import Footer from '../Home/component/Footer';

function Contact() {
  const [loading, setLoading] = React.useState(false);

  const initValues: IContact = {
    name: '',
    email: '',
    message: '',
  };

  const onSubmit = (values: IContact) => {
    setLoading(false);
    //
  };

  const formik = useContactForm(onSubmit, initValues);
  const {
    values,
    touched,
    errors,
    isValid,
    handleBlur,
    handleSubmit,
    handleChange,
  } = formik;
  return (
    <>
      <Header />
      <View>
        <View height="100%" p={8} bg="#212224">
          <View>
            <Text fontSize={40} color="#D9D5C9">
              Get in Touch
            </Text>
          </View>
          <TextField
            mt={5}
            placeholder="Name"
            error={touched.name ? errors.name : undefined}
            maxLength={35}
            value={values.name}
            onBlur={handleBlur('name')}
            onChangeText={handleChange('name')}
          />
          <TextField
            mt={5}
            placeholder="Email"
            error={touched.email ? errors.email : undefined}
            maxLength={35}
            value={values.email}
            onBlur={handleBlur('email')}
            onChangeText={handleChange('email')}
          />
          <TextField
            mt={5}
            placeholder="Message"
            error={touched.message ? errors.message : undefined}
            value={values.message}
            onBlur={handleBlur('message')}
            onChangeText={handleChange('message')}
            multiline
            maxLength={1000}
            numberOfLines={5}
          />
          <View mt={10}>
            <Button
              isLoading={false}
              onPress={handleSubmit}
              background="#ffc552">
              <Text color="#000">Send</Text>
            </Button>
          </View>
          <View>
            <Footer />
          </View>
        </View>
      </View>
    </>
  );
}

export default Contact;
