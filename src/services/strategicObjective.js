import { getRequest, postRequest } from '../config/auth';
import { GET_ALL_PERSPECTIVE, SO_LINKED_OJB_KR } from '../config/api-url';

export const getAllPerspectiveAPI = (data) => getRequest(`${GET_ALL_PERSPECTIVE}`, data);
export const searchObjectiveAPI = (data) => postRequest(`${SO_LINKED_OJB_KR}`, data);
