import {
	PERFORMANCE_REVIEW_CORE_VALUE_LIST_FAILED,
	PERFORMANCE_REVIEW_CORE_VALUE_LIST_SUCCESS,
	PERFORMANCE_REVIEW_ROLE_LIST_FAILED,
	PERFORMANCE_REVIEW_ROLE_LIST_SUCCESS,
	UPDATE_COMPETENCY_RATING_TAB_VALUE,
	CURRENT_TAB_SELECTION,
} from './../action/actionTypes';

const INITIAL_STATE = {
	performanceReviewRoleList: null,
	performanceReviewRoleError: null,
	performanceReviewCoreValueList: null,
	performanceReviewCoreValueError: null,
	competencyRatingSettingTabValue: 0,
	selectionValue: '',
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
		case PERFORMANCE_REVIEW_CORE_VALUE_LIST_SUCCESS:
			return {
				...state,
				performanceReviewCoreValueList: action.payload || {},
				performanceReviewRoleError: null,
			};
		case PERFORMANCE_REVIEW_CORE_VALUE_LIST_FAILED:
			return {
				...state,
				performanceReviewCoreValueList: null,
				performanceReviewCoreValueError: action.payload,
			};
		case UPDATE_COMPETENCY_RATING_TAB_VALUE:
			return {
				...state,
				competencyRatingSettingTabValue: action.payload,
			};
		case CURRENT_TAB_SELECTION:
			return {
				...state,
				selectionValue: action.payload,
			};

		default:
			return state;
	}
}
