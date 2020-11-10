import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as actions from '../../action/resetPassword';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Forgot Password Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});

	it('Reset Password with success', () => {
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
			{ type: actionTypes.RESET_PASSWORD_PENDING },
			{ type: actionTypes.RESET_PASSWORD_SUCCESS, payload: { data: [] } },
		];

		const store = mockStore({ data: [] });
		const formData = {
			newPassword: 'Abcd@1234',
		};
		return store.dispatch(actions.resetPasswordAction(formData)).then((resp) => {
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('Reset Password with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.RESET_PASSWORD_PENDING },
			{
				type: actionTypes.RESET_PASSWORD_FAILED,
				error: new Error('Request failed with status code 400'),
			},
		];

		const store = mockStore({ error: '' });
		const formData = {
			newPassword: '',
		};
		return store.dispatch(actions.resetPasswordAction(formData)).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});
});
