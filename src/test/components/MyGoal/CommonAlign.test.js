import React from 'react';
import { mount } from 'enzyme';
import { cleanup } from '@testing-library/react';
import CommonAlign from '../../../components/MyGoal/CommonAlign';

// Error with get localStorage item
describe('<CommonAlign />', () => {
	const props = {
		isAlign: false,
		listAlignOkrResult: {},
		getPreviousCycleDetails: jest.fn().mockImplementation(() => Promise.resolve({})),
	};
	afterEach(cleanup);
	const component = mount(<CommonAlign {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
