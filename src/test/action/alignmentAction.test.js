import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/alignment';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Alignment List Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('should get alignment list with success', () => {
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
			{ type: actionTypes.FETCH_ALIGN_PENDING },
			{ type: actionTypes.FETCH_ALIGN_SUCCESS, payload: { data: [] } },
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(actions.getAlignmentList(`empId=398&cycle=33&orgId=24&year=2020`)).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('should get alignment list with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_ALIGN_PENDING },
			{
				type: actionTypes.FETCH_ALIGN_FAILED,
				error: new Error('Request failed with status code 400'),
			},
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ error: '' });
		return store.dispatch(actions.getAlignmentList('empId=null&cycle=null&orgId=null&year=null')).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});

	// describe('Get Alignment Objectives List Action', () => {
	// 	beforeEach(function () {
	// 		moxios.install();
	// 	});

	// 	afterEach(function () {
	// 		moxios.uninstall();
	// 	});

	// 	it('should get Organization Objective for parent', () => {
	// 		moxios.wait(() => {
	// 			const request = moxios.requests.mostRecent();
	// 			request.respondWith({
	// 				status: 200,
	// 				response: {
	// 					data: [],
	// 				},
	// 			});
	// 		});
	// 		expect(actions.getAlignmentObjectivesList({}, 'parent')).toEqual({});
	// 	});
		
	// 	it('should get Organization Objective for child', () => {
	// 		moxios.wait(() => {
	// 			const request = moxios.requests.mostRecent();
	// 			request.respondWith({
	// 				status: 200,
	// 				response: {
	// 					data: [],
	// 				},
	// 			});
	// 		});
	// 		expect(actions.getAlignmentObjectivesList({}, 'child')).toEqual({});
	// 	});
	// })
});
