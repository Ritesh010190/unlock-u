import React from 'react';
import { mount } from 'enzyme';
import AssignRole from '../../../../components/Admin/Roles/AssignRole';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<AssignRole {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
