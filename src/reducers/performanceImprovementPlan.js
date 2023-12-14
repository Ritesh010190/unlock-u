import * as actionTypes from './../action/actionTypes';

const INITIAL_STATE = {};

export default function performanceImprovementPlanReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		// case actionTypes.GET_EMPLOYEE_ASSESSMENT_PENDING:
		// 	return {
		// 		...state,
		// 		employeeAssessmentResponse: null,
		// 		employeeAssessmentResponseStatus: false,
		// 	};
		default:
			return state;
	}
}
