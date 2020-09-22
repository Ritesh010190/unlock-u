import React from 'react';
import { mount } from 'enzyme';
import { Avatar } from '@material-ui/core';
import Contributors from '../../../components/MyGoal/Contributors';

jest.mock('../../../config/utils.js');

describe('<Contributors />', () => {
	const props = {};

	beforeEach(() => {
		jest.clearAllMocks();
	});

	const component = mount(<Contributors {...props} />);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('renders contributors owner avatar', () => {
		const component = mount(<Contributors {...Object.assign(props, { type: 'list', okr: { imagePath: './' } })} />);
		const contributorsAvatarGroup = component.find('.contributors-avatar-group');
		expect(contributorsAvatarGroup.find('.contributor-owner').exists()).toBe(true);
	});

	it('renders contributors avatar with image path', () => {
		const imagePath = './';
		const component = mount(<Contributors {...Object.assign(props, { contributors: [{ imagePath }] })} />);
		const contributorsAvatarGroup = component.find('.contributor-list');
		expect(contributorsAvatarGroup.find(Avatar).prop('src')).toEqual(imagePath);
	});

	it('has correct contributors avatar class name with less than 3 contributors', () => {
		const imagePath = './';
		const className = 'removeBlue';
		const component = mount(<Contributors {...Object.assign(props, { contributors: [{ imagePath }] })} />);
		const contributorsAvatarGroup = component.find('.contributor-list');
		const contributorsClassName = contributorsAvatarGroup.find(Avatar).first().prop('className');
		const containsClassName = contributorsClassName.includes(className);
		expect(containsClassName).toBe(true);
	});

	it('has correct contributors avatar class name with more than 3 contributors', () => {
		const imagePath = './';
		const className = 'removeBlue';
		const component = mount(
			<Contributors
				{...Object.assign(props, { contributors: [{ imagePath }, { imagePath }, { imagePath }, { imagePath }] })}
			/>
		);
		const contributorsAvatarGroup = component.find('.contributor-list');
		const contributorsClassName = contributorsAvatarGroup.find(Avatar).first().prop('className');
		const containsClassName = contributorsClassName.includes(className);
		expect(containsClassName).toBe(false);
	});

	it('has correct contributors avatar class name with more than 3 contributors and without image path', () => {
		const className = 'removeBlue';
		const component = mount(<Contributors {...Object.assign(props, { contributors: [{}, {}, {}, {}] })} />);
		const contributorsAvatarGroup = component.find('.contributor-list');
		const contributorsClassName = contributorsAvatarGroup.find(Avatar).first().prop('className');
		const containsClassName = contributorsClassName.includes(className);
		expect(containsClassName).toBe(false);
	});
});
