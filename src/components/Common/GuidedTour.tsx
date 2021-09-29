import React, { Fragment, useEffect, useState } from 'react';
import ReactJoyride, { CallBackProps, STATUS, ACTIONS, EVENTS, Step, StoreHelpers } from 'react-joyride';
import {
	Box,
	Slide,
	Dialog,
	DialogContent,
	DialogContentText,
	Typography,
	Select,
	MenuItem,
	FormControl,
	InputLabel,
	OutlinedInput,
} from '@material-ui/core';
 
export const GuidedTour: React.FC<any> = (props:any) => {

    const [openTour, setOpenTour] = useState<boolean>(true);
	const [currentIndex, setCurrentIndex] = useState<number>(1);
    const [navChangeSelect, setNavChangeSelect] = useState(false);

    const guidedTourMenu = {
		entity: [
			{
				guidedId: 1,
				guidedTourName: 'All and Team OKRs',
			},
			{
				guidedId: 2,
				guidedTourName: 'My Progress',
			},
			{
				guidedId: 3,
				guidedTourName: 'Objective(s) and Key Result(s)',
			},
			{
				guidedId: 4,
				guidedTourName: 'Explore Navigation',
			},
			{
				guidedId: 5,
				guidedTourName: 'OKRs Cycle',
			},
			{
				guidedId: 6,
				guidedTourName: 'Create New or Contribute',
			},
		],
		entityList: null,
		messageList: {},
		messageType: 'Success',
		isSuccess: true,
		status: 200,
	};

    const getDropDown = (index: number) => {
		return (
			<Select
				onChange={handleGuidedMenu}
				input={<OutlinedInput />}
				value={index}
				className='guidedMenu'
				displayEmpty
				style={{ width: 250 }}
				MenuProps={{
					disableScrollLock: true,
					anchorOrigin: {
						vertical: 'bottom',
						horizontal: 'left',
					},
					transformOrigin: {
						vertical: 'top',
						horizontal: 'left',
					},
				}}
				inputProps={{ 'aria-label': 'Without label' }}
			>
				<MenuItem disabled value=''>
					<em>Tell me about...</em>
				</MenuItem>
				{guidedTourMenu.entity.map((item:any, index:number) => (
					<MenuItem data-set={index} key={index} value={item.guidedId}>
						{item.guidedTourName}
					</MenuItem>
				))}
			</Select>
		);
	};

    const handleGuidedMenu = (e: any, selected: any) => {
		const { value } = e.target;
		setCurrentIndex(value);
		setNavChangeSelect(true);
	};

    const steps: Array<any> = [
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(0)}
				</div>
			),
			locale: { skip: <strong aria-label='skip'>SKIP</strong> },

			placement: 'center',
			target: 'body',
			disableScrolling: false,
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(1)}
				</div>
			),
			floaterProps: {
				// disableAnimation: true,
			},
			spotlightPadding: 15,
			target: '.tenure-stepper-text',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(2)}
				</div>
			),
			placement: 'left',
			styles: {
				options: {
					width: 300,
				},
			},
			target: '.add-btn',
			title: 'Our projects',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(3)}
				</div>
			),
			placement: 'top',
			target: '.main-nav',
			title: 'Our Mission',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(4)}
				</div>
			),
			placement: 'left',
			target: '.primary-search-field',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(5)}
				</div>
			),
			placement: 'left',
			target: '.progress-main-card',
		},
		{
			content: (
				<div className='guidedTour'>
					<h2>Welcome to Guided Tour</h2>
					<Typography>This tour will help you to explore the features & navigation system.</Typography>
					{getDropDown(6)}
				</div>
			),
			placement: 'left',
			target: '.notification-btn-alert',
		},
	];

    const handleJoyrideCallback = (data: any) => {
		const { status, type, index, action, currentIndex } = data;
		let currentItem = navChangeSelect ? currentIndex : index;
		setNavChangeSelect(false);
		if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status) && openTour) {
			// Need to set our running state to false, so we can restart if we click start again.
			setOpenTour(false);
			props.showGuidedTour(true);
		} else if (type === EVENTS.STEP_AFTER && currentItem === 0) {
			setOpenTour(true);
			setCurrentIndex(currentItem + (action === ACTIONS.PREV ? -1 : 1));
		} else if (type === EVENTS.STEP_AFTER || type === EVENTS.TARGET_NOT_FOUND) {
			// Update state to advance the tour
			setCurrentIndex(currentItem + (action === ACTIONS.PREV ? -1 : 1));
		} else if (type === EVENTS.TOOLTIP_CLOSE) {
			setCurrentIndex(currentItem + 1);
		}
	};

    const getHelpers = (helpers: StoreHelpers) => {
		helpers = helpers;
	};

	const HiddenBeacon = () => {
		return <div style={{ display: 'none' }}></div>;
	};

    return (
        <Fragment>
            <ReactJoyride
                hideBackButton={true}
                callback={handleJoyrideCallback}
                continuous={true}
                debug={true}
                disableScrolling={true}
                getHelpers={getHelpers}
                run={openTour}
                disableOverlayClose={true}
                beaconComponent={HiddenBeacon}
                stepIndex={currentIndex}
                showSkipButton={false}
                steps={steps}
                locale={{ last: 'Last' }}
                styles={{
                    options: {
                        zIndex: 2000000,
                    },
                }}
            />
        </Fragment>
    );
}
 
export default GuidedTour;