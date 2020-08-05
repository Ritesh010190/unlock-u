import * as actionTypes from './actionTypes';
import { dashboardMyGoalAPI } from '../services/OkrService';
import { showLoader } from './common';

const fetchDashboardPending = () => ({
	type: actionTypes.FETCH_DASHBOARD_PENDING,
});
const fetchDashboardCompleted = (payload) => ({
	type: actionTypes.FETCH_DASHBOARD_SUCCESS,
	payload,
});
const fetchDashboardFailed = (error) => ({
	type: actionTypes.FETCH_DASHBOARD_FAILED,
	error,
});

export const getDashboardList = (data) => {
	return (dispatch) => {
		dispatch(showLoader(true));
		dispatch(fetchDashboardPending());
		return dashboardMyGoalAPI(data)
			.then((response) => {
				if (response.status === 200) {
					dispatch(fetchDashboardCompleted(response.data));
				} else {
					dispatch(fetchDashboardFailed('error'));
				}

				dispatch(showLoader(false));
			})
			.catch((error) => {
				dispatch(fetchDashboardFailed(error));
				dispatch(showLoader(false));
			});
	};
};
