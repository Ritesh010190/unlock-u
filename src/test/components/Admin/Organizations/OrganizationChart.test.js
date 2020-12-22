import React from 'react';
import { mount } from 'enzyme';
import OrganizationChart from '../../../../components/Admin/Organizations/OrganizationChart';

describe('<OrganizationChart />', () => {
	const props = {
		dataSource: {},
		nodeData: {
			highlight: true,
			parentId: 0,
			organisationName: 'test',
			organisationHead: 'Test org',
			employeeCount: '100',
		},
		handleToggle: jest.fn(),
		handleDeleteOrganization: jest.fn(),
	};

	const component = mount(<OrganizationChart {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
