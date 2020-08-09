import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import AlignmentMap from '../../components/AlignmentMap';
import { updatePage, updateRoute } from '../../action/common';
import { getAlignmentList, getAlignmentObjectivesList } from '../../action/alignment';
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
			getAlignmentObjectivesList,
			updatePage,
			updateRoute,
		},
		dispatch
	);

export default connect(mapStateToProps, mapDispatchToProps)(AlignmentMap);
