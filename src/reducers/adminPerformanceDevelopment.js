import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {};

export default function performanceImprovementPlanReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case actionTypes.PERFORMANCE_IMPROVEMENT_PLAN_STATUS:
			return {
				...state,
				performanceImprovementPlanStatusData: action.payload,
			};
		default:
			return state;
	}
}
