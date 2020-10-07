/* eslint-disable react-hooks/exhaustive-deps */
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
import { LeftArrowIcon, RightArrowIcon } from '../../config/svg/GlobalSvg';
import { MY_GOAL, HOME } from '../../config/app-url';
import { useHistory } from 'react-router-dom';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { Fragment } from 'react';
import AlertDialog from '../Common/Dialog';

const TenureStepper = (props) => {
	
	const { stepper, handleTenureList } = props || [];
	const [activeStep, setActiveStep] = useState(stepper.findIndex((item) => item.active));
	const maxSteps = stepper ? stepper.length : 0;
	const theme = '';
	const handleNext = () => {
		setActiveStep((prevActiveStep) => prevActiveStep + 1);
		props.updateStepper(stepper[activeStep + 1]?.id, stepper[activeStep + 1], stepper[activeStep + 1]?.year);
	};


	const handleBack = () => {
		setActiveStep((prevActiveStep) => prevActiveStep - 1);
		props.updateStepper(stepper[activeStep - 1]?.id, stepper[activeStep - 1], stepper[activeStep - 1]?.year);
	};

	useEffect(() => {
		setActiveStep(stepper.findIndex((item) => item.active));
	}, [stepper]);
	return (
		<div className='tenure-stepper'>
			<Button variant='contained' className='tenure-stepper-text' onClick={handleTenureList}>
				{stepper[activeStep] ? stepper[activeStep].label : ''}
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
	const { getCycleDetails, getOrganizationObjective } = props;

	const history = useHistory();
	const [organizationCycle, setOrganizationCycle] = useState([]);
	const [openTenureList, setOpenTenureList] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [stepper, setStepper] = useState([]);
	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	if (!userDetail) {
		history.push('/');
	}
	// const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	const showErrorPopup = () => {
		if (getLocalStorageItem('LoginAs') === 'user') {
			setModalProps({
				open: true,
				message: `Your organization cycle duration hasn't started.`,
			});
		}
	};

	const handleCloseModal = () => {
		setModalProps({
			open: false,
			message: ``,
		});
	};

	useEffect(() => {
		if (userDetail) {
			if (!getLocalStorageItem('cycleDetail')) {
				getCycleDetails(`organisationId=${userDetail.organisationId}`).then((resp) => {
					if (resp.status === 200) {
						try {
							if (resp.data.entity && resp.data.entity.cycleStart === 'Active') {
								setLocalStorageItem('cycleDetail', JSON.stringify(resp.data.entity));
								setOrganizationCycle(resp.data.entity);
								setStepperDetail(resp.data.entity);
								if (getLocalStorageItem('LoginAs') === 'user') {
									history.push(HOME);
								}
								getOrganizationObjective(`organisationId=${userDetail.organisationId}`).then((response) => {
									if (resp.data.entity) {
										let isPrivate = false;
										const privateObj = response.data.entity.objectiveDetails.find(
											(item) => item.objectiveName === 'Private'
										);
										if (privateObj) {
											isPrivate = privateObj.isActive;
										}
										setLocalStorageItem('isPrivate', JSON.stringify(isPrivate));
									}
								});
							} else if (resp.data.entity && resp.data.entity.cycleStart === 'InActive') {
								showErrorPopup();
							}
						} catch (err) {}
					}
				});
			} else {
				const cycleDetails = JSON.parse(getLocalStorageItem('cycleDetail'));
				setOrganizationCycle(cycleDetails);
				setStepperDetail(cycleDetails);
			}
		}
	}, []);

	const setYearAndQuarter = (data) => {
		const cycleDetails = data.cycleDetails.find((item) => item.isCurrentYear);
		if (cycleDetails) {
			const { year } = cycleDetails;
			const currentDetail = cycleDetails.quarterDetails.find((item) => item.isCurrentQuarter);
			if (currentDetail) {
				const { organisationCycleId, endDate, startDate } = currentDetail;
				if (!getLocalStorageItem('year')) {
					setLocalStorageItem('year', year);
				}
				if (!getLocalStorageItem('cycleId')) {
					setLocalStorageItem('cycleId', organisationCycleId);
				}
				if (!getLocalStorageItem('currentCycleId')) {
					setLocalStorageItem('currentCycleId', organisationCycleId);
				}
				if (!getLocalStorageItem('cycleEndDate')) {
					setLocalStorageItem('cycleEndDate', endDate);
				}
				if (!getLocalStorageItem('cycleStartDate')) {
					setLocalStorageItem('cycleStartDate', startDate);
				}
				setLocalStorageItem('cycleDuration', data.cycleDuration);
			}
		}
	};

	const setStepperDetail = (data) => {
		let updatedDetail = [];
		setYearAndQuarter(data);
		data.cycleDetails.forEach((item) => {
			if (item.quarterDetails && item.quarterDetails.length > 0) {
				item.quarterDetails.reverse().forEach((q, idx) => {
					const json = { active: false, label: '', year: item.year, id: '', quarter: 0 };
					const navId = getLocalStorageItem('navigationId');
					json.active = navId && navId === `${idx + 1}${item.year}` ? true : q.isCurrentQuarter;
					json.label = `${q.symbol} ${item.year}`;
					json.id = `${idx + 1}${item.year}`;
					json.organisationCycleId = q.organisationCycleId;
					json.endDate = q.endDate;
					json.startDate = q.startDate;
					updatedDetail = [...updatedDetail, json];
				});
			}
		});
		setStepper(updatedDetail);
	};

	const handleTenureList = () => {
		setOpenTenureList(true);
	};
	const handleChange = (panel) => (event, isExpanded) => {
		setExpanded(isExpanded ? panel : false);
	};
	const handleDrawerClose = () => {
		setOpenTenureList(false);
	};

	const redirectTo = (id, quarterData, year) => {
		handleDrawerClose();
		setExpanded(false);
		updateStepper(id, quarterData, year);
	};

	const updateStepper = (id, quarterData, year) => {
		updateCurrentSelected(id);
		setLocalStorageItem('navigationId', id);
		setLocalStorageItem('year', year);
		setLocalStorageItem('cycleId', quarterData.organisationCycleId);
		setLocalStorageItem('cycleEndDate', quarterData.endDate);
		setLocalStorageItem('cycleStartDate', quarterData.startDate);
		history.push(MY_GOAL);
		props.updateRoute(MY_GOAL);

		if (userDetail.loggedInAs &&
			userDetail.loggedInAs === 'Admin' && 
			getLocalStorageItem('LoginAs') === 'user') {
				fetchStatusReportsData({cycleId: quarterData.organisationCycleId, year: year});
				fetchProgressReportsData({cycleId: quarterData.organisationCycleId, year: year});
				fetchQuarterReportsData({cycleId: quarterData.organisationCycleId, year: year});
		} 
	};

	const updateCurrentSelected = (id) => {
		const updatedStepper = stepper.map((data) => {
			if (parseInt(data.id) === parseInt(id)) {
				data.active = true;
			} else {
				data.active = false;
			}
			return data;
		});
		setStepper(updatedStepper);
	};


	const fetchStatusReportsData = async ({cycleId, year}) => {
		const data = `cycle=${cycleId}&year=${year}`;
		let respStatus = await props.fetchStatusReport(data);
		setLocalStorageItem('fetchStatusReport', JSON.stringify(respStatus.data.entity));
	}

	const fetchQuarterReportsData = async ({cycleId, year}) => {
		const data = `cycle=${cycleId}&year=${year}`;
		let respQuarter = await props.fetchQuarterReport(data);
		setLocalStorageItem('fetchQuarterReport', JSON.stringify(respQuarter.data.entity));
	}

	const fetchProgressReportsData = async ({cycleId, year}) => {
		const data = `cycle=${cycleId}&year=${year}`;
		let respProgress = await props.fetchProgressReport(data);
		setLocalStorageItem('fetchProgressReport', JSON.stringify(respProgress.data.entity));
	}
	return (
		<Fragment>
			{getLocalStorageItem('LoginAs') === 'user' && (
				<div className='tenure-navigation'>
					{stepper.length > 0 && (
						<TenureStepper handleTenureList={handleTenureList} stepper={stepper} updateStepper={updateStepper} />
					)}
					<Drawer
						className='tenure-drawer'
						anchor='right'
						open={openTenureList}
						onEscapeKeyDown={handleDrawerClose}
						onBackdropClick={handleDrawerClose}
					>
						{stepper.length > 0 && (
							<TenureStepper handleTenureList={handleTenureList} stepper={stepper} updateStepper={updateStepper} />
						)}
						<div className='tenure-list'>
							{organizationCycle &&
								organizationCycle.cycleDetails &&
								organizationCycle.cycleDetails
									.map((keys, idx) => {
										return (
											<ExpansionPanel
												key={`navigation-${idx}`}
												expanded={expanded === keys}
												onChange={handleChange(keys)}
											>
												<ExpansionPanelSummary
													expandIcon={<RightArrowIcon />}
													aria-controls='panel1a-content'
													id='panel1a-header'
												>
													<Typography>Year {keys.year}</Typography>
												</ExpansionPanelSummary>
												<ExpansionPanelDetails>
													<List component='nav' aria-label='tenure list'>
														{keys.quarterDetails &&
															keys.quarterDetails
																.map((quarter, qid) => (
																	<ListItem button key={`tenure${quarter.symbol}${keys.year}`}>
																		<ListItemText
																			primary={`${quarter.symbol} ${keys.year}`}
																			onClick={() => redirectTo(`${qid + 1}${keys.year}`, quarter, keys.year)}
																		/>
																	</ListItem>
																))
																.reverse()}
													</List>
												</ExpansionPanelDetails>
											</ExpansionPanel>
										);
									})
									.reverse()}
						</div>
					</Drawer>
				</div>
			)}
			{modalProps.open && (
				<AlertDialog
					module='header'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={true}
				/>
			)}
		</Fragment>
	);
}
