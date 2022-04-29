import React from 'react';
import { mount } from 'enzyme';
import { Typography } from '@material-ui/core';
import { SnackbarProvider } from 'notistack';
import { AddObjective } from '../../../components/MyGoal_old/AddObjective';

describe('<AddObjective />', () => {
	const props = { addKey: {}, addGoalsStatus: '', editGoalsStatus: '', objective: {}, open: true };

	const component = mount(
		<SnackbarProvider>
			<AddObjective {...props} />
		</SnackbarProvider>
	);

	it('renders', () => {
		expect(component.exists()).toBe(true);
	});

	it('shows right head text with type "addObjective"', () => {
		const text = 'createGoalLabel';
		const component = mount(
			<SnackbarProvider>
				<AddObjective {...Object.assign(props, { addKey: { type: 'addObjective' } })} />
			</SnackbarProvider>
		);
		const okrHead = component.find('.drawer-head');
		const headText = okrHead.find(Typography).last().text();
		expect(headText).toEqual(text);
	});

	it('shows right head text with type "addKey"', () => {
		const text = 'addKeyResult';
		const component = mount(
			<SnackbarProvider>
				<AddObjective {...Object.assign(props, { addKey: { type: 'addKey' } })} />
			</SnackbarProvider>
		);
		const okrHead = component.find('.drawer-head');
		const headText = okrHead.find(Typography).last().text();
		expect(headText).toEqual(text);
	});

	it('shows right head text with type "editKey"', () => {
		const text = 'editKeyResult';
		const component = mount(
			<SnackbarProvider>
				<AddObjective {...Object.assign(props, { addKey: { type: 'editKey' } })} />
			</SnackbarProvider>
		);
		const okrHead = component.find('.drawer-head');
		const headText = okrHead.find(Typography).last().text();
		expect(headText).toEqual(text);
	});

	it('shows right head text with type "assignOkr" or "assignKr"', () => {
		const text = 'assignContributor';
		const component = mount(
			<SnackbarProvider>
				<AddObjective {...Object.assign(props, { addKey: { type: 'assignOkr' } })} />
			</SnackbarProvider>
		);
		const okrHead = component.find('.drawer-head');
		const headText = okrHead.find(Typography).last().text();
		expect(headText).toEqual(text);
	});

	it('shows right head text with type "editOkr"', () => {
		const text = 'editObjective';
		const component = mount(
			<SnackbarProvider>
				<AddObjective {...Object.assign(props, { addKey: { type: 'editOkr' } })} />
			</SnackbarProvider>
		);
		const okrHead = component.find('.drawer-head');
		const headText = okrHead.find(Typography).last().text();
		expect(headText).toEqual(text);
	});

	it('renders arrow icon when add kr', () => {
		const component = mount(
			<SnackbarProvider>
				<AddObjective
					{...Object.assign(props, {
						addKey: { open: true, type: 'addKey' },
						objective: {
							myGoalsDetails: [],
							contributors: [],
						},
					})}
				/>
			</SnackbarProvider>
		);
		expect(component.find('.objective-attribute-btn').find('ArrowIcon').exists()).toBe(false);
	});

	it('renders arrow icon when edit kr', () => {
		const component = mount(
			<SnackbarProvider>
				<AddObjective
					{...Object.assign(props, {
						addKey: { open: true, type: 'editKey' },
						objective: {
							myGoalsDetails: [{ keyDescription: '', contributors: [] }],
							contributors: [],
						},
					})}
				/>
			</SnackbarProvider>
		);
		expect(component.find('.objective-attribute-btn').find('ArrowIcon').exists()).toBe(false);
	});

	it('renders arrow icon when assign kr', () => {
		const component = mount(
			<SnackbarProvider>
				<AddObjective
					{...Object.assign(props, {
						addKey: { open: true, type: 'assignKr' },
						objective: {
							myGoalsDetails: [{ keyDescription: '', contributors: [] }],
							contributors: [],
						},
					})}
				/>
			</SnackbarProvider>
		);
		expect(component.find('.objective-attribute-btn').find('ArrowIcon').exists()).toBe(false);
	});

	it('renders closing icon', () => {
		const iconWrapper = component.find('.drawer-close-btn');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(true);
	});

	it('renders objectives attribute icon', () => {
		const iconWrapper = component.find('.objective-attribute');
		const icon = iconWrapper.find('svg').exists();
		expect(icon).toBe(false);
	});

	it('renders saving button', () => {
		expect(component.find('.submitBtn').exists()).toBe(true);
	});

	it('renders canceling or exiting button', () => {
		expect(component.find('.button-blue-border').exists()).toBe(true);
	});
});
