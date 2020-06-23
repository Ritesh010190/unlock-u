import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	listOkrPending: false,
	listOkrSuccess: false,
	listOkrResult: [],
	listOkrError: '',
};

export default function okrReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_OKR_PENDING:
			return {
				...state,
				listOkrPending: true,
				listOkrSuccess: false,
			};
		case actionTypes.FETCH_OKR_SUCCESS:
			return {
				...state,
				listOkrPending: false,
				listOkrSuccess: true,
				listOkrResult: action.payload.entity,
			};
		case actionTypes.FETCH_OKR_FAILED:
			return {
				...state,
				listOkrPending: false,
				listOkrSuccess: false,
				listOkrError: action.error,
			};
		case actionTypes.RESET_OKR: {
			return {
				...INITIAL_STATE,
			};
		}
		default:
			return state;
	}
}
