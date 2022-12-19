import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    teamAssessmentResponse: [],
    multipleAssessmentResponse: [],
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
        default:
            return state;
    }
}
