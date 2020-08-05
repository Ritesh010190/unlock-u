import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	dashboardResult: [],
	dashboardStatus: '',
};

export default function dashboardReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.FETCH_DASHBOARD_PENDING:
			return {
				...state,
				dashboardStatus: 'pending',
			};
		case actionTypes.FETCH_DASHBOARD_SUCCESS:
			return {
				...state,
				dashboardStatus: 'success',
				dashboardResult: action.payload.entity,
			};
		case actionTypes.FETCH_DASHBOARD_FAILED:
			return {
				...state,
				dashboardStatus: 'error',
			};

		default:
			return state;
	}
}
