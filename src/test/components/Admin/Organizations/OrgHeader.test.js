import React from 'react';
import { mount } from 'enzyme';
import OrgHeader from '../../../../components/Admin/Organizations/OrgHeader';

describe('<OrgHeader />', () => {
	const props = {};

	const component = mount(<OrgHeader {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
