import React, { Fragment, useEffect, useState } from 'react';
import ReactJoyride, { CallBackProps, STATUS, ACTIONS, EVENTS, Step, StoreHelpers } from 'react-joyride';
import { Box, Typography, Select, MenuItem, OutlinedInput } from '@material-ui/core';
import { SelectArrow } from '../../config/svg/ArrowSvg';

export const GuidedTour: React.FC<any> = (props: any) => {
	const { guidedTourData, guidedTourVisible } = props;
	const [openTour, setOpenTour] = useState<boolean>(true);
	const [currentIndex, setCurrentIndex] = useState<number>(0);
	const [navChangeSelect, setNavChangeSelect] = useState(false);
	// const [guidedTourMenu, setGuidedTourMenu] = useState(false);

	useEffect(() => {
		if (guidedTourVisible) {
			props.getGuidedTourData();
		}
	}, [guidedTourVisible]);

	// useEffect(() => {
	// 	if(guidedTourData && guidedTourData?.entity && guidedTourData?.entity?.length){
	// 		setGuidedTourMenu(guidedTourData.entity);
	// 	}
	// 	setGuidedTourMenu
	// }, [guidedTourData])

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
				className='guided-menu'
				displayEmpty
				style={{ width: 250 }}
				IconComponent={() => <SelectArrow />}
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
					classes: { paper: 'guided-tour-popper' },
				}}
				inputProps={{ 'aria-label': 'Without label' }}
				label={'Tell me about...'}
			>
				<MenuItem disabled value='0'>
					<em>Tell me about...</em>
				</MenuItem>
				{guidedTourMenu.entity.map((item: any, index: number) => (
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
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>Welcome to Guided Tour</Typography>
						<Typography>This tour will help you to explore the features & navigation system.</Typography>
					</Box>
					{getDropDown(0)}
				</Box>
			),
			//locale: { skip: <Typography aria-label='skip'>SKIP</Typography> },

			placement: 'center',
			target: 'body',
			disableScrolling: false,
		},
		{
			content: (
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>All and Team OKRs</Typography>
						<Typography>
							All OKRs are OKRs you have in hand for this cycle and required to make progress on. Team OKRs are your
							team's initiatives.
						</Typography>
					</Box>
					{getDropDown(1)}
				</Box>
			),
			placement: 'bottom-start',
			target: '.obj-title-wrap',
		},
		{
			content: (
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>My Progress</Typography>
						<Typography>
							This is your overall progress. The RAGS suggests areas you are doing well in and areas to focus on.
						</Typography>
					</Box>
					{getDropDown(2)}
				</Box>
			),
			target: '.progress-cards-dashboard',
			placement: 'bottom-start',
		},
		{
			content: (
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>Objective(s) and Key Result(s)</Typography>
						<Typography>
							These are OKRs created by you, or OKRs (Team, Individual) you are contributong to and required to make
							progress on.
						</Typography>
					</Box>
					{getDropDown(3)}
				</Box>
			),
			target: '.my-obj-listing-content:first-child',
			placement: 'top-start',
		},
		{
			content: (
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>Explore Navigation</Typography>
						<Typography>Here you can explore, About us, Tour & many more..</Typography>
					</Box>
					{getDropDown(4)}
				</Box>
			),
			target: '.drawer-open',
			placement: 'bottom-start',
			styles: {
				options: {
					borderRadius: '50px',
				},
			},
		},
		{
			content: (
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>OKRs Cycle</Typography>
						<Typography>Change date from here to view previous, current cycles.</Typography>
					</Box>
					{getDropDown(5)}
				</Box>
			),
			target: '.tenure-stepper .MuiMobileStepper-root',
			placement: 'bottom-end',
		},
		{
			content: (
				<Box className='guided-tour'>
					<Box className='guided-step-text'>
						<Typography variant='h4'>Create New or Contribute</Typography>
						<Typography>
							Create new OKRs for yourself and teams or start with contributing to your colleagues and team's existing
							OKRs.
						</Typography>
					</Box>
					{getDropDown(6)}
				</Box>
			),
			target: '.add-btn',
			placement: 'bottom-end',
		},
	];

	const handleJoyrideCallback = (data: any) => {
		const { status, type, index, action, currentIndex } = data;
		let currentItem = navChangeSelect ? currentIndex : index;
		if (action === 'close') {
			props.showGuidedTour(false);
		}
		setNavChangeSelect(false);
		if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status) && openTour) {
			// Need to set our running state to false, so we can restart if we click start again.
			// setOpenTour(false);
			props.showGuidedTour(false);
		} else if (type === EVENTS.STEP_AFTER && currentItem === 0) {
			// setOpenTour(true);
			props.showGuidedTour(false);
			setCurrentIndex(currentItem + (action === ACTIONS.PREV ? -1 : 1));
		} else if (type === EVENTS.STEP_AFTER || type === EVENTS.TARGET_NOT_FOUND) {
			// Update state to advance the tour
			setCurrentIndex(currentItem + (action === ACTIONS.PREV ? -1 : 1));
		} else if (type === EVENTS.TOOLTIP_CLOSE) {
			setCurrentIndex(currentItem + 1);
		}
	};

	const getHelpers = (helpers: StoreHelpers) => {
		// eslint-disable-next-line no-self-assign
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
				disableScrolling={true}
				getHelpers={getHelpers}
				run={guidedTourVisible}
				disableOverlayClose={true}
				beaconComponent={HiddenBeacon}
				stepIndex={currentIndex}
				showSkipButton={false}
				steps={steps}
				locale={{ last: 'Got it!' }}
				spotlightPadding={10}
				styles={{
					options: {
						zIndex: 2000000,
						backgroundColor: '#292929',
						beaconSize: 30,
						overlayColor: 'rgba(41, 41, 41, 0.5)',
						primaryColor: '#39A3FA',
						spotlightShadow: '0 0 15px rgba(0, 0, 0, 0.5)',
						textColor: '#fff',
						width: 338,
					},
				}}
			/>
		</Fragment>
	);
};

export default GuidedTour;
