/**
 * @format
 */
import * as Yup from 'yup';
import {FormikHelpers, useFormik} from 'formik';
import {NAME_REGEX} from '../../constant/common';

export interface IContact {
  name: string;
  email: string;
  message: string;
}

const defaultValues: IContact = {
  name: '',
  email: '',
  message: '',
};

const schema = Yup.object().shape({
  name: Yup.string()
    .required('Please enter name')
    .min(
      1,
      'name must be between 1-75 characters, contain 1 letter, and may contain no special characters except hyphen [-] or apostrophe.',
    )
    .max(
      57,
      'Username must be between 1-75 characters, contain 1 letter, and may contain no special characters except hyphen [-] or apostrophe.',
    )
    .matches(
      NAME_REGEX,
      'Username must be between 1-75 characters, contain 1 letter, and may contain no special characters except hyphen [-] or apostrophe.',
    ),

  email: Yup.string()
    .required('Please enter email address')
    .email('Please enter a valid email address.'),

  message: Yup.string()
    .max(
      1000,
      'You exceed the maximum limit of 1000 characters.Please revise and try again.',
    )
    .required('please enter message '),
});

export const useContactForm = (
  onSubmit: (
    values: IContact,
    formikHelpers: FormikHelpers<IContact>,
  ) => void | Promise<unknown>,
  initialValues: IContact = defaultValues,
) => {
  return useFormik<IContact>({
    initialValues,
    enableReinitialize: true,
    validationSchema: schema,
    validateOnChange: true,
    validateOnBlur: true,
    validateOnMount: true,
    onSubmit,
  });
};
