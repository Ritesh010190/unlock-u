import feedbackReducer from '../../reducers/feedback';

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
});

