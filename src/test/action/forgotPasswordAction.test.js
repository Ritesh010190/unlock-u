import configureMockStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import moxios from 'moxios';
import * as actionTypes from '../../action/actionTypes';
import * as action from '../../action/notification';

const middlewares = [thunk];
const mockStore = configureMockStore(middlewares);

describe('Forgot Password Action', () => {
	beforeEach(function () {
		moxios.install();
	});

	afterEach(function () {
		moxios.uninstall();
	});
});
