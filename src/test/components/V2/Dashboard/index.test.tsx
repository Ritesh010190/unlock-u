import React from 'react';
import { shallow } from 'enzyme';
import { Dashboard } from '../../../../components/V2/Dashboard';

describe('Dashboard index file', () => {
	const props = {
		listOkrStatusResult: {},
		updateCheckedOption: jest.fn(),
		clearDashboardFilter: false,
		setClearDashboardFilter: jest.fn(),
		listOkrResult: [],
		filterMyGoalsHandler: jest.fn(),
		resetOkr: jest.fn(),
		updateRoute: jest.fn(),
		onSliceClick: jest.fn(),
		filterCleared: false,
		isParentClicked: false,
	};

	it('renders', () => {
		const component = shallow(<Dashboard {...props} />);
		expect(component.exists()).toBe(true);
	});
});
