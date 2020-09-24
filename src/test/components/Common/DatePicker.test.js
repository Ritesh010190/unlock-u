import React from 'react';
import { mount, shallow } from 'enzyme';
import DatePicker from '../../../components/Common/DatePicker';

describe('<DatePicker />', () => {
	const props = {};

	it('render Global Search', () => {
		const component = mount(<DatePicker {...props} />);
		expect(component.exists()).toBe(true);
	});

	it('calls function on keyboard date picker click', () => {
		const mockCallBack = jest.fn();
		const event = {
			preventDefault() {},
			target: { value: 'test-value' },
		};
		const component = shallow(<DatePicker {...{ handleDateChange: mockCallBack }} />);
		component.find('PickerWithState').simulate('change', event);
		expect(mockCallBack).toHaveBeenCalled();
	});

	it('provides value at keyboard date picker', () => {
		const value = 'test-value';
		const component = shallow(<DatePicker {...{ value }} />);
		expect(component.find('PickerWithState').prop('value')).toEqual(value);
	});

	it('provides minimum date at keyboard date picker', () => {
		const minDate = '29.02.1994';
		const component = shallow(<DatePicker {...{ minDate }} />);
		expect(component.find('PickerWithState').prop('minDate')).toEqual(minDate);
	});

	it('provides maximum date at keyboard date picker', () => {
		const maxDate = '22.09.2020';
		const component = shallow(<DatePicker {...{ maxDate }} />);
		expect(component.find('PickerWithState').prop('maxDate')).toEqual(maxDate);
	});
});
