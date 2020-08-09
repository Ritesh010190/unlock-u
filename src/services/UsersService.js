import { getRequest, postRequest, putRequest } from '../config/auth';
import {
	LIST_USER,
	ADD_USER,
	EDIT_USER,
} from '../config/api-url';

export const getUsersListApi = (data) => getRequest(`${LIST_USER}?${data}`, data);
export const addUsersAPI = (data) => postRequest(`${ADD_USER}`, data);
export const editUsersAPI = (data) => putRequest(`${EDIT_USER}`, data);
