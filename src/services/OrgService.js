import { getRequest, postRequest } from '../config/auth';
import {
	LIST_ORG,
	ADD_ORG,
} from '../config/api-url';

export const getOrgListApi = (data) => getRequest(`${LIST_ORG}?${data}`, data);
export const addOrgAPI = (data) => postRequest(`${ADD_ORG}`, data);
