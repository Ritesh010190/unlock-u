import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	getNotes: [],
   
};

export default function cfrReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_GET_NOTES_PENDING:
			return {
				...state,
				getNotes: [],
			};
		case actionTypes.FETCH_GET_NOTES_SUCCESS:
			return {
				...state,
				getNotes: action.payload,
			};
		case actionTypes.FETCH_GET_NOTES_FAILED:
			return {
				...state,
				getNotes: action.error,
			};
	default:
			return state;
	}
}
