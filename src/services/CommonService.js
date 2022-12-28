import { getRequest, postRequest, putRequest } from '../config/auth';
import {
	CYCLE_DETAILS,
	IMPORT_CYCLE_DETAILS,
	GET_USER_BY_ID,
	GUIDED_TOUR,
	GUIDED_TOUR_ANY_ACTIVITY,
	IS_FEDERATION_USER,
	GET_VERSION_DETAILS,
	USER_VERSION,
	GET_RECOMMENDED_COURSES,
	DASHBOARD_WIDGET_DATA,
	DASHBOARD_FEEDBACK_REQUEST_ONE_ON_ONE,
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

//User Version
export const getUserVersionAPI = () => getRequest(`${USER_VERSION}`);
export const updateUserVersionAPI = (data) => postRequest(`${USER_VERSION}?versionId=${data}`);

export const getRecommendedCoursesApi = (data) => postRequest(`${GET_RECOMMENDED_COURSES}`, data);
export const getDashboardWidgetDataApi = (data) => getRequest(`${DASHBOARD_WIDGET_DATA}`);
export const getLandingFeedbackRequest1On1CountApi = (data) => getRequest(`${DASHBOARD_FEEDBACK_REQUEST_ONE_ON_ONE}?employeeId=${data}`);
