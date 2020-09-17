import React from 'react';
import { mount } from 'enzyme';
import AddRole from '../../../../components/Admin/Roles/AddRole';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<AddRole {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
