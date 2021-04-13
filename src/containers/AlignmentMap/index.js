import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { AlignmentMap } from '../../components/AlignmentMap';
import { withRouter } from 'react-router-dom';
import { getAlignmentList, resetAlignment } from '../../action/alignment';
import { updateStatus, getOkrStatusList } from '../../action/myGoal';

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
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(AlignmentMap));
