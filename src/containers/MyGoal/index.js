import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getObjectiveList } from '../../action/myGoal';
import { fetchFeedback } from '../../action/feedback';
import MyGoal from '../../components/MyGoal';
import Feedback from '../../components/Feedback';

const mapStateToProps = (state) => {
	return {
		listOkrPending: state.okrReducer.listOkrPending,
		listOkrResult: state.okrReducer.listOkrResult,
		listOkrSuccess: state.okrReducer.listOkrSuccess,
		listOkrError: state.okrReducer.listOkrError,

		fetchFeedbackPending: state.feedbackReducer.fetchFeedbackPending,
		fetchFeedbackSuccess: state.feedbackReducer.fetchFeedbackSuccess,
		fetchFeedbackResult: state.feedbackReducer.fetchFeedbackResult,
		fetchFeedbackError: state.feedbackReducer.fetchFeedbackError,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getObjectiveList,
			fetchFeedback,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MyGoal, Feedback));
