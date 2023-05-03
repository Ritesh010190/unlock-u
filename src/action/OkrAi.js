import {
	getRecommendationFilterAPI,
	aiOkrListingApi,
	generateMoreOkrApi,
	aiAddObjectiveApi,
	aiAddKeyResultApi,
	aiKrListingApi,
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

export const aiAddObjective = (payload) => {
	return () => {
		return aiAddObjectiveApi(payload);
	};
};

export const aiAddKeyResult = (payload) => {
	return () => {
		return aiAddKeyResultApi(payload);
	};
};

export const aiListKeyResult = (payload) => {
	return () => {
		return aiKrListingApi(payload);
	};
};