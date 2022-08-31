import usersReducer from '../../reducers/users';
import * as actionTypes from '../../action/actionTypes';

describe('Users Reducerr', () => {
	it('should handle initial state', () => {
		expect(usersReducer(undefined, {})).toEqual({
			listUserPending: false,
			listUsersSuccess: false,
			listUsersResult: [],
			listUsersError: '',
			addUsersSuccess: false,
			addUsersPending: false,
			addUsersError: {},
			addUsersStatus: '',
			editUsersError: {},
			editUsersPending: false,
			editUsersSuccess: false,
			editUsersStatus: '',
			licenseDetailsStatus: '',
			licenseDetails: {},
		});
	});

	it('should handle FETCH_USERS_PENDING', () => {
		expect(
			usersReducer(
				{
					listUsersPending: false,
					listUsersSuccess: false,
				},
				{
					type: actionTypes.FETCH_USERS_PENDING,
				}
			)
		).toEqual({
			listUsersPending: true,
			listUsersSuccess: false,
		});
	});

	xit('should handle FETCH_USERS_SUCCESS', () => {
		expect(
			usersReducer(
				{
					listUsersPending: false,
					listUsersSuccess: false,
					listUsersResult: {},
				},
				{
					type: actionTypes.FETCH_USERS_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			listUsersPending: false,
			listUsersSuccess: true,
			listUsersResult: {
				key: 'value',
				pagingInfo: undefined,
			},
		});
	});

	xit('should handle FETCH_USERS_FAILED', () => {
		expect(
			usersReducer(
				{
					listUsersPending: false,
					listUsersSuccess: false,
					listUsersError: {},
				},
				{
					type: actionTypes.FETCH_USERS_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listUsersPending: false,
			listUsersSuccess: false,
			listUsersError: { Error: '400' },
		});
	});

	it('should handle SEARCH_USERS_PENDING', () => {
		expect(
			usersReducer(
				{
					listUsersPending: false,
					listUsersSuccess: false,
				},
				{
					type: actionTypes.SEARCH_USERS_PENDING,
				}
			)
		).toEqual({
			listUsersPending: true,
			listUsersSuccess: false,
		});
	});

	it('should handle SEARCH_USERS_SUCCESS', () => {
		expect(
			usersReducer(
				{
					listUsersPending: false,
					listUsersSuccess: false,
					listUsersResult: {},
				},
				{
					type: actionTypes.SEARCH_USERS_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			listUsersPending: false,
			listUsersSuccess: true,
			listUsersResult: { key: 'value' },
		});
	});

	it('should handle SEARCH_USERS_FAILED', () => {
		expect(
			usersReducer(
				{
					listUsersPending: false,
					listUsersSuccess: false,
					listUsersError: {},
				},
				{
					type: actionTypes.SEARCH_USERS_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listUsersPending: false,
			listUsersSuccess: false,
			listUsersError: { Error: '400' },
		});
	});

	it('should handle ADD_USERS_PENDING', () => {
		expect(
			usersReducer(
				{
					addUsersError: {},
					addUsersPending: false,
					addUsersSuccess: false,
					addUsersStatus: '',
				},
				{
					type: actionTypes.ADD_USERS_PENDING,
				}
			)
		).toEqual({
			addUsersError: {},
			addUsersPending: true,
			addUsersSuccess: false,
			addUsersStatus: 'pending',
		});
	});

	it('should handle ADD_USERS_SUCCESS', () => {
		expect(
			usersReducer(
				{
					addUsersError: {},
					addUsersPending: false,
					addUsersSuccess: false,
					addUsersStatus: '',
				},
				{
					type: actionTypes.ADD_USERS_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			addUsersError: {},
			addUsersPending: false,
			addUsersSuccess: true,
			addUsersStatus: 'success',
		});
	});

	it('should handle ADD_USERS_FAILED', () => {
		expect(
			usersReducer(
				{
					addUsersError: {},
					addUsersPending: false,
					addUsersSuccess: false,
					addUsersStatus: '',
				},
				{
					type: actionTypes.ADD_USERS_FAILED,
					error: { messageList: { Error: '400' } },
				}
			)
		).toEqual({
			addUsersError: { Error: '400' },
			addUsersPending: false,
			addUsersSuccess: false,
			addUsersStatus: 'error',
		});
	});

	it('should handle EDIT_USERS_PENDING', () => {
		expect(
			usersReducer(
				{
					editUsersError: {},
					editUsersPending: false,
					editUsersSuccess: false,
					editUsersStatus: '',
				},
				{
					type: actionTypes.EDIT_USERS_PENDING,
				}
			)
		).toEqual({
			editUsersError: {},
			editUsersPending: true,
			editUsersSuccess: false,
			editUsersStatus: 'pending',
		});
	});

	it('should handle EDIT_USERS_SUCCESS', () => {
		expect(
			usersReducer(
				{
					editUsersError: {},
					editUsersPending: false,
					editUsersSuccess: false,
					editUsersStatus: '',
				},
				{
					type: actionTypes.EDIT_USERS_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			editUsersError: {},
			editUsersPending: false,
			editUsersSuccess: true,
			editUsersStatus: 'success',
		});
	});

	it('should handle EDIT_USERS_FAILED', () => {
		expect(
			usersReducer(
				{
					editUsersError: {},
					editUsersPending: false,
					editUsersSuccess: false,
					editUsersStatus: '',
				},
				{
					type: actionTypes.EDIT_USERS_FAILED,
					error: { messageList: { Error: '400' } },
				}
			)
		).toEqual({
			editUsersError: { Error: '400' },
			editUsersPending: false,
			editUsersSuccess: false,
			editUsersStatus: 'error',
		});
	});

	xit('should handle UPDATE_STATUS', () => {
		expect(
			usersReducer(
				{
					editUsersError: {},
					editUsersPending: false,
					editUsersSuccess: false,
					editUsersStatus: '',
				},
				{
					type: actionTypes.UPDATE_STATUS,
				}
			)
		).toEqual({
			listUserPending: false,
			listUsersSuccess: false,
			listUsersResult: [],
			listUsersError: '',
			addUsersSuccess: false,
			addUsersPending: false,
			addUsersError: {},
			addUsersStatus: '',
			editUsersError: {},
			editUsersPending: false,
			editUsersSuccess: false,
			editUsersStatus: '',
			licenseDetailsStatus: '',
			licenseDetails: {},
		});
	});
});
