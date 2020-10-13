import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/roles';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Role List Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('Get Roles List with success', () => {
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
			{ type: actionTypes.FETCH_ROLES_PENDING },
			{ type: actionTypes.FETCH_ROLES_SUCCESS, payload: { data: [] } },
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(actions.getRolesList('')).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('Get Roles List with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_ROLES_PENDING },
			{
				type: actionTypes.FETCH_ROLES_FAILED,
				error: new Error('Request failed with status code 400'),
			},
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ error: '' });
		return store.dispatch(actions.getRolesList('')).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});


	describe('Add Role Action', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		// it('Add Roles with success', () => {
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
		// 		{ type: actionTypes.ADD_ROLES_PENDING },
		// 		{ type: actionTypes.ADD_ROLES_SUCCESS, payload: { data: [] } },
		// 	];
	
		// 	const store = mockStore({ data: [] });
		// 	const formData = {
		// 		roleName: 'Test ROLE',
		// 		roleDescription: 'Test ROLE Desc',
		// 		status: true,
		// 		assignUsers: [],
		// 	}
		// 	return store.dispatch(actions.addRoles(formData)).then((resp) => {
		// 		// return of async actions
		// 		expect(store.getActions()).toEqual(expectedActions);
		// 	});
		// }, 3000);
	
		it('Add Roles with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.ADD_ROLES_PENDING },
				{
					type: actionTypes.ADD_ROLES_FAILED,
					error: 'failed',
				},
			];
	
			const store = mockStore({ error: '' });
			const formData = {
				roleName: null,
				roleDescription: null,
				status: null,
				assignUsers: [],
			}
			return store.dispatch(actions.addRoles(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});	


	describe('Edit Role Action', () => {
		beforeEach(function () {
			moxios.install();
		});
	
		afterEach(function () {
			moxios.uninstall();
		});
	
		// it('Edit Roles with success', () => {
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
		// 		{ type: actionTypes.EDIT_ROLES_PENDING },
		// 		{ type: actionTypes.EDIT_ROLES_SUCCESS, payload: { data: [] } },
		// 	];
	
		// 	const store = mockStore({ data: [] });
		// 	const formData = {
		// 		roleId: 1234,
		// 		roleName: 'Test ROLE',
		// 		roleDescription: 'Test ROLE Desc',
		// 		status: true,
		// 		assignUsers: [],
		// 	}
		// 	return store.dispatch(actions.editRoles(formData)).then((resp) => {
		// 		// return of async actions
		// 		expect(store.getActions()).toEqual(expectedActions);
		// 	});
		// }, 3000);
	
		it('Edit Roles with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});
	
			const expectedActions = [
				{ type: actionTypes.EDIT_ROLES_PENDING },
				{
					type: actionTypes.EDIT_ROLES_FAILED,
					error: 'failed',
				},
			];
	
			const store = mockStore({ error: '' });
			const formData = {
				roleId: null,
				roleName: null,
				roleDescription: null,
				status: null,
				assignUsers: [],
			}
			return store.dispatch(actions.editRoles(formData)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});	
});
