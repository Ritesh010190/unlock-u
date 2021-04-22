import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { AlignmentMap } from '../../components/AlignmentMap/index';
import { withRouter } from 'react-router-dom';
import { getAlignmentList, resetAlignment } from '../../action/alignment';
import { updateStatus, getOkrStatusList, deleteObjective, deleteContributor } from '../../action/myGoal';
import {
	requestOneToOnePersonalFeedback,
	askDetailsPersonalFeedback,
	askPersonalFeedback,
	giveDetailsPersonalFeedback,
	giveUpdatePersonalFeedback,
	getCriteriaMaster,
	cancelRequestPersonalFeedback,
	requestAgainPersonalFeedback,
	viewPersonalFeedback,
} from '../../action/personalFeedback';
const mapStateToProps = (state) => {
	return {
		alignStatus: state.alignReducer.alignStatus,
		alignResult: state.alignReducer.alignResult,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getAlignmentList,
			resetAlignment,
			updateStatus,
			getOkrStatusList,
			requestOneToOnePersonalFeedback,
			askDetailsPersonalFeedback,
			askPersonalFeedback,
			giveDetailsPersonalFeedback,
			giveUpdatePersonalFeedback,
			getCriteriaMaster,
			cancelRequestPersonalFeedback,
			requestAgainPersonalFeedback,
			viewPersonalFeedback,
			deleteObjective,
			deleteContributor,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AlignmentMap));
