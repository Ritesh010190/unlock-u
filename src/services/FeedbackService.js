import { postRequest, getRequest } from '../config/auth';
import { GIVE_FEEDBACK, ASK_FEEDBACK, FETCH_FEEDBACK } from '../config/api-url';

export const fetchFeedbackAPI = (data) => getRequest(`${FETCH_FEEDBACK}/${data}`, data);
export const giveFeedbackAPI = (data) => postRequest(`${GIVE_FEEDBACK}`, data);
export const askFeedbackAPI = (data) => postRequest(`${ASK_FEEDBACK}`, data);
