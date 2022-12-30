import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    recognizePostResponse: [],
};

export default function recognizeReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case actionTypes.GET_RECOGNIZE_LIST_PENDING:
            return {
                ...state,
                recognizePostResponse: [],
                recognizePostResponseStatus: false,
            };
        case actionTypes.GET_RECOGNIZE_LIST_SUCCESS:
            return {
                ...state,
                recognizePostResponse: action.payload.entityList,
                recognizePostResponseStatus: true,
            };
        case actionTypes.GET_RECOGNIZE_LIST_FAILED:
            return {
                ...state,
                recognizePostResponse: [],
                recognizePostResponseStatus: false,
            };
        default:
            return state;
    }
}
