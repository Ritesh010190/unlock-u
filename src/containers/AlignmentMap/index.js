import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import AlignmentMap from '../../components/AlignmentMap';
import { updatePage, updateRoute, getPreviousCycleDetails, updatePrevRoute } from '../../action/common';
import {
	getAlignmentList,
	getAlignmentObjectivesList,
	resetAlignment,
	updateAlignmentStatus,
	getAlignmentGraphList,
} from '../../action/alignment';
import {
	resetFeedback,
	giveFeedback,
	askFeedback,
	commentFeedback,
	requestOneToOneFeedback,
	fetchFeedback,
} from '../../action/feedback';
import {
	resetOkr,
	addMyGoals,
	updateKrProgress,
	deleteObjective,
	getAlignObjective,
	editMyGoals,
	updateStatus,
	deleteContributor,
	unlockRequest,
	alignMyGoals,
	getOkrStatusList,
	getEmployeeViewGoals,
	checkAlignStatus,
	updateGoalDetails,
	getGoalsDetails,
} from '../../action/myGoal';
import { searchEmployee } from '../../action/search';

const mapStateToProps = (state) => {
	return {
		alignStatus: state.alignReducer.alignStatus,
		alignResult: state.alignReducer.alignResult,
		listOkrSuccess: 'success',
		globalSearchPage: state.commonReducer.globalSearchPage,

		listOkrPending: state.okrReducer.listOkrPending,
		listOkrResult: state.okrReducer.listOkrResult,
		listOkrError: state.okrReducer.listOkrError,

		listAlignOkrPending: state.okrReducer.listAlignOkrPending,
		listAlignOkrResult: state.okrReducer.listAlignOkrResult,
		listAlignOkrSuccess: state.okrReducer.listAlignOkrSuccess,
		listAlignOkrError: state.okrReducer.listAlignOkrError,

		fetchFeedbackPending: state.feedbackReducer.fetchFeedbackPending,
		fetchFeedbackSuccess: state.feedbackReducer.fetchFeedbackSuccess,
		fetchFeedbackResult: state.feedbackReducer.fetchFeedbackResult,
		fetchFeedbackError: state.feedbackReducer.fetchFeedbackError,

		searchResult: state.searchReducer.searchResult,
		giveFeedbackStatus: state.feedbackReducer.giveFeedbackStatus,
		askFeedbackStatus: state.feedbackReducer.askFeedbackStatus,
		feedbackOneOnOneStatus: state.feedbackReducer.feedback1To1Status,

		commentFeedbackStatus: state.feedbackReducer.commentFeedbackStatus,
		addGoalsStatus: state.okrReducer.addGoalsStatus,
		editGoalsStatus: state.okrReducer.editGoalsStatus,
		updateKrProgressStatus: state.okrReducer.updateKrProgressStatus,
		alignGoalsStatus: state.okrReducer.alignGoalsStatus,

		listOkrStatusSuccess: state.okrReducer.listOkrStatusSuccess,
		listOkrStatusResult: state.okrReducer.listOkrStatusResult,
		prevRoute: state.commonReducer.prevRoute,
	};
};

const mapDispatchToProps = (dispatch) =>
	bindActionCreators(
		{
			getAlignmentList,
			getAlignmentObjectivesList,
			updatePage,
			updateRoute,
			resetFeedback,
			resetAlignment,
			updateStatus,
			searchEmployee,
			giveFeedback,
			askFeedback,
			resetOkr,
			commentFeedback,
			addMyGoals,
			deleteObjective,
			updateKrProgress,
			editMyGoals,
			deleteContributor,
			getPreviousCycleDetails,
			unlockRequest,
			alignMyGoals,
			getOkrStatusList,
			getEmployeeViewGoals,
			getAlignObjective,
			requestOneToOneFeedback,
			fetchFeedback,
			updatePrevRoute,
			checkAlignStatus,
			updateAlignmentStatus,
			updateGoalDetails,
			getGoalsDetails,
			getAlignmentGraphList,
		},
		dispatch
	);

export default connect(mapStateToProps, mapDispatchToProps)(AlignmentMap);
