import forgotPasswordReducer from '../../reducers/forgotPassword';
import * as actionTypes from '../../action/actionTypes';

describe('Forgot Password reducer', () => {
    it('should handle initial state', () => {
        expect(forgotPasswordReducer(undefined, {})).toEqual({
            entity: {},
            entityList: [],
            forgotPasswordStatus: '',
            pending: false,
            messageList: [],
            error: {},
        });
    });	

    it('should handle FORGOT_PASSWORD_PENDING', () => {
		expect(
			forgotPasswordReducer({
				pending: false,
				messageList: [],
			}, {
				type: actionTypes.FORGOT_PASSWORD_PENDING
			})
		).toEqual(
			{
				pending: true,
				messageList: [],
			}
		)
	});

	it('should handle FORGOT_PASSWORD_SUCCESS', () => {
		expect(
			forgotPasswordReducer({
				pending: false,
				entity: {},
				forgotPasswordStatus: '',
				messageList: {},
			}, {
				type: actionTypes.FORGOT_PASSWORD_SUCCESS,
				payload: {
                    entity: {'key': 'value'},
                    messageList: {'key': 'value'},
                    status: 200,
				}
			})
		).toEqual(
			{
				pending: false,
				entity: {'key': 'value'},
				forgotPasswordStatus: 200,
				messageList: {'key': 'value'},
			}
		)
	});

	it('should handle FORGOT_PASSWORD_FAILED', () => {
		expect(
			forgotPasswordReducer({
				pending: true,
				forgotPasswordStatus: '',
				error: {},
			}, {
				type: actionTypes.FORGOT_PASSWORD_FAILED,
				error: { 'Error': '400' }
			})
		).toEqual(
			{
				pending: false,
				forgotPasswordStatus: 401,
				error: { 'Error': '400' },
			}
		)
    });

    it('should handle UPDATE_STATUS', () => {
		expect(
			forgotPasswordReducer({
				entity: {'key': 'value'},
				entityList: [],
				forgotPasswordStatus: '',
				pending: false,
				messageList: {'key': 'value'},
				error:  { 'Error': '400' },
			}, {
				type: actionTypes.UPDATE_STATUS
			})
		).toEqual(
			{
                entity: {},
				entityList: [],
				forgotPasswordStatus: '',
				pending: false,
				messageList: [],
				error: {},
			}
		)
    });
});