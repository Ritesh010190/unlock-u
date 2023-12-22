import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Badge,
	Box,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Paper,
	Popper,
	Tab,
	Tabs,
	Tooltip,
	Typography,
} from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';

import { Enums } from '../../../../config/enums';
import { AreasImprovementsIcon, DueDateIcon, ResolveIcon } from '../../../../config/svg/CommonSvg';
import { BottomArrowIcon, CalendarIcon, RightArrowIcon } from '../../../../config/svg/CommonSvgIcon';
import { Resolve } from './Resolve';
import { ReviewersComment } from './ReviewersComment';
import { getMonthDateYearTime } from '../../../../config/utils';

export const PipViewTabs = (props: any) => {
	const { pipDetails, select1on1Tab, setSelect1on1Tab, reviewDates, reviewDateComments } = props;
	const { t } = useTranslation();
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<any>({ show: false, type: null });

	const handleTabChange = (event: any, newValue: number) => {
		setSelect1on1Tab(newValue);
	};
	function a11yProps(index: number) {
		return {
			id: `user-tab-${index}`,
			'aria-controls': `user-tab-tabpanel-${index}`,
		};
	}
	const handleClick = (event: any, tabId: any) => {
		event.stopPropagation();
		setAnchorEl(event.currentTarget);
		setOpen({ show: true, type: tabId });
	};
	const handleClose = (event: any) => {
		setAnchorEl(null);
		setOpen({ show: false, type: null });
	};
	const getSelectedReviewDate = () => {
		let selectedReviewDate =
			reviewDates && reviewDates?.length ? reviewDates?.find((item: any) => item?.isActive) : null;
		selectedReviewDate = selectedReviewDate || (reviewDates && reviewDates?.length) ? reviewDates[0] : null;
		return selectedReviewDate?.reviewDate ? getMonthDateYearTime(selectedReviewDate?.reviewDate) : null;
	};

	return (
		<Box className='pip-view-tabs'>
			<Box className='pip-view-tab-head'>
				<Tabs
					className='okr-tab-button okr-tab-white-button'
					value={select1on1Tab}
					onChange={handleTabChange}
					aria-label='User Tabs'
				>
					<Tab
						label={
							<>
								<AreasImprovementsIcon />
								{t('areaOfImprovements')}
							</>
						}
						value={Enums.ONE}
						{...a11yProps(Enums.ONE)}
					/>
					<Tab
						className='arrow-tab'
						label={
							<>
								<DueDateIcon />
								{`Reviews (${getSelectedReviewDate()})`}
								{/* <Tooltip arrow title={'New Comment'} classes={{ popper: 'tooltip-alert' }} placement='top'>
									<Badge variant='dot' className='dot-bubble' overlap='circular'></Badge>
								</Tooltip> */}

								<span className='arrowIcon'>
									<BottomArrowIcon />
								</span>
							</>
						}
						value={Enums.TWO}
						onClick={(e) => handleClick(e, 1)}
						{...a11yProps(Enums.TWO)}
					/>
					<Tab
						label={
							<>
								<ResolveIcon />
								{t('resolve')}
							</>
						}
						value={Enums.THREE}
						{...a11yProps(Enums.THREE)}
					/>
				</Tabs>
				{open.show && open.type === 1 ? (
					<Popper
						className={'popper-menu tabs-dropdown-menu pip-tabs-dropdown'}
						open={open.show ? true : false}
						anchorEl={anchorEl}
						placement={'bottom-end'}
						modifiers={{
							preventOverflow: {
								enabled: false,
								boundariesElement: window,
							},

							flip: {
								enabled: false, // true by default
							},
						}}
						transition
					>
						{({ TransitionProps }) => (
							<Grow {...TransitionProps}>
								<Paper>
									<ClickAwayListener
										onClickAway={(e) => {
											handleClose(e);
										}}
									>
										<Box className='popper-menu-inner'>
											<List>
												{reviewDates && reviewDates?.length ? (
													reviewDates?.map((date: any, dateIndex: number) => {
														return (
															<ListItem
																className={date?.sActive || dateIndex === 0 ? 'active' : ''}
																key={date?.performanceImprovementPlanReviewDateId}
															>
																<ListItemAvatar>
																	<CalendarIcon />
																</ListItemAvatar>
																<ListItemText
																	primary={
																		<>
																			{date?.reviewDate ? getMonthDateYearTime(date?.reviewDate) : date?.reviewDate}
																			{/* <Tooltip
																				arrow
																				title={'New Comment'}
																				classes={{ popper: 'tooltip-alert' }}
																				placement='top'
																			>
																				<Badge variant='dot' className='dot-bubble' overlap='circular'></Badge>
																			</Tooltip> */}
																		</>
																	}
																/>
															</ListItem>
														);
													})
												) : (
													<></>
												)}
											</List>
										</Box>
									</ClickAwayListener>
								</Paper>
							</Grow>
						)}
					</Popper>
				) : null}
			</Box>
			<Box className='pip-view-tab-content'>
				{select1on1Tab === Enums.ONE && (
					<>
						<Accordion className='pip-accordion-panel full-rectangular-card' square expanded={true}>
							<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel2d-content' id='panel2d-header'>
								<Typography className='font-weight-normal' variant='h4'>
									{t('areaOfImprovements')}
								</Typography>
							</AccordionSummary>
							<AccordionDetails>
								<Box className='pip-improvements-area' id='pip_area_of_improvements_container'>
									<Box className='long-text'>
										<Typography dangerouslySetInnerHTML={{ __html: pipDetails?.areaOfImprovements || '' }}></Typography>
									</Box>
								</Box>
							</AccordionDetails>
						</Accordion>
						<Accordion className='pip-accordion-panel full-rectangular-card' square expanded={true}>
							<AccordionSummary expandIcon={<RightArrowIcon />} aria-controls='panel3d-content' id='panel3d-header'>
								<Typography className='font-weight-normal' variant='h4'>
									{t('tasksLabel')}
								</Typography>
							</AccordionSummary>
							<AccordionDetails>
								<Box className='pip-tasks-area'>{t('tasksLabel')}</Box>
							</AccordionDetails>
						</Accordion>
					</>
				)}
				{select1on1Tab === Enums.TWO && (
					<>
						<ReviewersComment {...props} />
					</>
				)}
				{select1on1Tab === Enums.THREE && (
					<>
						<Resolve {...props} />
					</>
				)}
			</Box>
		</Box>
	);
};
