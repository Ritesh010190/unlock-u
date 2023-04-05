import {
	getAllPerspectiveAPI,
	searchObjectiveAPI,
	getAllSoOkrListAPI,
	getAllSoTimeFrameAPI,
} from '../services/strategicObjective';

export const getAllPerspective = (payload) => {
	return () => {
		return getAllPerspectiveAPI(payload);
	};
};

export const searchObjectiveForSO = (payload) => {
	return () => {
		return searchObjectiveAPI(payload);
	};
};

export const getAllSoOkrList = (payload) => {
	return () => {
		return getAllSoOkrListAPI(payload);
	};
};

export const getAllSoTimeFrame = (payload) => {
	return () => {
		return getAllSoTimeFrameAPI(payload);
	};
};
