import React, { Fragment, useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	Collapse,
	FormLabel,
	List,
	ListItem,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../../Common/OKRButton';
import { AlertInfoIcon, CollapseAllIcon, ExpandAllIcon } from '../../../../../config/svg/CommonSvg';
import { DeleteIcon, EditIcon } from '../../../../../config/svg/CommonSvgIcon';
import '../../../../../styles/pages/admin/settings/default-okr/default-okr-listing.scss';
import { AssignChip } from './AssignChip';
import { RightArrowIcon } from '../../../../../config/svg/ArrowSvg';
import { CalendarIcon, CloneIcon } from '../../../../../config/svg/CommonSvgIcon';
import { useDispatch, useSelector } from 'react-redux';
import { getAdminDefaultOkrList, refreshAdminDefaultOkrList } from '../../../../../action/adminDefaultOkr';
import { getMonthDate } from '../../../../../config/utils';
import { Enums } from '../../../../../config/enums';

export const DefaultOkrList: React.FC<any> = (props: any) => {
	const { handleCloneOkr } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [listingData, setListingData] = useState<any>([]);
	const [alertMessage, setAlertMessage] = useState<any>('');
	const [expandedKrList, setExpandedKrList] = useState<number[]>([]);
	const [listLoader, setListLoader] = useState<boolean>(false);

	const { selectedCycleDetails } = props;

	const {
		refreshDefaultOkr,
	} = useSelector((state: any) => state.adminDefaultOkrReducer);
	useEffect(() => {
		if (selectedCycleDetails) {
			getPerformanceReviewList({
				cycleId: selectedCycleDetails?.organisationCycleId,
				searchText: '',
				status: [],
				designationAssignId: [],
				jobLevelAssignId: [],
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedCycleDetails]);

	useEffect(() => {
		if (refreshDefaultOkr) {
			dispatch(refreshAdminDefaultOkrList(false));
			getPerformanceReviewList({
				cycleId: selectedCycleDetails?.organisationCycleId,
				searchText: '',
				status: [],
				designationAssignId: [],
				jobLevelAssignId: [],
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [refreshDefaultOkr]);
	const getPerformanceReviewList = async (requestPayload: any) => {
		setListLoader(true);
		const response: any = await dispatch(getAdminDefaultOkrList(requestPayload));
		if (response.status === 200) {
			setListLoader(false);
			setListingData(response.data.entity.defaultGoalObjectiveResponse);
			setAlertMessage(response.data.entity.unpublishedMessage);
		} else {
			setListLoader(false);
		}
	};

	const handleExpandKeyResult = (e: any, okr: any) => {
		let list = Object.assign([], expandedKrList);
		const elementIndex = list.indexOf(okr.defaultGoalObjectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(okr.defaultGoalObjectiveId);
		}
		setExpandedKrList(list);
	};
	return (
		<>
			{!listLoader && listingData.length > 0 && <Box className='default-okr-list-head'>
				<Box className='default-okr-list-head-left'>
					<Box className='expand-collapse-all'>
						<OKRButton
							className='expand-collapse-btn'
							title={
								<Typography variant='body2' className='expand-txt'>
									{t('expendAllLabel')}
								</Typography>
							}
							text={<ExpandAllIcon />}
						/>
						<OKRButton
							className='expand-collapse-btn'
							title={
								<Typography variant='body2' className='expand-txt'>
									{t('collapseAllLabel')}
								</Typography>
							}
							text={<CollapseAllIcon />}
						/>
					</Box>
					<Typography variant='h6'>Objective({listingData.length})</Typography>
					{alertMessage && (
						<Box className='default-okrs-info-mssg'>
							<AlertInfoIcon />
							<Typography variant='body2'>{alertMessage}</Typography>
						</Box>
					)}
				</Box>
				<Box className='default-okr-list-head-right'>
					<OKRButton className='btn-primary' title={t('publishLabel')} text={t('publishLabel')} />
				</Box>
			</Box>}
			{listLoader ?
				<Box> Loading...</Box>
				: listingData.length === 0 ?
					<Box> No Records</Box>
					: listingData.map((objData: any) => (
						<Box className='default-okr-listing'>
							<Box className='default-okr-list-panel'>
								<Box className='default-okr-list-panel-inner'>
									<Box className='default-obj-list-panel'>
										<List disablePadding>
											<ListItem className='default-okr-col1'>
												<Box className='default-okr-status-info'>
													{objData.status === 2 && <Chip className='published-chip' label={t('publishedLevel')} />}
													{objData.status === 1 && (
														<Chip
															className='published-updated-chip'
													/* label={t('publishedUpdated')} */ label={objData.statusName}
														/>
													)}
													{objData.status === 3 && <Chip className='unpublished-chip' label={t('unpublished')} />}
												</Box>
												<Box className='default-okr-name'>
													<Typography>{objData.name}</Typography>
												</Box>
												<Box className='default-okr-actions'>
													<OKRButton
														className={`btn-blue-chip ${expandedKrList.indexOf(objData.defaultGoalObjectiveId) !== -1 ? 'expand' : 'collapse'
															}`}
														icon={<RightArrowIcon />}
														text={objData.defaultGoalKeyResponse.length + ' Key Results'}
														id={`kr-toggle-btn`}
														handleClick={(e) => handleExpandKeyResult(e, objData)}
													/>
													<Box className='set-timeline-area'>
														<Box className='calender-date'>
															<Box className='timeline-field'>
																<Box className='calendar-btn'>
																	<OKRButton
																		disabled
																		icon={<CalendarIcon />}
																		text={`${getMonthDate(objData.endDate)} (${selectedCycleDetails
																			? `${selectedCycleDetails?.symbol}, ${selectedCycleDetails?.year}`
																			: ''
																			})`}
																	/>
																</Box>
															</Box>
														</Box>
													</Box>
													<Box className='default-okr-field-actions'>
														<OKRButton
															className='clone-btn'
															id='obj-clone-btn'
															icon={<CloneIcon />}
															title={t('clone')}
															handleClick={handleCloneOkr}
														/>
														<OKRButton className='edit-btn' id='obj-edit-btn' icon={<EditIcon />} title={t('editLabel')} />
														<OKRButton
															className='delete-btn'
															id='obj-delete-btn'
															icon={<DeleteIcon />}
															title={t('delete')}
														/>
													</Box>
												</Box>
											</ListItem>
											<ListItem className='default-okr-col2'>
												<AssignChip
													defaultOkrFormDetails={{ assignIds: objData.defaultGoalObjectiveAssignDetails, assignType: objData.assignType }}
													hideLabelButton={true}
												/>
											</ListItem>
										</List>
									</Box>
									<Collapse
										className='department-kr-collapsible-content'
										in={expandedKrList.indexOf(objData.defaultGoalObjectiveId) !== -1}
										timeout='auto'
										unmountOnExit
									>
										{objData.defaultGoalKeyResponse.map((keyData: any) => (
											<Box className='default-kr-list-panel'>
												<Box className='default-kr-list-inner'>
													<Box className='default-okr-status-info'>
														{keyData.status === 2 && <Chip className='published-chip' label={t('publishedLevel')} />}
														{keyData.status === 1 && (
															<Chip
																className='published-updated-chip'
														/* label={t('publishedUpdated')} */ label={keyData.statusName}
															/>
														)}
														{keyData.status === 3 && <Chip className='unpublished-chip' label={t('unpublished')} />}
													</Box>
													<Box className='default-kr-name'>
														<Typography>{keyData.name}</Typography>
													</Box>
													<Box className='default-okr-actions'>
														<Box className='set-timeline-area'>
															<Box className='timeline-field'>
																<Box className='calendar-btn'>
																	<OKRButton
																		disabled
																		icon={<CalendarIcon />}
																		text={`${getMonthDate(keyData.endDate)} (${selectedCycleDetails
																			? `${selectedCycleDetails?.symbol}, ${selectedCycleDetails?.year}`
																			: ''
																			})`}
																	/>
																</Box>
															</Box>
														</Box>
													</Box>
												</Box>
											</Box>
										))}{' '}
									</Collapse>
								</Box>
							</Box>
						</Box>
					))}
		</>
	);
};
