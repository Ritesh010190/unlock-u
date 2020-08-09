import { getRequest, postRequest } from '../config/auth';
import {
	LIST_USER,
	ADD_USER,
} from '../config/api-url';

export const getUsersListApi = (data) => getRequest(`${LIST_USER}?${data}`, data);
export const addUsersAPI = (data) => postRequest(`${ADD_USER}`, data);
