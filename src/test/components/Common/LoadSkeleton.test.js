import React from 'react';
import { mount } from 'enzyme';
import LoadSkeleton from '../../../components/Common/LoadSkeleton';

describe('<LoadSkeleton />', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<LoadSkeleton {...props} />);
		expect(app.exists()).toBe(true);
	});
});
