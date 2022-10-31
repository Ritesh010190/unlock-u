import { getRequest } from '../config/auth';
import {
	CYCLE_DETAILS,
	IMPORT_CYCLE_DETAILS,
	GET_USER_BY_ID,
	GUIDED_TOUR,
	GUIDED_TOUR_ANY_ACTIVITY,
	IS_FEDERATION_USER,
	GET_VERSION_DETAILS,
} from '../config/api-url';

export const getCycleDetailsApi = (data) => getRequest(`${CYCLE_DETAILS}?${data}`, data);
export const getPreviousCycleDetailsApi = (data) => getRequest(`${IMPORT_CYCLE_DETAILS}?${data}`, data);

export const getUsersByIdAPI = (data) => getRequest(`${GET_USER_BY_ID}?${data}`, data);

/**Guided tour */
export const getGuidedTourDataApi = (data) => getRequest(`${GUIDED_TOUR}`, data);
export const getGuidedTourActivityDataApi = (data) => getRequest(`${GUIDED_TOUR_ANY_ACTIVITY}`);

export const isFederationUserApi = (emailId) => getRequest(`${IS_FEDERATION_USER}?emailId=${emailId}`);

// GET version details API
export const getVersionDetailsAPI = () => getRequest(`${GET_VERSION_DETAILS}`);
