import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    teamProgress: [],
}

export default function reportsReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case actionTypes.FETCH_TEAM_PROGRESS_PENDING:
            return {
                teamProgress: [],
            }
        case actionTypes.FETCH_TEAM_PROGRESS_SUCCESS:
            return {
                teamProgress: action.payload,
            }
        case actionTypes.FETCH_TEAM_PROGRESS_FAILED:
            return {
                teamProgress: action.error,
            }
        default:
            return state;
    }
}