import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    teamAssessmentResponse: [],
};

export default function performReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case actionTypes.GET_ACCESS_TEAM_LIST_PENDING:
            return {
                ...state,
                teamAssessmentResponse: [],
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
        default:
            return state;
    }
}
