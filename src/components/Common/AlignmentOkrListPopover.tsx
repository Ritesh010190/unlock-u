import React, { FC, Fragment, useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, MenuItem, MenuList, Typography } from '@material-ui/core';
import { getMonthDate, getTime, getUserDetails } from '../../config/utils';
import { LinkIcon } from '../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { OKRButton } from './OKRButton';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	designation?: String;
	contributorsContribution?: String | Number;
	updatedOn?: any;
	isSource?: boolean;
}

export const AlignmentOkrListPopover: FC<any> = (props) => {
	const { contributorDetails, open, anchorEl, setOpen, setAnchorEl, loginUserAvatar, currentUser, data } = props;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleListKeyDown = (event: any) => {
		if (event.key === 'Tab') {
			event.preventDefault();
			setOpen(false);
		}
	};
	const loggedInUserDetail = currentUser ? currentUser : getUserDetails();
	const [expanded, setExpanded] = useState('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};
	console.log(data.peopleViewObjectives.objectiveCount);
	return (
		<Fragment>
			<Box className={data.objectiveCount > 0 ? 'alignment-okr-popover' : 'alignment-okr-popover only-kr-popover'}>
				<Box className='alignment-okr-popover-inner'>
					{data.peopleViewObjectives &&
						data.peopleViewObjectives.length > 0 &&
						data.peopleViewObjectives.map((item: any, index: any) => (
							<Fragment>
								{item?.objectiveType === 1 ? (
									<Accordion square expanded={expanded === item.objectiveId} onChange={handleChange(item.objectiveId)}>
										<AccordionSummary aria-controls={`${item.objectiveId}-content`} id={`${item.objectiveId}-header`}>
											<MenuList className='alignment-okr-list'>
												<MenuItem>
													<Box className='alignment-okr-left'>
														<Box className='okr-title'>
															<Typography variant='h4'>{item.name}</Typography>
														</Box>
														<Box className='okr-cycle-info'>
															{item?.peopleViewKeyResults && item?.peopleViewKeyResults.length > 0 && (
																//<></>
																<OKRButton
																	className={'button-blue-kr'}
																	icon={<RightArrowIcon />}
																	text={`${item?.peopleViewKeyResults.length} key Results`}
																/>
															)}
															<Typography variant='body2'>
																{getMonthDate(item?.dueDate)}, Cycle: {item.cycle}
															</Typography>
														</Box>
													</Box>
													<Box className='alignment-okr-right'>
														<Fragment>
															<Typography variant='body2'>{item.score}%</Typography>
															<Typography variant='body2'>{getTime(item?.objectiveLastUpdatedTime)}</Typography>
														</Fragment>
													</Box>
												</MenuItem>
											</MenuList>
										</AccordionSummary>
										<AccordionDetails>
											<MenuList className='alignment-okr-list'>
												{item.peopleViewKeyResults &&
													item.peopleViewKeyResults.length > 0 &&
													item.peopleViewKeyResults.map((kr: any, idx: any) => (
														<MenuItem key={index}>
															<Box className='alignment-okr-left'>
																<Box className='okr-title'>
																	<Typography variant='h4'>{kr.krName}</Typography>
																</Box>
																<Box className='okr-cycle-info'>
																	<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
																	<Typography variant='body2'>
																		{getMonthDate(kr?.dueDate)}, Cycle: {kr.cycle}
																	</Typography>
																</Box>
															</Box>
															<Box className='alignment-okr-right'>
																<Fragment>
																	<Typography variant='body2'>{kr.krScore}%</Typography>
																	<Typography variant='body2'>{getTime(kr?.krLastUpdatedTime)}</Typography>
																</Fragment>
															</Box>
														</MenuItem>
													))}
											</MenuList>
										</AccordionDetails>
									</Accordion>
								) : (
									<MenuList className='alignment-okr-list only-kr-list'>
										<MenuItem>
											<Box className='alignment-okr-left'>
												<Box className='okr-title'>
													<Typography variant='h4'>{item.name}</Typography>
												</Box>
												<Box className='okr-cycle-info'>
													<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
													<Typography variant='body2'>
														{getMonthDate(item?.dueDate)}, Cycle: {item.cycle}
													</Typography>
												</Box>
											</Box>
											<Box className='alignment-okr-right'>
												<Fragment>
													<Typography variant='body2'>{item.score}%</Typography>
													<Typography variant='body2'>{getTime(item?.objectiveLastUpdatedTime)}</Typography>
												</Fragment>
											</Box>
										</MenuItem>
									</MenuList>
								)}
							</Fragment>
						))}
				</Box>
			</Box>
		</Fragment>
	);
};
