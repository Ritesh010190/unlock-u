import { getRequest, postRequest } from '../config/auth';
import {
	PIP_NOMINEE_SEARCH,
	PIP_CREATE_PIP_PLAN,
	UPLOAD_CONVERSATION_FILES,
	PIP_LISTING,
	PIP_VIEW_PIP_PLAN,
} from '../config/api-url';

export const getPIPNomineeSearchAPI = (data) => getRequest(`${PIP_NOMINEE_SEARCH}?${data}`, data);
export const createPIPPlanAPI = (data) => postRequest(`${PIP_CREATE_PIP_PLAN}`, data);
export const uploadPIPDocumentAPI = (data) => postRequest(`${UPLOAD_CONVERSATION_FILES}?type=4`, data);
export const getPIPListing = (data) => getRequest(`${PIP_LISTING}?${data}`, data);
export const getPIPDetailsForViewAPI = (data) => getRequest(`${PIP_VIEW_PIP_PLAN}/${data}`, data);
