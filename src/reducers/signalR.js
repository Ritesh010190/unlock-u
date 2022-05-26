import * as actionTypes from '../action/actionTypes';

const INITIAL_STATE = {
    showNotification: false,
    updateProgress: false,
    updatedOkr: {},
    appDrawerInfo: {
        isDrawerOpened: false,
        isNewObjectiveFormOpened: false,
        isProgressPopperOpened: false,
        isKebabMenuOpened: false,
        isOKREdit: false,
        isNewKRAdded: false,
    },
};

export default function signalRReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        case actionTypes.HIGHLIGHT_NOTIFICATION:
            return {
                ...state,
                showNotification: action.payload,
            };
        case actionTypes.SIGNALR_UPDATE_PROGRESS:
            return {
                ...state,
                updateProgress: action.payload,
            };
        case actionTypes.SIGNALR_OKR_UPDATED:
            return {
                ...state,
                updatedOkr: action.payload,
            };
        case actionTypes.IS_DRAWER_DIALOG_OPENED:
            return {
                ...state,
                appDrawerInfo: action.payload,
            };
        default:
            return state;
    }
};