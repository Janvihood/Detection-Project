/**
 * @format
 */
import {useDispatch} from 'react-redux';
import {showSnackbar} from '../../../utills/SnackBar';
import {login} from '../../../redux/auth/authSlice';
import client, { clients } from '../../../utills/ApiClient';
import {ILogin} from './useLoginForm';

export interface ILoginResponse {
  data: {
    accessToken: string;
    refreshToken: string;
    isFirstLogin: boolean;
  };
  status: number;
}

export const useUserLogin = () => {
  const dispatch = useDispatch();
  const tryLogin = async (values: ILogin) => {
    try {
      const url = `https://reqres.in/api/login`;
      const response: ILoginResponse = await clients.post(url, {
        email: 'admin@gmail.com',
        password: 'Admin@123',
      });
      console.log("check", response)
      if (response?.status === 200) {
        showSnackbar({message: 'Login successfully', type: 'success'});
      }
      dispatch(login(response?.data));
    } catch (err: any) {
      const msg = err?.message || 'Something went wrong';
      showSnackbar({message: msg, type: 'error'});
    }
  };

  return {tryLogin};
};
