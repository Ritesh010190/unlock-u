import React from 'react';
import { mount } from 'enzyme';
import Dashboard from '../../../components/Dashboard';

describe('Dashboard index file', () => {
	const props = { listOkrStatusResult: {} };
	const component = mount(<Dashboard {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
