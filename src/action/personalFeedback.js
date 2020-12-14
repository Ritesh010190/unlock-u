import {
	requestOneToOnePersonalFeedbackAPI,
	askPersonalFeedbackAPI,
	askDetailsPersonalFeedbackAPI,
	requestAgainPersonalFeedbackAPI,
	cancelRequestPersonalFeedbackAPI,
	viewPersonalFeedbackAPI,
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

export const cancelRequestPersonalFeedback = (data) => {
	return () => {
		return cancelRequestPersonalFeedbackAPI(data);
	};
};

export const requestAgainPersonalFeedback = (data) => {
	return () => {
		return requestAgainPersonalFeedbackAPI(data);
	};
};

export const viewPersonalFeedback = (data) => {
	return () => {
		return viewPersonalFeedbackAPI(data);
	};
};
