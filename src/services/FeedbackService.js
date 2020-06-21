import { postRequest } from '../config/auth';
import { GIVE_FEEDBACK, ASK_FEEDBACK } from '../config/api-url';

export const giveFeedbackAPI = (data) => postRequest(`${GIVE_FEEDBACK}`, data);
export const askFeedbackAPI = (data) => postRequest(`${ASK_FEEDBACK}`, data);
