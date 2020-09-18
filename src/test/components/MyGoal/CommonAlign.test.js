import React from 'react';
import { mount } from 'enzyme';
import CommonAlign from '../../../components/MyGoal/CommonAlign';

// Error with get localStorage item

describe('<CommonAlign />', () => {
	const props = { isAlign: false, listAlignOkrResult: {} };

	const component = mount(<CommonAlign {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
