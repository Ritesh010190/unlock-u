import { deleteRequest, getRequest, postRequest, putRequest } from '../config/auth';
import {
	GET_RECOMMENDATION_FILTER,
	AI_OKR_LIST
	
} from '../config/api-url';

export const getRecommendationFilterAPI = (data) => getRequest(`${GET_RECOMMENDATION_FILTER}`, data);
export const aiOkrListingApi = (data) => postRequest(`${AI_OKR_LIST}`, data);
