import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	listOkrPending: false,
	listOkrSuccess: false,
	listOkrResult: [],
	listOkrError: '',
	listAlignOkrPending: false,
	listAlignOkrSuccess: false,
	listAlignOkrResult: [],
	listAlignOkrError: '',
	addGoalsStatus: '',
	addGoalsSuccess: false,
	addGoalsPending: false,
	addGoalsError: false,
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
		case actionTypes.FETCH_ALIGN_OKR_PENDING:
			return {
				...state,
				listAlignOkrPending: true,
				listAlignOkrSuccess: false,
			};
		case actionTypes.FETCH_ALIGN_OKR_SUCCESS:
			return {
				...state,
				listAlignOkrPending: false,
				listAlignOkrSuccess: true,
				listAlignOkrResult: action.payload.entity,
			};
		case actionTypes.FETCH_ALIGN_OKR_FAILED:
			return {
				...state,
				listAlignOkrPending: false,
				listAlignOkrSuccess: false,
				listAlignOkrError: action.error,
			};
		case actionTypes.ADD_GOALS_PENDING:
			return {
				...state,
				addGoalsError: false,
				addGoalsPending: true,
				addGoalsSuccess: false,
				addGoalsStatus: 'pending',
			};
		case actionTypes.ADD_GOALS_SUCCESS:
			return {
				...state,
				addGoalsError: false,
				addGoalsPending: false,
				addGoalsSuccess: true,
				addGoalsStatus: 'success',
			};
		case actionTypes.ADD_GOALS_FAILED:
			return {
				...state,
				addGoalsError: true,
				addGoalsPending: false,
				addGoalsSuccess: false,
				addGoalsStatus: 'error',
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
