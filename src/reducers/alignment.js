import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	alignResult: [],
	alignStatus: '',
	alignTeamResult: [],
};

export default function alignReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_ALIGN_PENDING:
			return {
				...state,
				alignStatus: 'pending',
			};
		case actionTypes.FETCH_ALIGN_SUCCESS:
			return {
				...state,
				alignStatus: 'success',
				alignResult: action.payload.entityList,
			};
		case actionTypes.FETCH_ALIGN_FAILED:
			return {
				...state,
				alignStatus: 'error',
			};
		case actionTypes.FETCH_TEAM_ALIGN_PENDING:
			return {
				...state,
				alignStatus: 'pending',
			};
		case actionTypes.FETCH_TEAM_ALIGN_SUCCESS:
			return {
				...state,
				alignStatus: 'success',
				alignTeamResult: action.payload.entityList,
			};
		case actionTypes.FETCH_TEAM_ALIGN_FAILED:
			return {
				...state,
				alignStatus: 'error',
			};
		case actionTypes.UPDATE_ALIGNMENT:
			return {
				...state,
				alignStatus: '',
			};
		case actionTypes.RESET_ALIGNMENT:
			return {
				...INITIAL_STATE,
			};
		default:
			return state;
	}
}
