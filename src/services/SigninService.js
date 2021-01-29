import { postRequest } from '../config/auth';
import { SIGN_IN, SSO_LOGIN, LOGOUT } from '../config/api-url';

export const signInAPI = (data) => postRequest(`${SIGN_IN}`, data);
export const ssoLoginAPI = (data) => postRequest(`${SSO_LOGIN}`, data);
export const logoutAPI = (data) => postRequest(`${LOGOUT}`, data);
