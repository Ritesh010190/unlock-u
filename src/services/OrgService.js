import { getRequest, postRequest } from '../config/auth';
import { LIST_ORG, ADD_ORG, ADD_PARENT } from '../config/api-url';

export const getOrgListApi = (data) => getRequest(`${LIST_ORG}`, data);
export const addOrgAPI = (data) => postRequest(`${ADD_ORG}`, data);
export const addParentAPI = (data) => postRequest(`${ADD_PARENT}`, data);
