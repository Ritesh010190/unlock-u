import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as action from '../../action/myGoal';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Get OKR List', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('should fetch getObjectiveList with success', () => {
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
			{ type: actionTypes.FETCH_OKR_PENDING },
			{ type: actionTypes.FETCH_OKR_SUCCESS, payload: { data: [] } },
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(action.getObjectiveList(`empId=398&cycle=33&year=2020`)).then((resp) => {
			// return of async actions
			console.log('store.getActions()', store.getActions())
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('should fetch getObjectiveList with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_OKR_PENDING },
			{
				type: actionTypes.FETCH_OKR_FAILED,
				error: new Error('Request failed with status code 400'),
			},
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ error: '' });
		return store.dispatch(action.getObjectiveList(`empId=398&cycle=33&year=null`)).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});
});
