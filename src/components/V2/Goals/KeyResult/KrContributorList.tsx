import React, { useEffect, useState } from 'react';
import { Box, List, ListItem, TextField, Typography, InputAdornment, FormLabel } from '@material-ui/core';
import { OKRButton } from '../../../Common/OKRButton';
import { DeleteIcon, EditIcon, SortIcon } from '../../../../config/svg/CommonSvg';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { abbreviateNumber, getKRStatus, getMonthDate } from '../../../../config/utils';
import { NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import { OKRPopover } from '../../../Common/OKRPopover';
import { NumberFormatComponent } from '../../../Common/NumberFormat';

export const KrContributorList: React.FC<any> = (props) => {
	const {
		t,
		objectiveDetail,
		keyData,
		keyAttribute,
		contributorDetails,
		objectiveEndDate,
		getCurrencyIcon,
		okrMasterData,
		onDeleteContributor,
		onEditContributor,
		goalTypeId,
	} = props;
	const [expandContributor, setExpandContributor] = useState<any>(null);
	const [addAnchorEl, setAddAnchorEl] = useState<HTMLElement | null>(null);
	const [addOpen, setAddOpen] = useState<boolean>(false);
	useEffect(() => {
		setAddOpen(false);
	}, [contributorDetails]);

	const getMetricDetails = () => {
		const { metricMasters } = okrMasterData;
		const selectedMetricId = keyAttribute?.metricId
			? keyAttribute.metricId
			: keyData?.metricId === 0
			? 5
			: keyData?.metricId;
		const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
		let selectedCurrencyDetail: any = {};
		const selectedMetric =
			metricMasters && metricMasters.length
				? metricMasters.find((item: any) => item.metricId === selectedMetricId)
				: null;
		if (selectedMetric && selectedMetric?.name === 'Currency') {
			const { metricDataMaster } = selectedMetric;
			const selectedCurrency =
				metricDataMaster && metricDataMaster.length
					? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
					: null;
			selectedCurrencyDetail = selectedCurrency;
		}
		return { selectedMetric, selectedCurrencyDetail };
	};

	const getMetricCurrencyIcon = (item: any) => {
		const { selectedMetric, selectedCurrencyDetail } = getMetricDetails();
		let component: React.ReactNode = <></>;
		if (selectedMetric.name === 'Currency') {
			component = (
				<>
					{getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')}
					{`${abbreviateNumber(item.startValue) || 0}/`}
					{getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')}
					{`${abbreviateNumber(item.targetValue) || 0}`}
				</>
			);
		} else if (selectedMetric.name === 'Percentage') {
			component = (
				<>
					{`${item.startValue || 0}`}
					<PercentageIcon />
					{`/${item.targetValue || 0}`}
					<PercentageIcon />
				</>
			);
		} else if (selectedMetric.name === 'Numbers') {
			component = (
				<>
					<NumbersIcon />
					{`${abbreviateNumber(item.startValue) || 0}/`}
					{`${abbreviateNumber(item.targetValue) || 0}`}
				</>
			);
		}

		return component;
	};
	const expandCollapseHandleClick = (event: any, item: any) => {
		if (expandContributor) {
			setExpandContributor(null);
			setAddAnchorEl(null);
			setAddOpen(false);
		} else {
			setExpandContributor(item);
			setAddAnchorEl(event.currentTarget);
			setAddOpen(true);
		}
	};
	const MetricDetail = () => {
		const { selectedMetric, selectedCurrencyDetail } = getMetricDetails();

		return (
			<Box display='flex'>
				{selectedMetric.name === 'NoUnits' || selectedMetric.name === 'Boolean' ? (
					<></>
				) : (
					<Box className='kr-metrics-fileds'>
						<Box display='flex'>
							<TextField
								value={`${expandContributor.startValue || 0}`}
								className='current-value'
								label={'Current'}
								disabled={true}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									inputComponent: NumberFormatComponent,
									startAdornment: (
										<InputAdornment position='start'>
											{selectedMetric.name === 'Percentage' ? (
												<PercentageIcon />
											) : selectedMetric.name === 'Numbers' ? (
												<NumbersIcon />
											) : (
												getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')
											)}
										</InputAdornment>
									),
								}}
							/>
							<Box className='matrics-field-seprator' component='span'>
								{'/'}
							</Box>
							<TextField
								value={expandContributor?.targetValue || 0}
								className='target-value'
								label={'Target'}
								disabled={true}
								InputLabelProps={{
									shrink: true,
								}}
								InputProps={{
									inputComponent: NumberFormatComponent,
									startAdornment: (
										<InputAdornment position='start'>
											{selectedMetric.name === 'Percentage' ? (
												<PercentageIcon />
											) : selectedMetric.name === 'Numbers' ? (
												<NumbersIcon />
											) : (
												getCurrencyIcon(selectedCurrencyDetail?.name ? selectedCurrencyDetail.name : 'Dollar')
											)}
										</InputAdornment>
									),
								}}
							/>
						</Box>
					</Box>
				)}
			</Box>
		);
	};
	const getContributorStatus = (item: any, type: Number) => {
		const statusName = item?.krStatusName ? item?.krStatusName : getKRStatus(parseInt(item?.krStatusId || 1));
		return type === 1 ? statusName : statusName.toLowerCase();
	};

	return (
		<Box className='contributors-list-panel'>
			{contributorDetails && contributorDetails.length ? (
				<Box className='kr-contributor-listing' onClick={() => {}}>
					<Box className='kr-contributor-list-head'>
						<List component='ul' disablePadding>
							<ListItem className='user-col1'>
								<Typography variant='body2'>
									<span className='sortable-label'>
										{t('nameLabel')} <SortIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col2'>
								<Typography variant='body2'>
									<span className='sortable-label'>
										{t('startTarget')} <SortIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col3'>
								<Typography variant='body2'>
									<span className='sortable-label'>
										{t('commonDueDate')} <SortIcon />
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col4'>
								<Typography variant='body2' className=''>
									{t('acceptance')}
								</Typography>
							</ListItem>
						</List>
					</Box>
					<Box className='kr-contributor-list-content'>
						{contributorDetails.length ? (
							contributorDetails.map((item: any) => (
								<Box
									key={item.employeeId}
									className='kr-contributor-list-row'
									onClick={(event: any) => expandCollapseHandleClick(event, item)}
								>
									<Box className={`${expandContributor ? '' : ''}`}>
										<List component='ul'>
											<ListItem className='user-col1'>
												<Box display='flex'>
													<UserAvatarGroup
														contributorDetails={[{ ...item }]}
														avatarClassName=''
														isButtonVisible={false}
														isButtonDisable={true}
														avatarGroupClassName='contributor-user-avatar'
													/>
													<Box className='contributor-user-info'>
														<Typography variant='h4'>
															{item.fullName ? item.fullName : `${item?.firstName} ${item?.lastName}`}
														</Typography>
														<Typography variant='body2'>{item.designation}</Typography>
													</Box>
												</Box>
											</ListItem>
											<ListItem className='user-col2'>
												<Typography variant='body1'>{getMetricCurrencyIcon(item)}</Typography>
											</ListItem>
											<ListItem className='user-col3'>
												<Typography variant='body1'>{getMonthDate(item?.dueDate || objectiveEndDate)}</Typography>
											</ListItem>

											<ListItem className='user-col4'>
												<Typography variant='body2' className={`${getContributorStatus(item, 2)}-text`}>
													{getContributorStatus(item, 1)}
												</Typography>
												<Box className='btn-wrap'>
													<OKRButton
														disabled={false}
														icon={<EditIcon />}
														handleClick={(event: any) => onEditContributor(event, item, 'Edit')}
													/>
													<OKRButton
														disabled={false}
														icon={<DeleteIcon />}
														handleClick={(event: any) => onDeleteContributor(event, item, 'Delete')}
													/>
												</Box>
											</ListItem>
										</List>
										{expandContributor && (
											<Box className='kr-decline-section'>
												<Box className='kr-decline-head' display='flex'>
													<Box className='kr-contributor-people'>
														<UserAvatarGroup
															contributorDetails={[{ ...expandContributor }]}
															avatarClassName=''
															isButtonVisible={false}
															isButtonDisable={true}
															avatarGroupClassName='contributor-user-avatar'
														/>
														<Box className='contributor-people-info'>
															<Typography variant='h4'>
																{expandContributor.fullName
																	? expandContributor.fullName
																	: `${expandContributor?.firstName} ${expandContributor?.lastName}`}
															</Typography>
															<Typography variant='body2'>{expandContributor?.designation}</Typography>
														</Box>
													</Box>
													<Box className='kr-decline-head-right'>
														<List component='ul'>
															<ListItem>
																<Typography variant='body1'>
																	{getMonthDate(expandContributor?.dueDate || objectiveEndDate)}
																</Typography>
															</ListItem>
															<ListItem className='edit-row'>
																<OKRButton
																	disabled={false}
																	icon={<EditIcon />}
																	handleClick={(event: any) => onEditContributor(event, expandContributor, 'Edit')}
																/>
															</ListItem>
															<ListItem>
																<OKRButton
																	disabled={false}
																	icon={<DeleteIcon />}
																	handleClick={(event: any) => onDeleteContributor(event, expandContributor, 'Delete')}
																/>
															</ListItem>
														</List>
													</Box>
												</Box>
												{expandContributor?.assignmentTypeId && expandContributor.assignmentTypeId === 2 ? (
													<Box className='kr-field-row'>
														<FormLabel component='legend'>{t('objective')}</FormLabel>
														<Typography>
															{expandContributor?.objectiveName || objectiveDetail?.objectiveName || ''}
														</Typography>
													</Box>
												) : goalTypeId !== 1 ? (
													<></>
												) : (
													<Box className='kr-field-row'>
														<FormLabel component='legend'>{t('objective')}</FormLabel>
														<Typography>
															{expandContributor?.objectiveName || objectiveDetail?.objectiveName || ''}
														</Typography>
													</Box>
												)}
												<Box className='kr-field-row'>
													<FormLabel component='legend'>{t('keyResult')}</FormLabel>
													<Typography>
														{expandContributor?.keyResult ||
															keyData?.keyDescription ||
															keyAttribute?.keyDescription ||
															''}
													</Typography>
												</Box>
												<Box className='kr-field-row'>
													<MetricDetail />
												</Box>
												{expandContributor?.krAssignerMessage ? (
													<Box className='kr-field-row'>
														<FormLabel component='legend'>{t('FeedbackMessageLabel')}</FormLabel>
														<Typography>{expandContributor?.krAssignerMessage || ''}</Typography>
													</Box>
												) : (
													<></>
												)}
											</Box>
										)}
									</Box>
								</Box>
							))
						) : (
							<></>
						)}
					</Box>
				</Box>
			) : (
				<></>
			)}
			{/* {expandContributor ? (
				<OKRPopover
					popperClassName={'contributor-popup'}
					popperInnerClass={'contributor-popup-inner'}
					addButtonClassName='add-btn'
					isButtonVisible={false}
					anchorEl={addAnchorEl}
					open={addOpen}
					setOpen={setAddOpen}
					setAnchorEl={setAddAnchorEl}
					handlePopperClose={() => {
						setAddAnchorEl(null);
						setAddOpen(false);
					}}
				>
					<Box className='kr-decline-section'>
						<Box className='kr-decline-head' display='flex'>
							<Box className='kr-contributor-people'>
								<UserAvatarGroup
									contributorDetails={[{ ...expandContributor }]}
									avatarClassName=''
									isButtonVisible={false}
									isButtonDisable={true}
									avatarGroupClassName='contributor-user-avatar'
								/>
								<Box className='contributor-people-info'>
									<Typography variant='h4'>
										{expandContributor.fullName
											? expandContributor.fullName
											: `${expandContributor?.firstName} ${expandContributor?.lastName}`}
									</Typography>
									<Typography variant='body2'>{expandContributor?.designation}</Typography>
								</Box>
							</Box>
							<Box className='kr-decline-head-right'>
								<List component='ul'>
									<ListItem>
										<Typography variant='body1'>
											{getMonthDate(expandContributor?.dueDate || objectiveEndDate)}
										</Typography>
									</ListItem>
									<ListItem className='edit-row'>
										<OKRButton
											disabled={false}
											icon={<EditIcon />}
											handleClick={(event: any) => onEditContributor(event, expandContributor, 'Edit')}
										/>
									</ListItem>
									<ListItem>
										<OKRButton
											disabled={false}
											icon={<DeleteIcon />}
											handleClick={(event: any) => onDeleteContributor(event, expandContributor, 'Delete')}
										/>
									</ListItem>
								</List>
							</Box>
						</Box>
						{expandContributor?.assignmentTypeId && expandContributor.assignmentTypeId === 2 ? (
							<Box className='kr-field-row'>
								<FormLabel component='legend'>{t('objective')}</FormLabel>
								<Typography>{expandContributor?.objectiveName || objectiveDetail?.objectiveName || ''}</Typography>
							</Box>
						) : goalTypeId !== 1 ? (
							<></>
						) : (
							<Box className='kr-field-row'>
								<FormLabel component='legend'>{t('objective')}</FormLabel>
								<Typography>{expandContributor?.objectiveName || objectiveDetail?.objectiveName || ''}</Typography>
							</Box>
						)}
						<Box className='kr-field-row'>
							<FormLabel component='legend'>{t('keyResult')}</FormLabel>
							<Typography>
								{expandContributor?.keyResult || keyData?.keyDescription || keyAttribute?.keyDescription || ''}
							</Typography>
						</Box>
						<Box className='kr-field-row'>
							<MetricDetail />
						</Box>
						{expandContributor?.krAssignerMessage ? (
							<Box className='kr-field-row'>
								<FormLabel component='legend'>{t('FeedbackMessageLabel')}</FormLabel>
								<Typography>{expandContributor?.krAssignerMessage || ''}</Typography>
							</Box>
						) : (
							<></>
						)}
					</Box>
				</OKRPopover>
			) : (
				<></>
			)} */}
		</Box>
	);
};
