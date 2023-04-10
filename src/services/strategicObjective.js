import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	GET_ALL_PERSPECTIVE,
	SO_LINKED_OJB_KR,
	GET_ALL_SO_OKR_LIST,
	GET_ALL_SO_TIME_FRAME,
	GET_MISSION_VISION,
	SO_OKR_CREATE_DELETE_UPDATE,
	GET_SO_LINKED_OKR_LIST,
	DELETE_SO_TIME_FRAME,
	GET_ALL_SO_PERMISSION,
	GET_CYCLE_DETAIL_FOR_SO,
	UPDATE_SO_PROGRESS,
} from '../config/api-url';

export const getAllPerspectiveAPI = (data) => getRequest(`${GET_ALL_PERSPECTIVE}`, data);
export const searchObjectiveAPI = (data) => postRequest(`${SO_LINKED_OJB_KR}`, data);
export const getAllSoOkrListAPI = (data) => getRequest(`${GET_ALL_SO_OKR_LIST}?${data}`, data);
export const getAllSoTimeFrameAPI = (data) => getRequest(`${GET_ALL_SO_TIME_FRAME}`, data);
export const landingMissionVisionAPI = (data) => getRequest(`${GET_MISSION_VISION}`, data);
export const createSoAPI = (data) => postRequest(`${SO_OKR_CREATE_DELETE_UPDATE}`, data);
export const deleteSoAPI = (data) => deleteRequest(`${SO_OKR_CREATE_DELETE_UPDATE}?${data}`, data);
export const updateSoAPI = (data) => putRequest(`${SO_OKR_CREATE_DELETE_UPDATE}`, data);
export const getSOLinkedOKRListAPI = (data) => getRequest(`${GET_SO_LINKED_OKR_LIST}?${data}`, data);
export const deleteSoTimeFrameAPI = (data) => deleteRequest(`${DELETE_SO_TIME_FRAME}?${data}`, data);
export const getSoALllPermissionAPI = (data) => getRequest(`${GET_ALL_SO_PERMISSION}`, data);
export const getCycleDetailForSoAPI = (data) => getRequest(`${GET_CYCLE_DETAIL_FOR_SO}?${data}`, data);
export const updateSoProgressAPI = (data, queryParam) => putRequest(`${UPDATE_SO_PROGRESS}${queryParam}`, data);
