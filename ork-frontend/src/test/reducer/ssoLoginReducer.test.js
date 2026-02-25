import * as actionTypes from '../../action/actionTypes';
import ssoLoginReducer from '../../reducers/ssoLogin';

describe('SSO Login reducer', () => {
	it('should handle initial state', () => {
		expect(ssoLoginReducer(undefined, {})).toEqual({
			entity: {},
			entityList: [],
			ssoLoginStatus: '',
			pending: false,
			messageList: [],
			error: {},
		});
	});

	it('should handle SSO_LOGIN_PENDING', () => {
		expect(
			ssoLoginReducer(
				{
					pending: false,
					messageList: [],
				},
				{
					type: actionTypes.SSO_LOGIN_PENDING,
				}
			)
		).toEqual({
			pending: true,
			messageList: [],
		});
	});

	it('should handle SSO_LOGIN_SUCCESS', () => {
		expect(
			ssoLoginReducer(
				{
					pending: true,
					messageList: [],
				},
				{
					type: actionTypes.SSO_LOGIN_SUCCESS,
					payload: {
						entity: { key: 'value' },
						status: 'success',
						messageList: { key: 'value' },
					},
				}
			)
		).toEqual({
			pending: false,
			entity: { key: 'value' },
			ssoLoginStatus: 'success',
			messageList: { key: 'value' },
		});
	});

	it('should handle SSO_LOGIN_FAILED', () => {
		expect(
			ssoLoginReducer(
				{
					pending: false,
					error: {},
				},
				{
					type: actionTypes.SSO_LOGIN_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			pending: false,
			error: { Error: '400' },
		});
	});
});
