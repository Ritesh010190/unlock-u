import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/forgotPassword';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Forgot Password Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('Forgot Password with success', () => {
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
			{ type: actionTypes.FORGOT_PASSWORD_PENDING },
			{ type: actionTypes.FORGOT_PASSWORD_SUCCESS, payload: { data: [] } },
		];

		const store = mockStore({ data: [] });
		const formData = {
			emailId: 'rahulpapnoi08@gmail.com',
		};
		return store.dispatch(actions.forgotPasswordAction(formData)).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('Forgot Password with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.FORGOT_PASSWORD_PENDING },
			{
				type: actionTypes.FORGOT_PASSWORD_FAILED,
				error: new Error('Request failed with status code 400'),
			},
		];

		const store = mockStore({ error: '' });
		const formData = {
			emailId: null,
		};
		return store.dispatch(actions.forgotPasswordAction(formData)).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});
	it('updateStatus with success', () => {
		const store = mockStore({ data: [] });
		const expectedActions = [{ type: actionTypes.UPDATE_STATUS }];
		store.dispatch(actions.updateStatus());
		expect(store.getActions()).toEqual(expectedActions);
	}, 3000);
});
