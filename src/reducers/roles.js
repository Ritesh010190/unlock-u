import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	listRolesPending: false,
	listRolesSuccess: false,
	listRolesResult: [],
	listRolesError: '',
	addRolesSuccess: false,
	addRolesPending: false,
	addRolesError: false,
};


export default function rolesReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_ROLES_PENDING:
			return {
				...state,
				listRolesPending: true,
				listRolesSuccess: false,
			};
		case actionTypes.FETCH_ROLES_SUCCESS:
			return {
				...state,
				listRolesPending: false,
				listRolesSuccess: true,
				listRolesResult: action.payload
			};
		case actionTypes.FETCH_ROLES_FAILED:
			return {
				...state,
				listRolesPending: false,
				listRolesSuccess: false,
				listRolesError: action.error,
			};
		case actionTypes.ADD_ROLES_PENDING:
			return {
				...state,
				addRolesError: false,
				addRolesPending: true,
				addRolesSuccess: false,
			};
		case actionTypes.ADD_ROLES_SUCCESS:
			return {
				...state,
				addRolesError: false,
				addRolesPending: false,
				addRolesSuccess: true,
			};
		case actionTypes.ADD_ROLES_FAILED:
			return {
				...state,
				addRolesError: true,
				addRolesPending: false,
				addRolesSuccess: false,
			};
		default:
			return state;
	}
}
