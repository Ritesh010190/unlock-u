import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getPeopleViewList, resetPeople } from '../../action/people';
import People from '../../components/People';
import { updatePage, updateRoute, updatePrevRoute } from '../../action/common';
import { fetchNotification } from '../../action/notification';
import {
	getOnboarding,
	updateOnboarding,
	updateOnboardingCount,
	getOnboardingCount,
	updateCalloutPanel,
} from '../../action/onboarding';

const mapStateToProps = (state) => {
	return {
		peopleViewStatus: state.peopleReducer.peopleViewStatus,
		peopleViewResult: state.peopleReducer.peopleViewResult,
		currentRoute: state.commonReducer.currentRoute,

		onboardingStatus: state.onboardingReducer.onboardingStatus,
		onboardingResult: state.onboardingReducer.onboardingResult,
		onboardingCount: state.onboardingReducer.onboardingCount,
		activeOnboardingPanel: state.onboardingReducer.activeOnboardingPanel,
		dashboardCurrentTab: state.commonReducer.dashboardCurrentTab,

		getPermissionStatus: state.rolesReducer.getPermissionStatus,
		getPermissionResult: state.rolesReducer.getPermissionResult,
		userSelectedCycle: state.commonReducer.userSelectedCycle,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getPeopleViewList,
			updatePage,
			updateRoute,
			updatePrevRoute,
			resetPeople,
			fetchNotification,
			getOnboarding,
			updateOnboarding,
			updateOnboardingCount,
			getOnboardingCount,
			updateCalloutPanel,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(People));
