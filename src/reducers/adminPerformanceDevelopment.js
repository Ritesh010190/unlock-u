import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {
	reloadCategory: 0,
};

export default function adminPerformanceDevelopmentReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.PERFORMANCE_IMPROVEMENT_PLAN_STATUS:
			return {
				...state,
				performanceImprovementPlanStatusData: action.payload,
			};
		case actionTypes.RELOAD_FEEDBACK_CATEGORY_LIST:
			return {
				...state,
				reloadCategory: action.payload,
			};
		default:
			return state;
	}
}
