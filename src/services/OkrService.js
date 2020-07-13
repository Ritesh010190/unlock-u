import { getRequest, postRequest } from '../config/auth';
import { OKR_LISTING, ADD_GOALS } from '../config/api-url';

export const getObjectiveListApi = (data) => getRequest(`${OKR_LISTING}?${data}`, data);

export const addGoalsAPI = (data) => postRequest(`${ADD_GOALS}?${data}`, data);
