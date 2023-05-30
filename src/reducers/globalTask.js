import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
	globalTaskListResponse: {},
	globalTaskListStatus: '',
	isDataLoading: false,
	globalDashboardTaskListResponse: {},
	globalTaskSourceListResponse: {},
	globalTaskSourceListStatus: '',
	/**
	 * New Global Task States Start Here
	 */
};

export default function globalTaskReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.GLOBAL_TASK_PENDING:
			return {
				...state,
				globalTaskListStatus: false,
			};
		case actionTypes.GLOBAL_TASK_SUCCESS:
			return {
				...state,
				globalTaskListResponse: action.payload,
				globalTaskListStatus: true,
			};
		case actionTypes.GLOBAL_DASHBOARD_TASK_SUCCESS:
			return {
				...state,
				globalDashboardTaskListResponse: action.payload,
				globalTaskListStatus: true,
			};
		case actionTypes.GLOBAL_TASK_FAILED:
			return {
				...state,
				globalTaskListResponse: [],
				globalTaskListStatus: false,
			};
		case actionTypes.IS_DATA_LOADING:
			return {
				...state,
				isDataLoading: action.data,
			};
		case actionTypes.GLOBAL_TASK_SOURCE_PENDING:
			return {
				...state,
				globalTaskSourceListStatus: false,
			};
		case actionTypes.GLOBAL_TASK_SOURCE_SUCCESS:
			return {
				...state,
				globalTaskSourceListResponse: action.payload,
				globalTaskSourceListStatus: true,
			};
		case actionTypes.GLOBAL_TASK_SOURCE_FAILED:
			return {
				...state,
				globalTaskSourceListResponse: [],
				globalTaskSourceListStatus: false,
			};
		/**
		 * New Global Task States Start Here
		 */

		default:
			return state;
	}
}
