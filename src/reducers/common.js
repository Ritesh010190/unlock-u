import { SHOW_LOADER, UPDATE_ROUTE } from '../action/actionTypes';

const INITIAL_STATE = {
	loaderStatus: false,
	showErrorPopup: false,
	error: '',
	currentRoute: '/unlock-me',
};

export default function commonReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case SHOW_LOADER:
			return { ...state, loaderStatus: action.payload };
		case UPDATE_ROUTE:
			return { ...state, currentRoute: action.payload };
		default:
			return { ...state };
	}
}
