import React from 'react';
import { mount } from 'enzyme';
import GlobalSearch from '../../../components/Common/GlobalSearch';

describe('Global Search', () => {
	const props = {};

	it('render Global Search', () => {
		const app = mount(<GlobalSearch {...props} />);
		expect(app.exists()).toBe(true);
	});
});
