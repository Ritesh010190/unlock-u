import React from 'react';
import { mount } from 'enzyme';
import { cleanup } from '@testing-library/react';
import { ImportObjective } from '../../../components/MyGoal/ImportObjective';

describe('<ImportObjective />', () => {
	const props = {
		isAlign: false,
		listAlignOkrResult: {},
		getPreviousCycleDetails: jest.fn().mockImplementation(() => Promise.resolve({})),
	};
	afterEach(cleanup);
	const component = mount(<ImportObjective {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});
});
