import { postRequest } from '../config/auth';
import { GIVE_FEEDBACK } from '../config/api-url';

export const giveFeedbackAPI = (data) => postRequest(`${GIVE_FEEDBACK}`, data);
