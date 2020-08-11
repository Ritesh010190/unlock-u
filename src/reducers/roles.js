import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	listRolesPending: false,
	listRolesSuccess: false,
	listRolesResult: [],
	listRolesError: '',
	addRolesSuccess: false,
	addRolesPending: false,
	addRolesError: false,
	addRolesStatus: '',
	editRolesSuccess: false,
	editRolesPending: false,
	editRolesError: false,
	editRolesStatus: '',
	assignRolesSuccess: false,
	assignRolesPending: false,
	assignRolesError: false,
	assignRolesStatus: '',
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
				listRolesResult: action.payload.entityList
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
				addRolesStatus: 'pending',
			};
		case actionTypes.ADD_ROLES_SUCCESS:
			return {
				...state,
				addRolesError: false,
				addRolesPending: false,
				addRolesSuccess: true,
				addRolesStatus: 'success',
			};
		case actionTypes.ADD_ROLES_FAILED:
			return {
				...state,
				addRolesError: true,
				addRolesPending: false,
				addRolesSuccess: false,
				addRolesStatus: 'error',
			};
		
		case actionTypes.EDIT_ROLES_PENDING:
			return {
				...state,
				editRolesError: false,
				editRolesPending: true,
				editRolesSuccess: false,
				editRolesStatus: 'pending',
			};
		case actionTypes.EDIT_ROLES_SUCCESS:
			return {
				...state,
				editRolesError: false,
				editRolesPending: false,
				editRolesSuccess: true,
				editRolesStatus: 'success',
			};
		case actionTypes.EDIT_ROLES_FAILED:
			return {
				...state,
				editRolesError: true,
				editRolesPending: false,
				editRolesSuccess: false,
				editRolesStatus: 'error',
			};
		case actionTypes.ASSIGN_ROLES_PENDING:
			return {
				...state,
				assignRolesError: false,
				assignRolesPending: true,
				assignRolesSuccess: false,
				assignRolesStatus: 'pending',
			};
		case actionTypes.ASSIGN_ROLES_SUCCESS:
			return {
				...state,
				assignRolesError: false,
				assignRolesPending: false,
				assignRolesSuccess: true,
				assignRolesStatus: 'success',
			};
		case actionTypes.ASSIGN_ROLES_FAILED:
			return {
				...state,
				assignRolesError: true,
				assignRolesPending: false,
				assignRolesSuccess: false,
				assignRolesStatus: 'error',
			};

		case actionTypes.UPDATE_STATUS: {
			return {
				...state,
				listRolesPending: false,
				listRolesSuccess: false,
				listRolesResult: [],
				listRolesError: '',
				addRolesSuccess: false,
				addRolesPending: false,
				addRolesError: false,
				addRolesStatus: '',
				editRolesSuccess: false,
				editRolesPending: false,
				editRolesError: false,
				editRolesStatus: '',
				assignRolesSuccess: false,
				assignRolesPending: false,
				assignRolesError: false,
				assignRolesStatus: '',
			}
		};
		default:
			return state;
	}
}
