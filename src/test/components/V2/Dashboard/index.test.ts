import React from 'react';
import { mount } from 'enzyme';
import {Dashboard} from '../../../../components/V2/Dashboard';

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

	// const component = mount(<Dashboard {...props} />);

	it('renders', () => {
		// expect(component.exists()).toBe(true);
	});
}