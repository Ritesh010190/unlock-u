import React, { Fragment, useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../../Common/OKRButton';
import { AlertInfoIcon } from '../../../../../config/svg/CommonSvg';
import { DeleteIcon, EditIcon } from '../../../../../config/svg/CommonSvgIcon';
import '../../../../../styles/pages/admin/settings/default-okr/default-okr-listing.scss';
import { AssignChip } from './AssignChip';
import { RightArrowIcon } from '../../../../../config/svg/ArrowSvg';
import { CalendarIcon, CloneIcon } from '../../../../../config/svg/CommonSvgIcon';
import { useDispatch } from 'react-redux';
import { getAdminDefaultOkrList } from '../../../../../action/adminDefaultOkr';

export const DefaultOkrList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [listingData, setListingData] = useState<any>([]);
	const [alertMessage, setAlertMessage] = useState<any>('');

	const { selectedCycleDetails } = props;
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
	const getPerformanceReviewList = async (requestPayload: any) => {
		const response: any = await dispatch(getAdminDefaultOkrList(requestPayload));
		if (response.status === 200) {
			console.log(response.data)
			setListingData(response.data.entity.defaultGoalObjectiveResponse);
			setAlertMessage(response.data.entity.unpublishedMessage)
		} else {
		}
	};


	return (
		<>
			<Box className='default-okr-list-head'>
				<Box className='default-okr-list-head-left'>
					<Typography variant='h6'>Objective({listingData.length})</Typography>
				{alertMessage && 	<Box className='default-okrs-info-mssg'>
						<AlertInfoIcon />
						<Typography variant='body2'>{alertMessage}</Typography>
					</Box>}
				</Box>
				<Box className='default-okr-list-head-right'>
					<OKRButton className='btn-primary' title={t('publishLabel')} text={t('publishLabel')} />
				</Box>
			</Box>
			{listingData.map((objData:any) => (	<Box className='default-okr-listing'>
				<Box className='default-okr-list-panel'>
					<Box className='default-okr-list-panel-inner'>
						<Box className='default-obj-list-panel'>
							<List disablePadding>
								<ListItem className='default-okr-col1'>
									<Box className='default-okr-status-info'>
										<Chip className='published-chip' label={t('publishedLevel')} />
										<Chip className='published-updated-chip' label={t('publishedUpdated')} />
										<Chip className='unpublished-chip' label={t('unpublished')} />
									</Box>
									<Box className='default-okr-name'>
										<Typography>
											{objData.name}
										</Typography>
									</Box>
									<Box className='default-okr-actions'>
										<OKRButton
											className='btn-blue-chip'
											icon={<RightArrowIcon />}
											text={objData.defaultGoalKeyResponse.length + 'KeyResults'}
											id={`kr-toggle-btn`}
										/>
										<Box className='set-timeline-area'>
											<Box className='calender-date'>
												<Box className='timeline-field'>
													<Box className='calendar-btn'>
														<OKRButton disabled text={`Sept 30 (Q3, 2023)`} icon={<CalendarIcon />} />
													</Box>
												</Box>
											</Box>
										</Box>
										<Box className='default-okr-field-actions'>
											<OKRButton className='clone-btn' id='obj-clone-btn' icon={<CloneIcon />} title={t('clone')} />
											<OKRButton className='edit-btn' id='obj-edit-btn' icon={<EditIcon />} title={t('editLabel')} />
											<OKRButton className='delete-btn' id='obj-delete-btn' icon={<DeleteIcon />} title={t('delete')} />
										</Box>
									</Box>
								</ListItem>
								<ListItem className='default-okr-col2'>
									<AssignChip />
								</ListItem>
							</List>
						</Box>
						<Box className='default-kr-list-panel'>
							<Box className='default-kr-list-inner'>
								<Box className='default-okr-status-info'>
									<Chip className='published-chip' label={t('publishedLevel')} />
									<Chip className='published-updated-chip' label={t('publishedUpdated')} />
									<Chip className='unpublished-chip' label={t('unpublished')} />
								</Box>
								<Box className='default-kr-name'>
									<Typography>
										Secure contracts with a varied portfolio of at least five high-value strategic clients spanning
										different industries and geographical regions.
									</Typography>
								</Box>
								<Box className='default-okr-actions'>
									<Box className='set-timeline-area'>
										<Box className='timeline-field'>
											<Box className='calendar-btn'>
												<OKRButton disabled text={'Sep 30 (Q3, 2023'} icon={<CalendarIcon />} />
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='default-okr-list-panel'>
					<Box className='default-okr-list-panel-inner'>
						<Box className='default-obj-list-panel'>
							<List disablePadding>
								<ListItem className='default-okr-col1'>
									<Box className='default-okr-status-info'>
										<Chip className='published-chip' label={t('publishedLevel')} />
										<Chip className='published-updated-chip' label={t('publishedUpdated')} />
										<Chip className='unpublished-chip' label={t('unpublished')} />
									</Box>
									<Box className='default-okr-name'>
										<Typography>
											Drive 20% Quarterly Revenue Growth through Strategic Client Acquisition and Upselling, Streamline
											Processes for 15% Efficiency Boost, and Enhance Overall Cus...
										</Typography>
									</Box>
									<Box className='default-okr-actions'>
										<OKRButton
											className='btn-blue-chip'
											icon={<RightArrowIcon />}
											text={`3 ${t('keyResults')}`}
											id={`kr-toggle-btn`}
										/>
										<Box className='set-timeline-area'>
											<Box className='calender-date'>
												<Box className='timeline-field'>
													<Box className='calendar-btn'>
														<OKRButton disabled text={`Sept 30 (Q3, 2023)`} icon={<CalendarIcon />} />
													</Box>
												</Box>
											</Box>
										</Box>
										<Box className='default-okr-field-actions'>
											<OKRButton className='clone-btn' id='obj-clone-btn' icon={<CloneIcon />} title={t('clone')} />
											<OKRButton className='edit-btn' id='obj-edit-btn' icon={<EditIcon />} title={t('editLabel')} />
											<OKRButton className='delete-btn' id='obj-delete-btn' icon={<DeleteIcon />} title={t('delete')} />
										</Box>
									</Box>
								</ListItem>
								<ListItem className='default-okr-col2'>
									<AssignChip />
								</ListItem>
							</List>
						</Box>
						<Box className='default-kr-list-panel'>
							<Box className='default-kr-list-inner'>
								<Box className='default-okr-status-info'>
									<Chip className='published-chip' label={t('publishedLevel')} />
									<Chip className='published-updated-chip' label={t('publishedUpdated')} />
									<Chip className='unpublished-chip' label={t('unpublished')} />
								</Box>
								<Box className='default-kr-name'>
									<Typography>
										Secure contracts with a varied portfolio of at least five high-value strategic clients spanning
										different industries and geographical regions.
									</Typography>
								</Box>
								<Box className='default-okr-actions'>
									<Box className='set-timeline-area'>
										<Box className='timeline-field'>
											<Box className='calendar-btn'>
												<OKRButton disabled text={'Sep 30 (Q3, 2023'} icon={<CalendarIcon />} />
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>))}
		</>
	);
};
