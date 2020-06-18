import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import * as actionTypes from "../../action/actionTypes";
import { sigInAction, logoutAction } from '../../action/signin';
import moxios from 'moxios';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Signin Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});
	it('should fetch sigInAction with success', () => {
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
			{ type: actionTypes.SIGIN_PENDING },
			{ type: actionTypes.SIGIN_SUCCESS, payload: { data: [] } }
		]

		const store = mockStore({ data: [] });
		const data = {
            "userName": 'rahul.papnoi@compunneldigital.com',
            "password": 'abc@123'
        }
		return store.dispatch(sigInAction(data)).then((resp) => {
			
			// return of async actions
			expect(store.getActions()).toEqual(expectedActions);
		});
	}, 3000);

	it('should fetch sigInAction with failure', () => {
		moxios.wait(() => {
			const request = moxios.requests.mostRecent();
			request.respondWith({
				status: 400,
				response: 'Error',
			});
		});

		const expectedActions = [
			{ type: actionTypes.SIGIN_PENDING },
			{
				type: actionTypes.SIGIN_FAILED,
				error: new Error('Request failed with status code 400'),
			}
		]

		const store = mockStore({ error: "" });
		const data = {
            "userName": '',
            "password": ''
        }
		return store.dispatch(sigInAction(data)).then(() => {
			expect(store.getActions()).toEqual(expectedActions);
		});
	});
});