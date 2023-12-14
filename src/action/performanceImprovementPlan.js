import { createPIPPlanAPI, getPIPNomineeSearchAPI } from '../services/performanceImprovementPlan';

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
