import { SHOW_LOADER } from '../action/actionTypes';

const INITIAL_STATE = {
	loaderStatus: false,
	showErrorPopup: false,
	error: '',
};

export default function commonReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case SHOW_LOADER:
			return { ...state, loaderStatus: action.payload };
		default:
			return { ...state };
	}
}
