import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	peopleViewStatus: '',
	peopleViewResult: [],
};

export default function peopleReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_OKR_PENDING:
			return {
				...state,
				peopleViewStatus: 'pending',
				peopleViewResult: [],
			};
		case actionTypes.FETCH_OKR_SUCCESS:
			return {
				...state,
				peopleViewStatus: 'success',
				peopleViewResult: action.payload.entity,
			};
		case actionTypes.FETCH_OKR_FAILED:
			return {
				...state,
				peopleViewStatus: 'error',
				peopleViewResult: [],
			};
		case actionTypes.RESET_DATA: {
			return {
				...INITIAL_STATE,
			};
		}
		default:
			return state;
	}
}
