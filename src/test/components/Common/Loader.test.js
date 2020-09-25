import React from 'react';
import { mount } from 'enzyme';
import Loader from '../../../components/Common/Loader';

describe('<Loader />', () => {
	it('render Global Search', () => {
		const component = mount(<Loader />);
		expect(component.exists()).toBe(true);
	});

	it('call clear interval after onmounting component', () => {
		jest.useFakeTimers();
		const component = mount(<Loader {...{ data: [{}] }} />);
		component.unmount();
		expect(clearInterval).toHaveBeenCalledTimes(1);
		expect(clearInterval).toHaveBeenLastCalledWith(expect.any(Number));
	});
});
