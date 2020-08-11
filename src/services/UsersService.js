import { getRequest, postRequest, putRequest } from '../config/auth';
import {
	LIST_USER,
	SEARCH_USER,
	ADD_USER,
	EDIT_USER,
} from '../config/api-url';

export const getUsersListAPI = (data, queryString) => postRequest(`${LIST_USER}?${queryString}`, data);
export const getSearchUsersListAPI = (data) => getRequest(`${SEARCH_USER}?${data}`, data);
export const addUsersAPI = (data) => postRequest(`${ADD_USER}`, data);
export const editUsersAPI = (data) => putRequest(`${EDIT_USER}`, data);
