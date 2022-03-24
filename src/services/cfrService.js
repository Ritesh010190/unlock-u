import { getRequest, postRequest, deleteRequest, putRequest } from '../config/auth';
import {
	GET_NOTES,
	
} from '../config/api-url';


//CFR
export const getNotesAPI = (data) => getRequest(`${GET_NOTES}?${data}`, data);
//export const deleteTaskAPI = (data) => deleteRequest(`${DELETE_TASK}?${data}`, data);
//export const updateTaskAPI = (data) => putRequest(`${UPDATE_TASK}`, data);
//export const postTaskAPI = (data) => postRequest(`${UPDATE_TASK}`, data);
//export const taskCompletedAPI = (data) => putRequest(`${TASK_COMPLETED}`, data);
