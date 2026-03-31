/**
 * @format
 */
import * as Yup from 'yup';
import {FormikHelpers, useFormik} from 'formik';
import {PASS_REGEX} from '../../../constant/common';

export interface ILogin {
  email: string;
  password: string;
}

const defaultValues: ILogin = {
  email: '',
  password: '',
};

const schema = Yup.object().shape({
  email: Yup.string()
    .required('Please enter email address')
    .email('Please enter a valid email address.'),

  password: Yup.string()
    .required(
      'Password must be between 8-128 characters, it must contain 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character.',
    )
    .min(8, 'Display name should be 8 to 128 characters long.')
    .max(72, 'Display name should be 8 to 128 characters long.')
    .matches(
      PASS_REGEX,
      '8-128 characters, it must contain 1 lowercase letter, 1 uppercase letter, 1 number, and 1 special character.no spaces allowed',
    ),
});

export const useLoginForm = (
  onSubmit: (
    values: ILogin,
    formikHelpers: FormikHelpers<ILogin>,
  ) => void | Promise<unknown>,
  initialValues: ILogin = defaultValues,
) => {
  return useFormik<ILogin>({
    initialValues,
    enableReinitialize: true,
    // validationSchema: schema,
    // validateOnChange: true,
    // validateOnBlur: true,
    // validateOnMount: true,
    onSubmit,
  });
};
