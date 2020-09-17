import React from 'react';
import { mount } from 'enzyme';
import AssignUser from '../../../../components/Admin/Roles/AssignUser';

describe('<AssignUser />', () => {
	const props = { open: false };
 
	const component = mount(<AssignUser {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
