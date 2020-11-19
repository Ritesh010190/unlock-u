import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { sigInAction, updateStatus } from '../../../action/signin';
import SignIn from '../../../components/Guest/SignIn';
import { updateRoute, showLoader, updatePage, getCycleDetails } from '../../../action/common';

const mapStateToProps = (state) => {
	return {
		signInStatus: state.signReducer.signInStatus,
		pending: state.signReducer.pending,
		messageList: state.signReducer.messageList,
		entity: state.signReducer.entity,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			sigInAction,
			updateRoute,
			showLoader,
			updatePage,
			updateStatus,
			getCycleDetails,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(SignIn));
