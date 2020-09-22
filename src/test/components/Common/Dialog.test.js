import React from 'react';
import { mount } from 'enzyme';
import Dialog from '../../../components/Common/Dialog';

describe('<Dialog />', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<Dialog {...props} />);
		expect(app.exists()).toBe(true);
	});
});
