import { getRequest, postRequest, deleteRequest, putRequest } from '../config/auth';
import { GET_NOTES } from '../config/api-url';

//CFR
export const getNotesAPI = (data) => getRequest(`${GET_NOTES}?${data}`, data);
export const deleteNotesAPI = (data) => deleteRequest(`${GET_NOTES}?${data}`, data);
export const UpdateNotesAPI = (data) => putRequest(`${GET_NOTES}`, data);
export const addNotesAPI = (data) => postRequest(`${GET_NOTES}`, data);
//export const taskCompletedAPI = (data) => putRequest(`${TASK_COMPLETED}`, data);
