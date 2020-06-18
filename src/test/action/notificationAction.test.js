import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as action from '../../action/notification';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Notification List Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('should fetch fetch Notification with success', () => {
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
			{ type: actionTypes.FETCH_NOTIFICATION_PENDING },
			{ type: actionTypes.FETCH_NOTIFICATION_SUCCESS, payload: { data: [] } },
		];

		const store = mockStore({ data: [] });
		return store.dispatch(action.fetchNotification('employeeId=12843&APPID=3')).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('should fetch fetch Notification with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.FETCH_NOTIFICATION_PENDING },
			{
				type: actionTypes.FETCH_NOTIFICATION_FAILED,
				error: new Error('Request failed with status code 400'),
			},
		];

		const store = mockStore({ error: '' });
		return store.dispatch(action.fetchNotification('employeeId=null&APPID=null')).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
    });
    


    describe('Read Notification Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});
		it('should read Notification with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: []
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.READ_NOTIFICATION_PENDING },
				{ type: actionTypes.READ_NOTIFICATION_SUCCESS, payload: { data: [] } },

			]

			const store = mockStore({ data: [] });
			return store.dispatch(action.readNotification('q=1&y=2020')).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);

		it('should fetch dashboardAction with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.READ_NOTIFICATION_PENDING },
				{
					type: actionTypes.READ_NOTIFICATION_FAILED,
					error: new Error('Request failed with status code 400'),
				}
			]

			const store = mockStore({ error: "" });
			return store.dispatch(action.readNotification('q=null&y=null')).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
    });
 
    

    describe('Delete Notification Action', () => {
		beforeEach(function () {
			moxios.install();
		});

		afterEach(function () {
			moxios.uninstall();
		});
		it('should deleteNotification with success', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 200,
					response: {
						data: []
					},
				});
			});

			const expectedActions = [
				{ type: actionTypes.DELETE_NOTIFICATION_PENDING },
				{ type: actionTypes.DELETE_NOTIFICATION_SUCCESS, payload: { data: [] } },

			]

			const store = mockStore({ data: [] });
			return store.dispatch(action.deleteNotification(1)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		}, 3000);

		it('should fetch delete Notification with failure', () => {
			moxios.wait(() => {
				const request = moxios.requests.mostRecent();
				request.respondWith({
					status: 400,
					response: 'Error',
				});
			});

			const expectedActions = [
				{ type: actionTypes.DELETE_NOTIFICATION_PENDING },
				{
					type: actionTypes.DELETE_NOTIFICATION_FAILED,
					error: new Error('Request failed with status code 400'),
				}
			]

			const store = mockStore({ error: "" });
			return store.dispatch(action.deleteNotification(null)).then(() => {
				expect(store.getActions()).toEqual(expectedActions);
			});
		});
	});
});
