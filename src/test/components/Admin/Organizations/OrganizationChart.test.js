import React from 'react';
import { mount } from 'enzyme';
import OrganizationChart from '../../../../components/Admin/Organizations/OrganizationChart';

describe('<OrganizationChart />', () => {
	const props = {
		dataSource: {},
	};

	const component = mount(<OrganizationChart {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
