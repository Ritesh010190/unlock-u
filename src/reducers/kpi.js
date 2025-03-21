import {
	SET_RELOAD_KPI_LIST,
	SET_SHOW_KPI_CREATE_OPEN,
	SET_CYCLE_DETAILS_DEFAULT_KPI,
	FAIL_CYCLE_DETAILS_DEFAULT_KPI,
	PENDING_CYCLE_DETAILS_DEFAULT_KPI,
	SET_KPI_TYPE,
} from '../action/actionTypes';

const INITIAL_STATE = {
	reloadKpiList: false,
	showKpiCreateOpen: false,
	cycleDetailsForDefaultKpi: null,
	kpiType: 3,
};

export default function kpiReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
		case SET_RELOAD_KPI_LIST:
			return { ...state, reloadKpiList: action.payload };
		case SET_SHOW_KPI_CREATE_OPEN:
			return { ...state, showKpiCreateOpen: action.payload };
		case SET_KPI_TYPE:
			return { ...state, kpiType: action.payload };
		case SET_CYCLE_DETAILS_DEFAULT_KPI:
			return { ...state, cycleDetailsForDefaultKpi: action.payload };
		case FAIL_CYCLE_DETAILS_DEFAULT_KPI:
			return { ...state, cycleDetailsForDefaultKpi: null };
		case PENDING_CYCLE_DETAILS_DEFAULT_KPI:
			return { ...state, cycleDetailsForDefaultKpi: null };
		default:
			return { ...state };
	}
}
