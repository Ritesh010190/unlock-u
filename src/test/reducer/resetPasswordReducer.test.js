import resetPasswordReducer from '../../reducers/resetPassword';
import * as actionTypes from '../../action/actionTypes';

describe('Reset Password Reducer', () => {
    it('should handle initial state', () => {
        expect(resetPasswordReducer(undefined, {})).toEqual({
            entity: {},
            entityList: [],
            resetPasswordStatus: '',
            pending: false,
            messageList: [],
            error: {},
        });
    });
    
    it('should handle RESET_PASSWORD_PENDING', () => {
		expect(
			resetPasswordReducer({
				pending: false,
				messageList: [],
			}, {
				type: actionTypes.RESET_PASSWORD_PENDING
			})
		).toEqual(
			{
				pending: true,
				messageList: [],
			}
		)
	});

	it('should handle RESET_PASSWORD_SUCCESS', () => {
		expect(
			resetPasswordReducer({
				pending: false,
				entity: {},
				resetPasswordStatus: '',
				messageList: {},
			}, {
				type: actionTypes.RESET_PASSWORD_SUCCESS,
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
				resetPasswordStatus: 200,
				messageList: {'key': 'value'},
			}
		)
	});

	it('should handle RESET_PASSWORD_FAILED', () => {
		expect(
			resetPasswordReducer({
				pending: true,
				resetPasswordStatus: '',
				error: {},
			}, {
				type: actionTypes.RESET_PASSWORD_FAILED,
				error: { 'Error': '400' }
			})
		).toEqual(
			{
				pending: false,
				resetPasswordStatus: 401,
				error: { 'Error': '400' },
			}
		)
    });

    it('should handle UPDATE_STATUS', () => {
		expect(
			resetPasswordReducer({
				entity: {'key': 'value'},
				entityList: [],
				resetPasswordStatus: '',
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
				resetPasswordStatus: '',
				pending: false,
				messageList: [],
				error: {},
			}
		)
    });
});