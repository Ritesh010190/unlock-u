import { SET_RELOAD_KPI_LIST, SET_SHOW_KPI_CREATE_OPEN } from '../action/actionTypes';

const INITIAL_STATE = {
	reloadKpiList: false,
	showKpiCreateOpen: false,
};

export default function kpiReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case SET_RELOAD_KPI_LIST:
			return { ...state, reloadKpiList: action.payload };
		case SET_SHOW_KPI_CREATE_OPEN:
			return { ...state, showKpiCreateOpen: action.payload };
		default:
			return { ...state };
	}
}
