import {
	getAllPerspectiveAPI,
	searchObjectiveAPI,
	getAllSoOkrListAPI,
	getAllSoTimeFrameAPI,
	landingMissionVisionAPI,
	createSoAPI,
	updateSoAPI,
	deleteSoAPI,
	getSOLinkedOKRListAPI,
	deleteSoTimeFrameAPI,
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

export const landingMissionVision = (payload) => {
	return () => {
		return landingMissionVisionAPI(payload);
	};
};

export const createSo = (payload) => {
	return () => {
		return createSoAPI(payload);
	};
};
export const updateSo = (payload) => {
	return () => {
		return updateSoAPI(payload);
	};
};

export const deleteSo = (payload) => {
	return () => {
		return deleteSoAPI(payload);
	};
};

export const getSOLinkedOKRList = (payload) => {
	return () => {
		return getSOLinkedOKRListAPI(payload);
	};
};

export const deleteSoTimeFrame = (payload) => {
	return () => {
		return deleteSoTimeFrameAPI(payload);
	};
};
