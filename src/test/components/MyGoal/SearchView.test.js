import React from 'react';
import { mount } from 'enzyme';
import SearchView from '../../../components/MyGoal/SearchView';

describe('<SearchView />', () => {
	const props = { listOkrStatusResult: {} };

	const component = mount(<SearchView {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
