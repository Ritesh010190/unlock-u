import React from 'react';
import { mount } from 'enzyme';
import ContributorsList from '../../../components/MyGoal/ContributorsList';

describe('<ContributorsList />', () => {
	const props = { okr: {}, contributors: [] };

	const component = mount(<ContributorsList {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
