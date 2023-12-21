import {
	createPIPPlanAPI,
	getPIPNomineeSearchAPI,
	uploadPIPDocumentAPI,
	getPIPListing,
	getPIPDetailsForViewAPI,
} from '../services/performanceImprovementPlan';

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
export const getPipListingData = (data) => {
	return () => {
		return getPIPListing(data);
	};
};

export const uploadPIPDocument = (data) => {
	return () => {
		return uploadPIPDocumentAPI(data);
	};
};

export const getPIPDetailsForView = (data) => {
	return () => {
		return getPIPDetailsForViewAPI(data);
	};
};
