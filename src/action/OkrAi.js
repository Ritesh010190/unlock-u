import {
	getRecommendationFilterAPI,
	aiOkrListingApi
	
} from '../services/OkrAi';

export const getAiFilter = (payload) => {
	return () => {
		return getRecommendationFilterAPI(payload);
	};
};

export const aiOkrData = (payload) => {
	return () => {
		return aiOkrListingApi(payload);
	};
};

