import { getAllPerspectiveAPI, searchObjectiveAPI } from '../services/strategicObjective';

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
