import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getPeopleViewList, resetPeople } from '../../action/people';
import People from '../../components/People';
import { updatePage, updateRoute, updatePrevRoute } from '../../action/common';
import { fetchNotification } from '../../action/notification';

const mapStateToProps = (state) => {
	return {
		peopleViewStatus: state.peopleReducer.peopleViewStatus,
		peopleViewResult: state.peopleReducer.peopleViewResult,
		currentRoute: state.commonReducer.currentRoute,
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
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(People));
