import {FormikHelpers, useFormik} from 'formik';
import * as Yup from 'yup';

export interface IComplaint {
  name: string;
  complaint: string;
  type: number;
}

export const defaultValues: IComplaint = {
  name: '',
  complaint: '',
  type: 0,
};

export interface IComplaintForm {
  onSubmit: (
    value: IComplaint,
    _helper: FormikHelpers<IComplaint>,
  ) => void | Promise<unknown>;
  initialValues: IComplaint;
}

const validationSchemevalidationSchema = Yup.object().shape({
  complaint: Yup.string().required('Please enter complaint'),
  name: Yup.string().required('Please enter your full name'),
  type: Yup.string().required('Please select complaint type'),
});

export function UseAddComplaintForm({
  onSubmit,
  initialValues = defaultValues,
}: IComplaintForm) {
  return useFormik<IComplaint>({
    initialValues,
    onSubmit,
    validationSchemevalidationSchema,
  });
}
