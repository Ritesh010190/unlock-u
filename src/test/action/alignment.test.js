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

	xit('should get alignment list with success', () => {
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

	xit('should get alignment list with failure', () => {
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

	xit('getAlignmentObjectivesList with success', () => {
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
		return store.dispatch(actions.getAlignmentObjectivesList('', 'child'));
	}, 3000);

	xit('getAlignmentObjectivesList with success', () => {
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
		return store.dispatch(actions.getAlignmentObjectivesList('', 'parent'));
	}, 3000);

	xit('resetAlignment with success', () => {
		const store = mockStore({ data: [] });
		const expectedActions = [{ type: actionTypes.RESET_ALIGNMENT }];
		store.dispatch(actions.resetAlignment());
		expect(store.getActions()).toEqual(expectedActions);
	}, 3000);
	xit('updateAlignmentStatus with success', () => {
		const store = mockStore({ data: [] });
		const expectedActions = [{ type: actionTypes.UPDATE_ALIGNMENT }];
		store.dispatch(actions.updateAlignmentStatus());
		expect(store.getActions()).toEqual(expectedActions);
	}, 3000);
});
