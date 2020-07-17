import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {
	fetchNotification,
	readAlerts,
	deleteNotification,
	readSingleNotification,
	resetNotification,
} from '../../action/notification';
import { searchEmployee, searchCompleted, searchFailed } from '../../action/search';
import { logoutAction } from '../../action/signin';
import { updateRoute, showLoader, updatePage, getCycleDetails } from '../../action/common';
import { getObjectiveList } from '../../action/myGoal';
import Header from '../../components/Header';

const mapStateToProps = (state) => {
	return {
		loaderStatus: state.commonReducer.loaderStatus,
		currentRoute: state.commonReducer.currentRoute,
		globalSearchPage: state.commonReducer.globalSearchPage,

		listOkrPending: state.okrReducer.listOkrPending,
		listOkrResult: state.okrReducer.listOkrResult,
		listOkrSuccess: state.okrReducer.listOkrSuccess,
		listOkrError: state.okrReducer.listOkrError,

		searchPending: state.searchReducer.searchPending,
		searchResult: state.searchReducer.searchResult,
		searchSuccess: state.searchReducer.searchSuccess,
		searchError: state.searchReducer.searchError,

		listNotificationPending: state.notificationReducer.listNotificationPending,
		listNotificationResult: state.notificationReducer.listNotificationResult,
		listNotificationSuccess: state.notificationReducer.listNotificationSuccess,
		listNotificationError: state.notificationReducer.listNotificationError,
		readNotificationSuccess: state.notificationReducer.readNotificationSuccess,
		deleteNotificationSuccess: state.notificationReducer.deleteNotificationSuccess,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			searchEmployee,
			fetchNotification,
			deleteNotification,
			searchCompleted,
			searchFailed,
			logoutAction,
			updateRoute,
			showLoader,
			readSingleNotification,
			readAlerts,
			resetNotification,
			updatePage,
			getObjectiveList,
			getCycleDetails,
		},
		dispatch
	);

export default connect(mapStateToProps, mapDispatchToProps)(Header);
