import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	giveFeedbackStatus: '',
	askFeedbackStatus: '',
};

export default function feedbackReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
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
