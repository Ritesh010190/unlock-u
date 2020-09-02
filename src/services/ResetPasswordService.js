import { putRequest } from '../config/auth';
import { RESET_PASSWORD } from '../config/api-url';

export const resetPasswordAPI = (data) => putRequest(`${RESET_PASSWORD}?${data}`, data);