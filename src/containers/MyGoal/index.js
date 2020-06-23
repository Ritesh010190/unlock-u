import { connect } from 'react-redux';

import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import { getObjectiveList } from '../../action/myGoal';
import { fetchFeedback } from '../../action/feedback';
import MyGoal from '../../components/MyGoal';
import { searchEmployee } from '../../action/search';
import { giveFeedback, askFeedback, resetFeedback, request1To1Feedback } from '../../action/feedback';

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

		searchResult: state.searchReducer.searchResult,
		giveFeedbackStatus: state.feedbackReducer.giveFeedbackStatus,
		askFeedbackStatus: state.feedbackReducer.askFeedbackStatus,
		feedback1To1Status: state.feedbackReducer.feedback1To1Status,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getObjectiveList,
			fetchFeedback,
			searchEmployee,
			giveFeedback,
			askFeedback,
			resetFeedback,
			request1To1Feedback,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(MyGoal));
