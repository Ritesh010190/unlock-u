import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { resetPasswordAction, updateStatus } from '../../../action/resetPassword';
import ResetPassword from '../../../components/Guest/ResetPassword';
import { updateRoute, showLoader, updatePage } from '../../../action/common';

const mapStateToProps = (state) => {
	return {
		resetPasswordStatus: state.resetPasswordReducer.resetPasswordStatus,
		pending: state.resetPasswordReducer.pending,
		messageList: state.resetPasswordReducer.messageList,
		entity: state.resetPasswordReducer.entity,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			resetPasswordAction,
			updateRoute,
			showLoader,
			updatePage,
			updateStatus,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(ResetPassword));
