import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	notesList: {
		entityList: [],
		pagingInfo: {},
	},
	getNotesStatus: '',
};

export default function cfrReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_GET_NOTES_PENDING:
			return {
				...state,
				notesList: {
					entityList: [],
					pagingInfo: {},
				},
				getNotesStatus: 'pending',
			};
		case actionTypes.FETCH_GET_NOTES_SUCCESS:
			return {
				...state,
				notesList: {
					entityList: action.payload.entityList,
					pagingInfo: action.payload.pagingInfo,
				},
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
