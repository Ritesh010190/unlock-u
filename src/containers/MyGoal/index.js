import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getObjectiveList } from '../../action/myGoal';
import MyGoal from '../../components/MyGoal';

const mapStateToProps = (state) => {
	return {
		listOkrPending: state.okrReducer.listOkrPending,
		listOkrResult: state.okrReducer.listOkrResult,
		listOkrSuccess: state.okrReducer.listOkrSuccess,
		listOkrError: state.okrReducer.listOkrError
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getObjectiveList
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MyGoal));
