import { SHOW_LOADER, UPDATE_ROUTE, UPDATE_PAGE } from '../action/actionTypes';

const INITIAL_STATE = {
	loaderStatus: false,
	currentRoute: '/unlock-me',
	globalSearchPage: 1,
};

export default function commonReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case SHOW_LOADER:
			return { ...state, loaderStatus: action.payload };
		case UPDATE_ROUTE:
			return { ...state, currentRoute: action.payload };
		case UPDATE_PAGE:
			return { ...state, globalSearchPage: action.payload };
		default:
			return { ...state };
	}
}
