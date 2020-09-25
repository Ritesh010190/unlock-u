import React from 'react';
import { mount } from 'enzyme';
import OrganizationMenu from '../../../../components/Admin/Organizations/OrganizationMenu';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<OrganizationMenu {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
