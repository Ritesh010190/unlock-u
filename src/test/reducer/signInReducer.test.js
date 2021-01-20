import * as actionTypes from '../../action/actionTypes';
import signReducer from '../../reducers/signin';

describe('Signin reducer', () => {
	it('should handle initial state', () => {
		expect(signReducer(undefined, {})).toEqual({
			entity: {},
			entityList: [],
			signInStatus: '',
			pending: false,
			messageList: [],
			error: {},
		});
	});

	it('should handle SIGIN_PENDING', () => {
		expect(
			signReducer(
				{
					pending: false,
					messageList: [],
				},
				{
					type: actionTypes.SIGIN_PENDING,
				}
			)
		).toEqual({
			pending: true,
			messageList: [],
		});
	});

	it('should handle SIGIN_SUCCESS', () => {
		expect(
			signReducer(
				{
					pending: true,
					entity: {},
					signInStatus: '',
					messageList: [],
				},
				{
					type: actionTypes.SIGIN_SUCCESS,
					payload: {
						entity: { key: 'value' },
						status: '200',
						messageList: [1, 2],
					},
				}
			)
		).toEqual({
			pending: false,
			entity: { key: 'value' },
			signInStatus: '200',
			messageList: [1, 2],
		});
	});

	it('should handle SIGIN_FAILED', () => {
		expect(
			signReducer(
				{
					pending: true,
					error: {},
				},
				{
					type: actionTypes.SIGIN_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			pending: false,
			error: { Error: '400' },
		});
	});

	it('should handle LOGOUT', () => {
		expect(
			signReducer(
				{},
				{
					type: actionTypes.LOGOUT,
				}
			)
		).toEqual({
			entity: {},
			entityList: [],
			signInStatus: '',
			pending: false,
			messageList: [],
			error: {},
		});
	});

	it('should handle UPDATE_STATUS', () => {
		expect(
			signReducer(
				{},
				{
					type: actionTypes.UPDATE_STATUS,
				}
			)
		).toEqual({
			entity: {},
			entityList: [],
			signInStatus: '',
			pending: false,
			messageList: [],
			error: {},
		});
	});
});
