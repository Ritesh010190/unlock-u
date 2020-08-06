import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import AlignmentMap from '../../components/AlignmentMap';
import { updatePage, updateRoute } from '../../action/common';
import { getAlignmentList } from '../../action/alignment';
const mapStateToProps = (state) => {
	return {
		alignStatus: state.alignReducer.peopleViewStatus,
		alignResult: state.alignReducer.peopleViewResult,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getAlignmentList,
			updatePage,
			updateRoute,
		},
		dispatch
	);

export default connect(mapStateToProps, mapDispatchToProps)(AlignmentMap);
