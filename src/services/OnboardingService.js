import { postRequest, getRequest } from '../config/auth';
import { FETCH_ONBOARDING, UPDATE_ONBOARDING } from '../config/api-url';

export const getOnboardingAPI = (data) => getRequest(`${FETCH_ONBOARDING}`, data);
export const updateOnboardingAPI = (data) => postRequest(`${UPDATE_ONBOARDING}`, data);
