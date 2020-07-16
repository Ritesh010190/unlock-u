import { getRequest, postRequest, deleteRequest, putRequest } from '../config/auth';
import { OKR_LISTING, ADD_GOALS, UPDATE_KR_PROGRESS } from '../config/api-url';

export const getObjectiveListApi = (data) => getRequest(`${OKR_LISTING}?${data}`, data);

export const addGoalsAPI = (data) => postRequest(`${ADD_GOALS}`, data);
export const updateGoalsAPI = (data) => putRequest(`${ADD_GOALS}`, data);
export const deleteGoalsAPI = (data) => deleteRequest(`${ADD_GOALS}?${data}`, data);
export const updateKrProgressAPI = (data) => putRequest(`${UPDATE_KR_PROGRESS}?${data}`, data);
