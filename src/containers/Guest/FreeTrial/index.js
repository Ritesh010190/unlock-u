import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { bindActionCreators } from 'redux';
import { FreeTrial } from '../../../components/FreeTrial';
import { freeTrialApiDetails } from '../../../action/myGoal';

const mapStateToProps = (state) => {
	return {
		freeTrialData: state.okrReducer.freeTrialData,
		freeTrialStatus: state.okrReducer.freeTrialStatus,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			freeTrialApiDetails,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(FreeTrial));
