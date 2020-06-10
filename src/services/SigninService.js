import { postRequest } from '../config/auth';
import { SIGN_IN } from '../config/api-url';

export const signInAPI = (data) => postRequest(`${SIGN_IN}`, data);
