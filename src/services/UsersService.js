import { getRequest, postRequest } from '../config/auth';
import {
	LIST_USERS,
	ADD_USERS,
} from '../config/api-url';

export const getUsersListApi = (data) => getRequest(`${LIST_USERS}?${data}`, data);
export const addUsersAPI = (data) => postRequest(`${ADD_USERS}`, data);
