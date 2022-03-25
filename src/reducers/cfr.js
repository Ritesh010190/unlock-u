import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	notesList: [],
	getNotesStatus: '',
};

export default function cfrReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_GET_NOTES_PENDING:
			return {
				...state,
				notesList: [],
				getNotesStatus: 'pending',
			};
		case actionTypes.FETCH_GET_NOTES_SUCCESS:
			return {
				...state,
				notesList: action.payload.entityList,
				getNotesStatus: 'success',
			};
		case actionTypes.FETCH_GET_NOTES_FAILED:
			return {
				...state,
				notesList: action.error,
				getNotesStatus: 'failed',
			};
		default:
			return state;
	}
}
