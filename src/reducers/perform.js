import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    teamAssessmentResponse: [],
    multipleAssessmentResponse: [],
    employeeAssessmentResponse: [],
    performanceAlert: null,
    performanceCycle: null,
};

export default function performReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case actionTypes.GET_ACCESS_TEAM_LIST_PENDING:
            return {
                ...state,
                // teamAssessmentResponse: [],
            };
        case actionTypes.GET_ACCESS_TEAM_LIST_SUCCESS:
            return {
                ...state,
                teamAssessmentResponse: action.payload.entity,
            };
        case actionTypes.GET_ACCESS_TEAM_LIST_FAILED:
            return {
                ...state,
                teamAssessmentResponse: [],
            };
        case actionTypes.GET_MULTIPLE_ASSESSMENT_PENDING:
            return {
                ...state,
                multipleAssessmentResponse: [],
            };
        case actionTypes.GET_MULTIPLE_ASSESSMENT_SUCCESS:
            return {
                ...state,
                multipleAssessmentResponse: action.payload.entityList,
            };
        case actionTypes.GET_MULTIPLE_ASSESSMENT_FAILED:
            return {
                ...state,
                multipleAssessmentResponse: [],
            };
        case actionTypes.RESET_TEAM_ASSESSMENT:
            return {
                ...state,
                teamAssessmentResponse: [],
            };
        case actionTypes.GET_EMPLOYEE_ASSESSMENT_PENDING:
            return {
                ...state,
                employeeAssessmentResponse: [],
            };
        case actionTypes.GET_EMPLOYEE_ASSESSMENT_SUCCESS:
            return {
                ...state,
                employeeAssessmentResponse: action.payload.entity,
            };
        case actionTypes.GET_EMPLOYEE_ASSESSMENT_FAILED:
            return {
                ...state,
                employeeAssessmentResponse: [],
            };
        case actionTypes.GET_PERFORMANCE_CYCLE_PENDING:
            return {
                ...state,
                employeeAssessmentCycleList: [],
            };
        case actionTypes.GET_PERFORMANCE_CYCLE_SUCCESS:
            return {
                ...state,
                employeeAssessmentCycleList: action.payload.entityList,
            };
        case actionTypes.GET_PERFORMANCE_CYCLE_FAILED:
            return {
                ...state,
                employeeAssessmentCycleList: [],
            };
        case actionTypes.GET_PERFORMANCE_ALERT_PENDING:
            return {
                ...state,
                performanceAlert: null,
            };
        case actionTypes.GET_PERFORMANCE_ALERT_SUCCESS:
            return {
                ...state,
                performanceAlert: action.payload.entity,
            };
        case actionTypes.GET_PERFORMANCE_ALERT_FAILED:
            return {
                ...state,
                performanceAlert: null,
            };
        case actionTypes.SET_PERFORMANCE_CYCLE:
            return {
                ...state,
                performanceCycle: action.payload,
            };
        default:
            return state;
    }
}
