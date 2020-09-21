import React from 'react';
import { mount } from 'enzyme';
import Loader from '../../../components/Common/Loader';

describe('<Loader />', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<Loader {...props} />);
		expect(app.exists()).toBe(true);
	});
});
