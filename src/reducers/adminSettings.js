import { PERFORMANCE_REVIEW_ROLE_LIST_FAILED, PERFORMANCE_REVIEW_ROLE_LIST_SUCCESS } from './../action/actionTypes';

const INITIAL_STATE = {
	performanceReviewRoleList: null,
	performanceReviewRoleError: null,
};

export default function adminSettingReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case PERFORMANCE_REVIEW_ROLE_LIST_SUCCESS:
			return {
				...state,
				performanceReviewRoleList: action.payload || {},
				performanceReviewRoleError: null,
			};
		case PERFORMANCE_REVIEW_ROLE_LIST_FAILED:
			return {
				...state,
				performanceReviewRoleList: null,
				performanceReviewRoleError: action.payload,
			};
		default:
			return state;
	}
}
