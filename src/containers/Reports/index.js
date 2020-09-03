import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { withRouter } from 'react-router-dom';
import {
	getAvgOkrReport,
	getMostWeeklyKrReport,
	getMostFeedbackReport,
	getWeeklyKrGrowthReport,
} from '../../action/report';
import Reports from '../../components/Reports';
import { updatePage, updateRoute } from '../../action/common';
import { resetAlignment } from '../../action/alignment';
import { resetFeedback, requestOneToOneFeedback } from '../../action/feedback';
import { resetOkr } from '../../action/myGoal';

const mapStateToProps = (state) => {
	return { feedbackOneOnOneStatus: state.feedbackReducer.feedback1To1Status };
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getAvgOkrReport,
			getMostWeeklyKrReport,
			getMostFeedbackReport,
			getWeeklyKrGrowthReport,
			resetOkr,
			resetAlignment,
			resetFeedback,
			updatePage,
			updateRoute,
			requestOneToOneFeedback,
		},
		dispatch
	);

export default withRouter(connect(mapStateToProps, mapDispatchToProps)(Reports));
