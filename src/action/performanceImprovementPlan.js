import {
	createPIPPlanAPI,
	getPIPNomineeSearchAPI,
	uploadPIPDocumentAPI,
	getPIPListing,
	getOtherPIPListing,
	getPIPDetailsForViewAPI,
	deletePIPPlanAPI,
	pipResolveStatusAPI,
	getReviewerDatesAPI,
	getPipCommentsAPI,
	deletePipCommentAPI,
	savePipCommentsAPI,
	updatePIPPlanAPI,
	getResolveStatusAPI,
} from '../services/performanceImprovementPlan';
import { RELOAD_PIP_LIST } from '../action/actionTypes';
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

export const reloadPIPList = (reload = false) => {
	return {
		type: RELOAD_PIP_LIST,
		payload: reload,
	};
};
export const getPipListingData = (data) => {
	return () => {
		return getPIPListing(data);
	};
};
export const getOtherPipListingData = (data) => {
	return () => {
		return getOtherPIPListing(data);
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

export const deletePIPPlan = (data) => {
	return () => {
		return deletePIPPlanAPI(data);
	};
};
export const savePipComments = (data) => {
	return () => {
		return savePipCommentsAPI(data);
	};
};
export const deletePipComment = (data) => {
	return () => {
		return deletePipCommentAPI(data);
	};
};
export const getPipComments = (data) => {
	return () => {
		return getPipCommentsAPI(data);
	};
};
export const getReviewerDates = (data) => {
	return () => {
		return getReviewerDatesAPI(data);
	};
};
export const pipResolveStatus = (data) => {
	return () => {
		return pipResolveStatusAPI(data);
	};
};
export const updatePIPPlan = (data) => {
	return () => {
		return updatePIPPlanAPI(data);
	};
};
export const getResolveStatus = (data) => {
	return () => {
		return getResolveStatusAPI(data);
	};
};
