import {
	requestOneToOnePersonalFeedbackAPI,
	askPersonalFeedbackAPI,
	askDetailsPersonalFeedbackAPI,
	giveDetailsPersonalFeedbackAPI,
	giveUpdatePersonalFeedbackAPI,
	getCriteriaMasterAPI,
} from '../services/FeedbackService';

export const requestOneToOnePersonalFeedback = (data) => {
	return () => {
		return requestOneToOnePersonalFeedbackAPI(data);
	};
};

export const askPersonalFeedback = (data) => {
	return () => {
		return askPersonalFeedbackAPI(data);
	};
};

export const askDetailsPersonalFeedback = (data) => {
	return () => {
		return askDetailsPersonalFeedbackAPI(data);
	};
};

export const giveDetailsPersonalFeedback = (data) => {
	return () => {
		return giveDetailsPersonalFeedbackAPI(data);
	};
};
export const giveUpdatePersonalFeedback = (data) => {
	return () => {
		return giveUpdatePersonalFeedbackAPI(data);
	};
};

export const getCriteriaMaster = (data) => {
	return () => {
		return getCriteriaMasterAPI(data);
	};
};
