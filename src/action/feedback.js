import {
	giveFeedbackAPI,
	askFeedbackAPI,
	fetchFeedbackAPI,
	feedback1To1API,
	commentFeedbackAPI,
	redirectFeedbackAPI,
} from '../services/FeedbackService';
import * as actionTypes from './actionTypes';

const fetchFeedbackPending = () => ({
	type: actionTypes.FETCH_FEEDBACK_PENDING,
});

const fetchFeedbackCompleted = (payload) => ({
	type: actionTypes.FETCH_FEEDBACK_SUCCESS,
	payload,
});

const fetchFeedbackFailed = (error) => ({
	type: actionTypes.FETCH_FEEDBACK_FAILED,
	error,
});

export const fetchFeedback = (data) => {
	return (dispatch) => {
		dispatch(fetchFeedbackPending());
		return fetchFeedbackAPI(data)
			.then((response) => {
				dispatch(fetchFeedbackCompleted(response.data));
			})
			.catch((error) => {
				dispatch(fetchFeedbackFailed(error));
			});
	};
};

const feedbackPending = () => ({
	type: actionTypes.GIVE_FEEDBACK_PENDING,
});

const feedbackCompleted = (payload) => ({
	type: actionTypes.GIVE_FEEDBACK_SUCCESS,
	payload,
});

const feedbackFailed = (error) => ({
	type: actionTypes.GIVE_FEEDBACK_FAILED,
	error,
});

export const giveFeedback = (data) => {
	return (dispatch) => {
		dispatch(feedbackPending());
		return giveFeedbackAPI(data)
			.then((response) => {
				dispatch(feedbackCompleted(response.data));
			})
			.catch((error) => {
				dispatch(feedbackFailed(error));
			});
	};
};

const askFeedbackPending = () => ({
	type: actionTypes.ASK_FEEDBACK_PENDING,
});

const askFeedbackCompleted = (payload) => ({
	type: actionTypes.ASK_FEEDBACK_SUCCESS,
	payload,
});

const askFeedbackFailed = (error) => ({
	type: actionTypes.ASK_FEEDBACK_FAILED,
	error,
});

export const askFeedback = (data) => {
	return (dispatch) => {
		dispatch(askFeedbackPending());
		return askFeedbackAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(askFeedbackCompleted(response.data));
				} else {
					dispatch(askFeedbackFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(askFeedbackFailed(error));
			});
	};
};

const request1To1Pending = () => ({
	type: actionTypes.FEEDBACK_1_TO_1_PENDING,
});

const request1To1Success = (payload) => ({
	type: actionTypes.FEEDBACK_1_TO_1_SUCCESS,
	payload,
});

const request1To1Failed = (error) => ({
	type: actionTypes.FEEDBACK_1_TO_1_FAILED,
	error,
});

export const requestOneToOneFeedback = (data) => {
	return (dispatch) => {
		dispatch(request1To1Pending());
		return feedback1To1API(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(request1To1Success(response.data));
				} else {
					dispatch(request1To1Failed('error'));
				}
			})
			.catch((error) => {
				dispatch(request1To1Failed(error));
			});
	};
};

const commentFeedbackPending = () => ({
	type: actionTypes.COMMENT_FEEDBACK_PENDING,
});

const commentFeedbackSuccess = (payload) => ({
	type: actionTypes.COMMENT_FEEDBACK_SUCCESS,
	payload,
});

const commentFeedbackFailed = (error) => ({
	type: actionTypes.COMMENT_FEEDBACK_FAILED,
	error,
});

export const commentFeedback = (data) => {
	return (dispatch) => {
		dispatch(commentFeedbackPending());
		return commentFeedbackAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(commentFeedbackSuccess(response.data));
				} else {
					dispatch(commentFeedbackFailed('error'));
				}
			})
			.catch((error) => {
				dispatch(commentFeedbackFailed(error));
			});
	};
};

export const resetFeedback = () => ({
	type: actionTypes.RESET_FEEDBACK,
});

export const redirectToFeedback = (data) => {
	return () => {
		return redirectFeedbackAPI(data);
	};
};
