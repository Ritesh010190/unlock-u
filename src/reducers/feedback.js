import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	fetchFeedbackPending: false,
	fetchFeedbackSuccess: false,
	fetchFeedbackResult: [],
	fetchFeedbackError: {},

	giveFeedbackStatus: '',
	askFeedbackStatus: '',
};

export default function feedbackReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_FEEDBACK_PENDING:
			return {
				...state,
				fetchFeedbackPending: true,
				fetchFeedbackSuccess: false,
			};
		case actionTypes.FETCH_FEEDBACK_SUCCESS:
			return {
				...state,
				fetchFeedbackPending: false,
				fetchFeedbackSuccess: true,
				fetchFeedbackResult: action.payload.entity,
			};
		case actionTypes.FETCH_FEEDBACK_FAILED:
			return {
				...state,
				fetchFeedbackPending: false,
				fetchFeedbackSuccess: false,
				fetchFeedbackError: action.error,
			};
		case actionTypes.GIVE_FEEDBACK_PENDING:
			return {
				...state,
				giveFeedbackStatus: 'pending',
			};
		case actionTypes.GIVE_FEEDBACK_SUCCESS:
			return {
				...state,
				giveFeedbackStatus: 'success',
			};
		case actionTypes.GIVE_FEEDBACK_FAILED:
			return {
				...state,
				giveFeedbackStatus: 'error',
			};
		case actionTypes.ASK_FEEDBACK_PENDING:
			return {
				...state,
				askFeedbackStatus: 'pending',
			};
		case actionTypes.ASK_FEEDBACK_SUCCESS:
			return {
				...state,
				askFeedbackStatus: 'success',
			};
		case actionTypes.ASK_FEEDBACK_FAILED:
			return {
				...state,
				askFeedbackStatus: 'error',
			};
		case actionTypes.RESET_FEEDBACK:
			return {
				...INITIAL_STATE,
			};
		default:
			return state;
	}
}
