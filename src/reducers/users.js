import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	listUserPending: false,
	listUsersSuccess: false,
	listUsersResult: [],
	listUsersError: '',
	addUsersSuccess: false,
	addUsersPending: false,
	addUsersError: false,
	addUsersStatus: 'pending',
};


export default function usersReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_USERS_PENDING:
			return {
				...state,
				listUsersPending: true,
				listUsersSuccess: false,
			};
		case actionTypes.FETCH_USERS_SUCCESS:
			return {
				...state,
				listUsersPending: false,
				listUsersSuccess: true,
				listUsersResult: action.payload.results
			};
		case actionTypes.FETCH_USERS_FAILED:
			return {
				...state,
				listUsersPending: false,
				listUsersSuccess: false,
				listUsersError: action.error,
			};
		case actionTypes.ADD_USERS_PENDING:
			return {
				...state,
				addUsersError: false,
				addUsersPending: true,
				addUsersSuccess: false,
				addUsersStatus: 'pending',
			};
		case actionTypes.ADD_USERS_SUCCESS:
			return {
				...state,
				addUsersError: false,
				addUsersPending: false,
				addUsersSuccess: true,
				addUsersStatus: 'success',
			};
		case actionTypes.ADD_USERS_FAILED:
			return {
				...state,
				addUsersError: true,
				addUsersPending: false,
				addUsersSuccess: false,
				addUsersStatus: 'error',
			};
		default:
			return state;
	}
}
