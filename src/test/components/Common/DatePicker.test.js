import React from 'react';
import { mount } from 'enzyme';
import DatePicker from '../../../components/Common/DatePicker';

describe('<DatePicker />', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<DatePicker {...props} />);
		expect(app.exists()).toBe(true);
	});
});
