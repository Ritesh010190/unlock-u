import feedbackReducer from '../../reducers/feedback';
import * as actionTypes from '../../action/actionTypes';

describe('Feedback Reducer', () => {
    it('should handle initial state', () => {
        expect(feedbackReducer(undefined, {})).toEqual({
            fetchFeedbackPending: false,
            fetchFeedbackSuccess: false,
            fetchFeedbackResult: [],
            fetchFeedbackError: {},
            giveFeedbackStatus: '',
            askFeedbackStatus: '',
            feedback1To1Status: '',
            commentFeedback: false,
        });
    });
    
    it('should handle FETCH_FEEDBACK_PENDING', () => {
		expect(
			feedbackReducer(
				{
					fetchFeedbackPending: false,
				    fetchFeedbackSuccess: true,
				},
				{
					type: actionTypes.FETCH_FEEDBACK_PENDING,
				}
			)
		).toEqual({
			fetchFeedbackPending: true,
            fetchFeedbackSuccess: false,
		});
    });
    
    it('should handle FETCH_FEEDBACK_SUCCESS', () => {
		expect(
			feedbackReducer(
				{
					fetchFeedbackPending: true,
                    fetchFeedbackSuccess: false,
                    fetchFeedbackResult: {},
				},
				{
                    type: actionTypes.FETCH_FEEDBACK_SUCCESS,
                    payload: {
                        entity: {'key': 'value'}
                    }
				}
			)
		).toEqual({
			fetchFeedbackPending: false,
            fetchFeedbackSuccess: true,
            fetchFeedbackResult: {'key' : 'value'},
		});
	});

    it('should handle FETCH_FEEDBACK_FAILED', () => {
		expect(
			feedbackReducer(
				{
					fetchFeedbackPending: true,
                    fetchFeedbackSuccess: true,
                    fetchFeedbackError: {},
				},
				{
                    type: actionTypes.FETCH_FEEDBACK_FAILED,
                    error: { 'Error': '400' }
				}
			)
		).toEqual({
			fetchFeedbackPending: false,
            fetchFeedbackSuccess: false,
            fetchFeedbackError: { 'Error': '400' },
		});
	});


    it('should handle GIVE_FEEDBACK_PENDING', () => {
		expect(
			feedbackReducer(
				{
					giveFeedbackStatus: '',
				},
				{
					type: actionTypes.GIVE_FEEDBACK_PENDING,
				}
			)
		).toEqual({
			giveFeedbackStatus: 'pending',
		});
    });
    
    it('should handle GIVE_FEEDBACK_SUCCESS', () => {
		expect(
			feedbackReducer(
				{
					giveFeedbackStatus: '',
				},
				{
                    type: actionTypes.GIVE_FEEDBACK_SUCCESS,
                    payload: { status: 200},
				}
			)
		).toEqual({
			giveFeedbackStatus: 'success',
		});
	});

    it('should handle GIVE_FEEDBACK_FAILED', () => {
		expect(
			feedbackReducer(
				{
					giveFeedbackStatus: '',
				},
				{
                    type: actionTypes.GIVE_FEEDBACK_FAILED,
				}
			)
		).toEqual({
			giveFeedbackStatus: 'error',
		});
	});


    it('should handle ASK_FEEDBACK_PENDING', () => {
		expect(
			feedbackReducer(
				{
					askFeedbackStatus: '',
				},
				{
					type: actionTypes.ASK_FEEDBACK_PENDING,
				}
			)
		).toEqual({
			askFeedbackStatus: 'pending',
		});
    });
    
    it('should handle ASK_FEEDBACK_SUCCESS', () => {
		expect(
			feedbackReducer(
				{
					askFeedbackStatus: '',
				},
				{
                    type: actionTypes.ASK_FEEDBACK_SUCCESS,
                    payload: { status: 200},
				}
			)
		).toEqual({
			askFeedbackStatus: 'success',
		});
	});

    it('should handle ASK_FEEDBACK_FAILED', () => {
		expect(
			feedbackReducer(
				{
					askFeedbackStatus: '',
				},
				{
                    type: actionTypes.ASK_FEEDBACK_FAILED,
				}
			)
		).toEqual({
			askFeedbackStatus: 'error',
		});
	});


    it('should handle FEEDBACK_1_TO_1_PENDING', () => {
		expect(
			feedbackReducer(
				{
					feedback1To1Status: '',
				},
				{
					type: actionTypes.FEEDBACK_1_TO_1_PENDING,
				}
			)
		).toEqual({
			feedback1To1Status: 'pending',
		});
    });
    
    it('should handle FEEDBACK_1_TO_1_SUCCESS', () => {
		expect(
			feedbackReducer(
				{
					feedback1To1Status: '',
				},
				{
                    type: actionTypes.FEEDBACK_1_TO_1_SUCCESS,
                    payload: { status: 200},
				}
			)
		).toEqual({
			feedback1To1Status: 'success',
		});
	});

    it('should handle FEEDBACK_1_TO_1_FAILED', () => {
		expect(
			feedbackReducer(
				{
					feedback1To1Status: '',
				},
				{
                    type: actionTypes.FEEDBACK_1_TO_1_FAILED,
				}
			)
		).toEqual({
			feedback1To1Status: 'error',
		});
	});


    it('should handle COMMENT_FEEDBACK_PENDING', () => {
		expect(
			feedbackReducer(
				{
					commentFeedbackStatus: '',
				},
				{
					type: actionTypes.COMMENT_FEEDBACK_PENDING,
				}
			)
		).toEqual({
			commentFeedbackStatus: 'pending',
		});
    });
    
    it('should handle COMMENT_FEEDBACK_SUCCESS', () => {
		expect(
			feedbackReducer(
				{
					commentFeedbackStatus: '',
				},
				{
                    type: actionTypes.COMMENT_FEEDBACK_SUCCESS,
                    payload: { status: 200},
				}
			)
		).toEqual({
			commentFeedbackStatus: 'success',
		});
	});

    it('should handle COMMENT_FEEDBACK_FAILED', () => {
		expect(
			feedbackReducer(
				{
					commentFeedbackStatus: '',
				},
				{
                    type: actionTypes.COMMENT_FEEDBACK_FAILED,
				}
			)
		).toEqual({
			commentFeedbackStatus: 'error',
		});
	});

    it('should handle RESET_FEEDBACK', () => {
		expect(
			feedbackReducer({
				fetchFeedbackPending: true,
                fetchFeedbackSuccess: true,
                fetchFeedbackResult: [],
                fetchFeedbackError: {},
                giveFeedbackStatus: '',
                askFeedbackStatus: '',
                feedback1To1Status: '',
                commentFeedback: true,
			}, {
				type: actionTypes.RESET_FEEDBACK
			})
		).toEqual(
			{
                fetchFeedbackPending: false,
                fetchFeedbackSuccess: false,
                fetchFeedbackResult: [],
                fetchFeedbackError: {},
                giveFeedbackStatus: '',
                askFeedbackStatus: '',
                feedback1To1Status: '',
                commentFeedback: false,
			}
		)
    });

});