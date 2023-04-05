import { getRequest, postRequest } from '../config/auth';
import {
	GET_ALL_PERSPECTIVE,
	SO_LINKED_OJB_KR,
	GET_ALL_SO_OKR_LIST,
	GET_ALL_SO_TIME_FRAME,
	GET_MISSION_VISION,
} from '../config/api-url';

export const getAllPerspectiveAPI = (data) => getRequest(`${GET_ALL_PERSPECTIVE}`, data);
export const searchObjectiveAPI = (data) => postRequest(`${SO_LINKED_OJB_KR}`, data);
export const getAllSoOkrListAPI = (data) => getRequest(`${GET_ALL_SO_OKR_LIST}?${data}`, data);
export const getAllSoTimeFrameAPI = (data) => getRequest(`${GET_ALL_SO_TIME_FRAME}`, data);
export const landingMissionVisionAPI = (data) => getRequest(`${GET_MISSION_VISION}`, data);
