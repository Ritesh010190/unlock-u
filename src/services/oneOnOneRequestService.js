import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	GET_ONE_ON_ONE_REQUEST_LIST,
	ONE_ON_ONE_LAUNCH_REQUEST,
	ONE_ON_ONE_REQUEST,
	ONE_ON_ONE_TEAM_DETAILS,
} from '../config/api-url';

export const getOneOnOneListAPI = (data) => postRequest(`${GET_ONE_ON_ONE_REQUEST_LIST}`, data);
export const createOneOneRequestAPI = (data) => postRequest(`${ONE_ON_ONE_REQUEST}`, data);
export const updateOneOneRequestAPI = (data) => putRequest(`${ONE_ON_ONE_REQUEST}`, data);
export const deleteOneOneRequestAPI = (data) => deleteRequest(`${ONE_ON_ONE_REQUEST}?${data}`, data);
export const getOneOnOneTeamDetailsAPI = (data) => getRequest(`${ONE_ON_ONE_TEAM_DETAILS}`, data); // ?${data}
export const launchOneOnOneRequestAPI = (data) => postRequest(`${ONE_ON_ONE_LAUNCH_REQUEST}`, data);
