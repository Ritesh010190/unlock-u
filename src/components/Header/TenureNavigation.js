import React, { useState, useEffect } from 'react';
import {
	MobileStepper,
	Typography,
	Button,
	Drawer,
	ExpansionPanel,
	ExpansionPanelSummary,
	ExpansionPanelDetails,
	List,
	ListItem,
	ListItemText,
} from '@material-ui/core';
import { LeftArrowIcon, RightArrowIcon } from '../../config/svg/TenureSvg';
import { getTenure } from '../../config/utils';
import { MY_GOAL } from '../../config/app-url';
import { useHistory } from 'react-router-dom';


import { useHistory } from 'react-router-dom';
import { MY_GOAL } from '../../config/app-url';

const tenures = getTenure();

const TenureStepper = (props) => {
	const { stepper, handleTenureList } = props || [];
	const [activeStep, setActiveStep] = useState(stepper.findIndex((item) => item.active));
	const maxSteps = stepper ? stepper.length : 0;
	const theme = '';
	const handleNext = () => {
		setActiveStep((prevActiveStep) => prevActiveStep + 1);
		props.updateStepper(stepper[activeStep + 1].id);
	};

	const handleBack = () => {
		setActiveStep((prevActiveStep) => prevActiveStep - 1);
		props.updateStepper(stepper[activeStep - 1].id);
	};

	useEffect(() => {
		setActiveStep(stepper.findIndex((item) => item.active));
	}, [stepper]);
	return (
		<div className='tenure-stepper'>
			<Button variant='contained' className='tenure-stepper-text' onClick={handleTenureList}>
				{stepper[activeStep].label}
			</Button>
			<MobileStepper
				steps={maxSteps}
				position='static'
				variant=''
				activeStep={activeStep}
				nextButton={
					<Button className='tenure-next' size='small' onClick={handleNext} disabled={activeStep === maxSteps - 1}>
						{theme.direction === 'rtl' ? <LeftArrowIcon /> : <RightArrowIcon />}
					</Button>
				}
				backButton={
					<Button className='tenure-previous' size='small' onClick={handleBack} disabled={activeStep === 0}>
						{theme.direction === 'rtl' ? <RightArrowIcon /> : <LeftArrowIcon />}
					</Button>
				}
			/>
		</div>
	);
};

export default function TenureNavigation(props) {
	const history = useHistory();
	const [openTenureList, setOpenTenureList] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [stepper, setStepper] = useState(tenures.yearQuarterList);
	const history = useHistory();
	// const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	// const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const handleTenureList = () => {
		setOpenTenureList(true);
	};
	const handleChange = (panel) => (event, isExpanded) => {
		setExpanded(isExpanded ? panel : false);
	};
	const handleDrawerClose = () => {
		setOpenTenureList(false);
	};

	const redirectTo = (id, quarterData) => {
		console.log(quarterData);
		handleDrawerClose();
		setExpanded(false);
		updateStepper(id, quarterData);
	};

	const updateStepper = (id, quarterData) => {
		const updatedStepper = stepper.map((data) => {
			if (parseInt(data.id) === parseInt(id)) {
				data.active = true;
			} else {
				data.active = false;
			}
			return data;
		});
		setStepper(updatedStepper);
		history.push(MY_GOAL);
		props.updateRoute(MY_GOAL);
	};

	const { groupByYear } = tenures;
	return (
		<div className='tenure-navigation'>
			<TenureStepper handleTenureList={handleTenureList} stepper={stepper} updateStepper={updateStepper} />
			<Drawer
				className='tenure-drawer'
				anchor='top'
				open={openTenureList}
				onEscapeKeyDown={handleDrawerClose}
				onBackdropClick={handleDrawerClose}
			>
				<TenureStepper handleTenureList={handleTenureList} stepper={stepper} updateStepper={updateStepper} />
				<div className='tenure-list'>
					{groupByYear &&
						groupByYear.map((keys, idx) => {
							return (
								<ExpansionPanel key={`navigation-${idx}`} expanded={expanded === keys} onChange={handleChange(keys)}>
									<ExpansionPanelSummary
										expandIcon={<RightArrowIcon />}
										aria-controls='panel1a-content'
										id='panel1a-header'
									>
										<Typography>Year {Object.keys(keys)[0]}</Typography>
									</ExpansionPanelSummary>
									<ExpansionPanelDetails>
										<List component='nav' aria-label='tenure list'>
											{Object.values(keys).map((quarter, idx) =>
												quarter.map((data) => (
													<ListItem button>
														<ListItemText primary={data.label} onClick={() => redirectTo(data.id, data)} />
													</ListItem>
												))
											)}
										</List>
									</ExpansionPanelDetails>
								</ExpansionPanel>
							);
						})}
				</div>
			</Drawer>
		</div>
	);
}
