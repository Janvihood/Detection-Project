import React from 'react';
import {
  Box,
  Button,
  Stack,
  Text,
  TextArea,
  Input,
  CheckIcon,
  Select,
  ScrollView,
  useToast,
} from 'native-base';
import {UseAddComplaintForm} from '../../hook/UseAddComplaintForm';
import useComplaintAction from '../../hook/actions/useComplaintAction';

const initialValues = {
  name: '',
  complaint: '',
  type: 0,
};

function ComplaintForm() {
  const [complaintType, setComplaintType] = React.useState('');
  const {addComplaintAction} = useComplaintAction();
  const formik = UseAddComplaintForm({onSubmit, initialValues});
  const toast = useToast();
  const {
    values,
    handleSubmit,
    setFieldValue,
    resetForm,
    isSubmitting,
    errors,
    touched,
  } = formik;
  async function onSubmit() {
    const data = {
      fullName: values.name,
      complain: values.complaint,
      complaintType: Number(values.type),
    };
    const response = await addComplaintAction(data);
    if (response) {
      resetForm();
      toast.show({
        render: () => {
          return (
            <Box bg="emerald.500" px="2" py="1" rounded="sm" mb={5}>
              <Text color="#fff">Complaint Added Successfully</Text>
            </Box>
          );
        },
      });

      setComplaintType('');
    }
  }

  return (
    <Stack space={2} m={5} borderRadius={5} background="#333">
      <Text fontSize={20} color="#fff" m={4}>
        Do you have any complaint ?
      </Text>

      <Box alignItems="center" w="100%">
        <TextArea
          placeholder="Enter your complaint here"
          placeholderTextColor="#999"
          style={{
            fontSize: 15,
            color: '#fff',
            padding: 10,
            lineHeight: 24,
          }}
          value={values.complaint}
          onChangeText={text => setFieldValue('complaint', text)}
          w="100%"
          maxW="300"
          mt={3}
          autoCompleteType={undefined}
        />
      </Box>
      <Box alignItems="center" w="100%">
        <Input
          placeholder="Enter your name here"
          placeholderTextColor="#999"
          value={values.name}
          onChangeText={text => setFieldValue('name', text)}
          style={{
            fontSize: 15,
            color: '#fff',
            padding: 10,
            lineHeight: 24,
          }}
          w="100%"
          mt={3}
          maxW="300"
        />
      </Box>
      <Box alignItems="center" w="100%">
        <Select
          selectedValue={complaintType}
          w="75%"
          maxW="300"
          accessibilityLabel="Complaint Type"
          placeholder="Choose Complaint Type"
          _selectedItem={{
            bg: 'teal.600',
            color: '#fff',
            endIcon: <CheckIcon size="5" />,
          }}
          style={{
            fontSize: 15,
            color: '#fff',
            padding: 10,
            lineHeight: 24,
          }}
          mt={3}
          onValueChange={itemValue => {
            setFieldValue('type', itemValue);
            setComplaintType(itemValue);
          }}>
          <Select.Item label="Water Management" value="0" />
          <Select.Item label="Electricity" value="1" />
          <Select.Item label="Health Care" value="2" />
          <Select.Item label="Government Scheme" value="3" />
        </Select>
      </Box>

      <Stack
        direction={{
          base: 'column',
          md: 'row',
        }}
        space={4}
        alignItems={{
          base: 'center',
          md: 'flex-start',
        }}>
        <Button
          isLoading={isSubmitting}
          w="40%"
          style={{
            backgroundColor: '#5352ed',
            paddingVertical: 10,
            borderRadius: 8,
            marginTop: 10,
          }}
          onPress={() =>
            values.name && values.type && values.complaint && handleSubmit()
          }
          my={3}
          _loading={{
            bg: 'amber.400:alpha.70',
            _text: {
              color: 'white.700',
            },
          }}
          _spinner={{
            color: 'white',
          }}
          isLoadingText="Submitting">
          Submit
        </Button>
      </Stack>
    </Stack>
  );
}

export default ComplaintForm;
