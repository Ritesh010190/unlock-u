import React from 'react';
import { mount } from 'enzyme';
import NoDataFound from '../../../components/Common/NoDataFound';

describe('<NoDataFound />', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<NoDataFound {...props} />);
		expect(app.exists()).toBe(true);
	});
});
