import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/users';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

xdescribe('User List Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('Get Users List with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_USERS_PENDING },
			{ type: actionTypes.FETCH_USERS_SUCCESS, payload: { data: [] } },
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(actions.getUsersList([], `pageIndex=1&pageSize=10`)).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('Get Users List with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_USERS_PENDING },
			{
				type: actionTypes.FETCH_USERS_FAILED,
				error: new Error('Request failed with status code 400'),
			},
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ error: '' });
		return store.dispatch(actions.getUsersList([], `pageIndex=null&pageSize=null`)).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});

	describe('Add User Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});

		it('Add Users with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.ADD_USERS_PENDING },
				{
					type: actionTypes.ADD_USERS_FAILED,
					error: 'failed',
				},
			];

			const store = mockStore({ error: '' });
			const formData = {
				firstName: null,
				lastName: null,
				employeeCode: null,
				emailId: null,
				designation: null,
				roleId: null,
				organizationId: null,
				reportingTo: null,
			};
			return store.dispatch(actions.addUsers(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	describe('Edit User Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});

		it('Edit Users with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: [],
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.EDIT_USERS_PENDING },
				{ type: actionTypes.EDIT_USERS_SUCCESS, payload: { data: [] } },
			];

			const store = mockStore({ data: [] });
			const formData = {
				employeeId: 398,
				firstName: 'Rahul',
				lastName: 'Papnoi',
				employeeCode: '12843',
				emailId: 'rahul@example.com',
				designation: 'SSE',
				roleId: 123,
				organizationId: 123,
				reportingTo: 123,
			};
			return store.dispatch(actions.editUsers(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});

		it('Edit Users with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.EDIT_USERS_PENDING },
				{
					type: actionTypes.EDIT_USERS_FAILED,
					error: 'failed',
				},
			];

			const store = mockStore({ error: '' });
			const formData = {
				employeeId: null,
				firstName: null,
				lastName: null,
				employeeCode: null,
				emailId: null,
				designation: null,
				roleId: null,
				organizationId: null,
				reportingTo: null,
			};
			return store.dispatch(actions.editUsers(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});

	it('deleteProfilePic with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.deleteProfilePic());
	}, 3000);

	it('updateProfilePassword with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.updateProfilePassword());
	}, 3000);

	it('updateProfilePic with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.updateProfilePic());
	}, 3000);

	it('updateProfileDetail with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.updateProfileDetail());
	}, 3000);

	it('getProfile with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.getProfile());
	}, 3000);

	it('getDesignation with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.getDesignation());
	}, 3000);

	it('uploadUser with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.uploadUser());
	}, 3000);

	it('downloadUserSample with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.downloadUserSample());
	}, 3000);

	it('changeUsersOrganization with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.changeUsersOrganization());
	}, 3000);

	it('changeUsersReportingTo with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.changeUsersReportingTo());
	}, 3000);

	it('changeUsersRole with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.changeUsersRole());
	}, 3000);

	it('deleteUsers with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.deleteUsers());
	}, 3000);

	it('updateStatus with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.updateStatus());
	}, 3000);

	it('unlockUsers with success', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 200,
				response: {
					data: [],
				},
			});
		});

		const store = mockStore({ data: [] });
		return store.dispatch(actions.unlockUsers());
	}, 3000);
});
