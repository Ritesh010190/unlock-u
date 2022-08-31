import React from 'react';
import { mount } from 'enzyme';
import { SystemAlert } from '../../../components/Common/SystemAlert';

describe('<SystemAlert />', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<SystemAlert {...props} />);
		expect(app.exists()).toBe(true);
	});
});
