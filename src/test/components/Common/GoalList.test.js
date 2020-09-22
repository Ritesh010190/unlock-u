import React from 'react';
import { mount } from 'enzyme';
import GoalList from '../../../components/Common/GoalList';

describe('<GoalList />', () => {
	const props = { okr: { objectiveName: '', myGoalsDetails: [] } };

	it('render Global Search', () => {
		const app = mount(<GoalList {...props} />);
		expect(app.exists()).toBe(true);
	});
});
