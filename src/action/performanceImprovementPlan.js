import { createPIPPlanAPI, getPIPNomineeSearchAPI, uploadPIPDocumentAPI } from '../services/performanceImprovementPlan';

export const getPIPNomineeSearch = (data) => {
	return () => {
		return getPIPNomineeSearchAPI(data);
	};
};
export const createPIPPlan = (data) => {
	return () => {
		return createPIPPlanAPI(data);
	};
};

export const uploadPIPDocument = (data) => {
	return () => {
		return uploadPIPDocumentAPI(data);
	};
};
