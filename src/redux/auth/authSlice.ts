import {createSlice} from '@reduxjs/toolkit';

export interface AuthState {
  userInfo: string;
  token: string;
  loginStatus: boolean;
}

const initialState: AuthState = {
  userInfo: '',
  token: '',
  loginStatus: false,
};

export const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, root) => {
      console.log('root------', root);
      // state.userInfo = root.payload.userInfo;
      // state.token = root.payload.token;
      state.loginStatus = true;
    },
    logout: state => {
      // state.userInfo = '';
      // state.token = '';
      state.loginStatus = false;
    },
  },
});

// Action creators are generated for each case reducer function
export const {login ,logout} = AuthSlice.actions;

export default AuthSlice.reducer;
