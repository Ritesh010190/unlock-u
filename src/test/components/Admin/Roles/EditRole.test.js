import React from 'react';
import { mount } from 'enzyme';
import EditRole from '../../../../components/Admin/Roles/EditRole';

describe('<OrganizationMenu />', () => {
	const props = { open: false };

	const component = mount(<EditRole {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
