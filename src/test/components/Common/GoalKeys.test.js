import React from 'react';
import { mount } from 'enzyme';
import GoalKeys from '../../../components/Common/GoalKeys';

describe('<GoalKeys />', () => {
	const props = { item: { keyDescription: [] } };

	it('render Global Search', () => {
		const app = mount(<GoalKeys {...props} />);
		expect(app.exists()).toBe(true);
	});
});
