import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/users';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('User List Action', () => {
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
	
		// it('Add Users with success', () => {
		// 	moxios.wait(() => {
		// 		const request = moxios.requests.mostRecent();
		// 		request.respondWith({
		// 			status: 200,
		// 			response: {
		// 				data: [],
		// 			},
		// 		});
		// 	});
	
		// 	const expectedActions = [
		// 		{ type: actionTypes.ADD_USERS_PENDING },
		// 		{ type: actionTypes.ADD_USERS_SUCCESS, payload: { data: [] } },
		// 	];
	
		// 	const store = mockStore({ data: [] });
		// 	const formData = {
		// 		firstName: 'Rahul',
		// 		lastName: 'Papnoi',
		// 		employeeCode: '12843',
		// 		emailId: 'rahulpapnoi08@gmail.com',
		// 		designation: 'Developer',
		// 		roleId: 3,
		// 		organizationId: 24,
		// 		reportingTo: 1234,
		// 	}
		// 	return store.dispatch(actions.addUsers(formData)).then((resp) => {
		// 		// return of async actions
		// 		expect(store.getActions()).toEqual(expectedActions);
		// 	});
		// }, 3000);
	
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
			}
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
	
		// it('Edit Users with success', () => {
		// 	moxios.wait(() => {
		// 		const request = moxios.requests.mostRecent();
		// 		request.respondWith({
		// 			status: 200,
		// 			response: {
		// 				data: [],
		// 			},
		// 		});
		// 	});
	
		// 	const expectedActions = [
		// 		{ type: actionTypes.EDIT_USERS_PENDING },
		// 		{ type: actionTypes.EDIT_USERS_SUCCESS, payload: { data: [] } },
		// 	];
	
		// 	const store = mockStore({ data: [] });
		// 	const formData = {
		// 		employeeId: null,
		// 		firstName: 'Rahul',
		// 		lastName: 'Papnoi',
		// 		employeeCode: '12843',
		// 		emailId: 'rahulpapnoi08@gmail.com',
		// 		designation: 'Developer',
		// 		roleId: 3,
		// 		organizationId: 24,
		// 		reportingTo: 1234,
		// 	}
		// 	return store.dispatch(actions.editUsers(formData)).then((resp) => {
		// 		// return of async actions
		// 		expect(store.getActions()).toEqual(expectedActions);
		// 	});
		// }, 3000);
	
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
			}
			return store.dispatch(actions.editUsers(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});	
});
