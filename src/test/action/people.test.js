import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/people';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

xdescribe('People View List Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('get People View List with success', () => {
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
			{ type: actionTypes.FETCH_PEOPLE_PENDING },
			{ type: actionTypes.FETCH_PEOPLE_SUCCESS, payload: { data: [] } },
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(actions.getPeopleViewList('empId=398&cycle=23')).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('Get People View List with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SHOW_LOADER, payload: true },
			{ type: actionTypes.FETCH_PEOPLE_PENDING },
			{
				type: actionTypes.FETCH_PEOPLE_FAILED,
				error: new Error('Request failed with status code 400'),
			},
			{ type: actionTypes.SHOW_LOADER, payload: false },
		];

		const store = mockStore({ error: '' });
		return store.dispatch(actions.getPeopleViewList('empId=null&cycle=null')).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});
});
