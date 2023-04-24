import {
	getRecommendationFilterAPI,
	aiOkrListingApi,
	generateMoreOkrApi
	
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

export const generateMoreOkrData = (payload) => {
	return () => {
		return generateMoreOkrApi(payload);
	};
};