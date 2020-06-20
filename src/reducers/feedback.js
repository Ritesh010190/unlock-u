import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	giveFeedbackStatus: '',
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
		default:
			return state;
	}
}
