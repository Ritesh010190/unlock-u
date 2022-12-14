import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    teamAssessmentList: [],
};

export default function performReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case actionTypes.GET_ACCESS_TEAM_LIST_PENDING:
            return {
                ...state,
                teamAssessmentList: [],
            };
        case actionTypes.GET_ACCESS_TEAM_LIST_SUCCESS:
            return {
                ...state,
                teamAssessmentList: action.payload.entityList,
            };
        case actionTypes.GET_ACCESS_TEAM_LIST_FAILED:
            return {
                ...state,
                teamAssessmentList: action.error,
            };
        default:
            return state;
    }
}
