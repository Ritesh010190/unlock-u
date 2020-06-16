import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import {
	fetchNotification,
	readNotification,
	deleteNotification,
	readSingleNotification,
} from '../../action/notification';
import { searchEmployee, searchCompleted, searchFailed } from '../../action/search';
import { logoutAction } from '../../action/signin';
import { updateRoute, showLoader } from '../../action/common';
import Header from '../../components/Header';

const mapStateToProps = (state) => {
	return {
		loaderStatus: state.commonReducer.loaderStatus,
		currentRoute: state.commonReducer.currentRoute,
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
			readNotification,
			deleteNotification,
			searchCompleted,
			searchFailed,
			logoutAction,
			updateRoute,
			showLoader,
			readSingleNotification,
		},
		dispatch
	);

export default connect(mapStateToProps, mapDispatchToProps)(Header);
