import { SHOW_LOADER, SHOW_POPUP } from '../action/actionTypes';

const INITIAL_STATE = {
	loaderStatus: false,
	showErrorPopup: false,
	error: '',
};

export default function commonReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case SHOW_LOADER:
			return { ...state, loaderStatus: action.payload };
		case SHOW_POPUP:
			return { ...state, showErrorPopup: action.payload, error: action.error };
		default:
			return { ...state };
	}
}
