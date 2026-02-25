import React from 'react';
import { createBrowserHistory } from 'history';
import { mount } from 'enzyme';
import App from '../../src/App';
import { Router } from 'react-router-dom';
const customHistory = createBrowserHistory(); //This maintains custom history

describe('', () => {
	const props = {
		location: {
			pathname: '/unlock-me',
			search: '',
		},
	};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('<App />', () => {
		it('should render App component', () => {
			const wrapper = mount(
				<Router history={customHistory}>
					<App {...props} />
				</Router>
			);
			expect(wrapper.exists()).toBe(true);
		});
	});
});
