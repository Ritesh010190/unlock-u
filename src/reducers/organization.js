import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	listOrgPending: false,
	listOrgSuccess: false,
	listOrgResult: [],
	listOrgError: '',
	addOrgSuccess: false,
	addOrgPending: false,
	addOrgError: false,
	addUpdateOrgStatus: '',
	callApi: false,
};

export default function organizationReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_ORG_PENDING:
			return {
				...state,
				listOrgPending: true,
				listOrgSuccess: false,
			};
		case actionTypes.FETCH_ORG_SUCCESS:
			return {
				...state,
				listOrgPending: false,
				listOrgSuccess: true,
				listOrgResult: action.payload,
			};
		case actionTypes.FETCH_ORG_FAILED:
			return {
				...state,
				listOrgPending: false,
				listOrgSuccess: false,
				listOrgError: action.error,
			};
		case actionTypes.ADD_ORG_PENDING:
			return {
				...state,
				addOrgError: false,
				addOrgPending: true,
				addOrgSuccess: false,
				addUpdateOrgStatus: 'pending',
			};
		case actionTypes.ADD_ORG_SUCCESS:
			return {
				...state,
				addOrgError: false,
				addOrgPending: false,
				addOrgSuccess: true,
				addUpdateOrgStatus: 'success',
			};
		case actionTypes.ADD_GOALS_FAILED:
			return {
				...state,
				addOrgError: true,
				addOrgPending: false,
				addOrgSuccess: false,
				addUpdateOrgStatus: 'error',
			};
		case actionTypes.CALL_API: {
			return {
				...state,
				callApi: action.payload,
			};
		}
		default:
			return state;
	}
}
