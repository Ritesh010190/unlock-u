import React, { useEffect, useState } from 'react';
import clone from 'clone';
import {
	Box,
	FormLabel,
	ListItemAvatar,
	TextField,
	Select,
	MenuItem,
	Typography,
	MenuList,
	InputAdornment,
	List,
	ListItem,
	ListItemText,
	Menu,
} from '@material-ui/core';
import DatePicker from '../../../Common/DatePicker';
import { OKRButton } from '../../../Common/OKRButton';
import { BooleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';

import { formatDate, getCurrencyIcon, getMonthDate } from '../../../../config/utils';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { Enums } from '../../../../config/enums';
import { AddIconSvg } from '../../../../config/svg/CommonSvg';
import { AnyAaaaRecord } from 'dns';
const options = [
	'Show some love to Material-UI',
	'Show all notification content',
	'Hide sensitive notification content',
	'Hide all notification content',
];
export const KrAcceptAttributeDetail: React.FC<any> = (props) => {
	const {
		okr,
		goalList,
		durationCycleDetail,
		okrMasterData,
		orphanKRData,
		setOrphanKRData,
		krAttrDateError,
		setKRAttrDateError,
		setIsAcceptKRFormUpdated,
	} = props;
	const keyData = clone(okr);
	const [openCalender, setOpenCalender] = useState<Boolean>(false);

	useEffect(() => {
		const { metricId } = keyData;
		if (metricId) {
			const { metricMasters } = okrMasterData;
			const selectedMetricId = metricId ? metricId : keyData?.metricId === 0 ? 5 : keyData?.metricId;
			const selectedCurrencyId = keyData?.currencyId ? keyData.currencyId : keyData?.currencyId;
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
			setOrphanKRData({
				...orphanKRData,
				metricName: selectedMetric && selectedMetric?.name ? selectedMetric?.name : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const filterGoal =
		goalList &&
		clone(goalList).filter(
			(goal: any) =>
				(goal.krStatusId !== Enums.KR_STATUS_DECLINED || goal.krStatusId !== Enums.KR_STATUS_PENDING) &&
				goal.assignmentTypeId !== 1
		);
	const checkNumber = (value: any) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (Boolean(keyData) && keyData.currencyId === 2) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				return parseFloat(!Boolean(value) ? 0 : value);
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
				return parseInt(!Boolean(value) ? 0 : value);
			}
		}
	};

	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [selectedIndex, setSelectedIndex] = useState<any>(null);

	const handleClickListItem = (event: any) => {
		setAnchorEl(event.currentTarget);
	};

	const handleMenuItemClick = (event: any, index: any) => {
		setSelectedIndex(index);
		setAnchorEl(null);
	};

	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-accept-attributes-form' noValidate autoComplete='off'>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value={orphanKRData?.keyDescription}
							onChange={(event: any) => {
								const { value } = event.target;
								setOrphanKRData({ ...orphanKRData, keyDescription: value });
								setIsAcceptKRFormUpdated(true);
							}}
							multiline
							rows={2}
							label='Key Result'
							InputProps={{ 'aria-label': 'key result', disableUnderline: true }}
							fullWidth
						/>
					</Box>
					<Box className='kr-field-row date-settings'>
						<DatePicker
							id={'kr-contributor-start-date'}
							value={orphanKRData?.startDate}
							handleDateChange={(date: any) => {
								setOpenCalender(false);
								setOrphanKRData({ ...orphanKRData, startDate: new Date(formatDate(date) || new Date()) });
								setKRAttrDateError({ error: '', helperText: '' });
								setIsAcceptKRFormUpdated(true);
							}}
							name={''}
							disablePast={false}
							showLabel={false}
							minDate={new Date(orphanKRData?.startDate || new Date())}
							maxDate={new Date(orphanKRData?.dueDate || new Date())}
							error={krAttrDateError?.error || ''}
							helperText={krAttrDateError?.helperText || ''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(detail: any) => {
								setOpenCalender(false);
								setOrphanKRData({
									...orphanKRData,
									startDate: new Date(formatDate(detail.endOfMonthDate) || new Date()),
								});
								setKRAttrDateError({ error: '', helperText: '' });
								setIsAcceptKRFormUpdated(true);
							}}
							module='key-attribute'
						/>
						<DatePicker
							id={'kr-contributor-due-date'}
							value={orphanKRData?.dueDate}
							handleDateChange={(date: any) => {
								setOpenCalender(false);
								setOrphanKRData({ ...orphanKRData, dueDate: new Date(formatDate(date) || new Date()) });
								setKRAttrDateError({ error: '', helperText: '' });
								setIsAcceptKRFormUpdated(true);
							}}
							name={''}
							disablePast={false}
							showLabel={true}
							minDate={new Date(orphanKRData?.startDate || new Date())}
							maxDate={new Date(orphanKRData?.dueDate || new Date())}
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(detail: any) => {
								setOpenCalender(false);
								setOrphanKRData({
									...orphanKRData,
									dueDate: new Date(formatDate(detail.endOfMonthDate) || new Date()),
								});
								setKRAttrDateError({ error: '', helperText: '' });
								setIsAcceptKRFormUpdated(true);
							}}
							module='key-attribute'
						/>
					</Box>
					<Box className='kr-field-row kr-measure-unit'>
						<FormLabel component='legend'>How will you measure progress?</FormLabel>
						<Box display='flex'>
							<OKRButton
								className={`measure-btn active`}
								icon={
									orphanKRData && orphanKRData?.metricName === 'Percentage' ? (
										<PercentageIcon />
									) : orphanKRData && orphanKRData?.metricName === 'Numbers' ? (
										<NumbersIcon />
									) : orphanKRData && orphanKRData?.metricName === 'Currency' ? (
										<CurrencyIcon />
									) : orphanKRData && orphanKRData?.metricName === 'Boolean' ? (
										<BooleanIcon />
									) : orphanKRData && orphanKRData?.metricName === 'NoUnits' ? (
										<NoUnitsIcon />
									) : (
										<></>
									)
								}
								text={orphanKRData?.metricName || ''}
								disabled={true}
							/>
							{orphanKRData && (orphanKRData?.metricName === 'NoUnits' || orphanKRData?.metricName === 'Boolean') ? (
								<></>
							) : (
								<Box className='kr-metrics-fileds'>
									<Box className='kr-metrics-fileds-wrap'>
										<TextField
											value={orphanKRData.currentValue || '0'}
											onChange={(event: any) => {
												event.preventDefault();
												event.stopPropagation();
												const { value } = event?.target;
												setOrphanKRData({ ...orphanKRData, currentValue: checkNumber(value) });
												setIsAcceptKRFormUpdated(true);
											}}
											className='current-value'
											label='Current'
											placeholder='0'
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
												startAdornment: (
													<InputAdornment position='start'>
														{orphanKRData?.metricName === 'Percentage' ? (
															<PercentageIcon />
														) : orphanKRData?.metricName === 'Numbers' ? (
															<NumbersIcon />
														) : (
															getCurrencyIcon(orphanKRData?.currencyName ? orphanKRData.currencyName : 'Dollar')
														)}
													</InputAdornment>
												),
											}}
										/>
										<Box className='matrics-field-seprator' component='span'>
											{'/'}
										</Box>
										<TextField
											value={orphanKRData.targetValue || '0'}
											onChange={(event: any) => {
												event.preventDefault();
												event.stopPropagation();
												const { value } = event?.target;
												setOrphanKRData({ ...orphanKRData, targetValue: checkNumber(value) });
												setIsAcceptKRFormUpdated(true);
											}}
											className='target-value'
											label='Target'
											placeholder='0'
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
											inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
											InputProps={{
												startAdornment: (
													<InputAdornment position='start'>
														{orphanKRData?.metricName === 'Percentage' ? (
															<PercentageIcon />
														) : orphanKRData?.metricName === 'Numbers' ? (
															<NumbersIcon />
														) : (
															getCurrencyIcon(orphanKRData?.currencyName ? orphanKRData.currencyName : 'Dollar')
														)}
													</InputAdornment>
												),
											}}
										/>
									</Box>
								</Box>
							)}
						</Box>
					</Box>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value={orphanKRData?.krAssigneeMessage}
							onChange={(event: any) => {
								const { value } = event.target;
								setOrphanKRData({ ...orphanKRData, krAssigneeMessage: value });
								setIsAcceptKRFormUpdated(true);
							}}
							multiline
							rows={2}
							label='Message'
							InputProps={{ 'aria-label': 'Message', disableUnderline: true }}
							fullWidth
						/>
					</Box>

					<Box className='kr-field-row add-objective-dropdown'>
						<FormLabel component='legend'>Would you like to move this Key Result in an existing Objective</FormLabel>
						<List component='nav' aria-label='Device settings' className='add-objective-select'>
							{selectedIndex === null && (
								<ListItem>
									<Typography onClick={handleClickListItem}>choose test</Typography>
								</ListItem>
							)}
							{filterGoal &&
								filterGoal.map((item: any, index: any) => {
									if (index === selectedIndex) {
										return (
											<ListItem
												button
												aria-haspopup='true'
												aria-controls='lock-menu'
												aria-label='when device is locked'
												onClick={handleClickListItem}
											>
												<Box className=''>
													{index}
													{selectedIndex}
													<Box className='kr-add-objective-left'>
														<Box className='obj-head-title'>
															<Typography variant='h4'>{item.objectiveName}</Typography>
														</Box>
														<Box className='kr-short-info'>
															<OKRButton
																className='btn-grey-border'
																text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
															/>
															<Typography variant='body2'>
																{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
															</Typography>
														</Box>
													</Box>
													<Box className='kr-add-objective-right'>
														<ListItemAvatar>
															<UserAvatarGroup
																contributorDetails={item.contributors}
																avatarClassName='contributor-people-img'
																isButtonVisible={false}
																isButtonDisable={true}
																avatarGroupClassName='contributor-user-avatar'
																loginUserAvatar={item}
																max={3}
															/>
														</ListItemAvatar>
													</Box>
												</Box>
											</ListItem>
										);
									}
								})}
						</List>
						<Menu id='lock-menu' anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
							<MenuItem className='kr-add-objective kr-add-existing-objective'>
								<MenuList className='kr-add-objective-wrap-list'>
									{filterGoal &&
										filterGoal.map((item: any, index: any) => {
											//	{options.map((option, index) => (
											return (
												<MenuItem
													className=''
													key={item}
													//disabled={index === 0}
													selected={index === selectedIndex}
													onClick={(event) => handleMenuItemClick(event, index)}
												>
													<MenuList className=''>
														<MenuItem className=''>
															<Box className='kr-add-objective-left'>
																<Box className='obj-head-title'>
																	<Typography variant='h4'>
																		{item.objectiveName}
																		{index}
																	</Typography>
																</Box>
																<Box className='kr-short-info'>
																	<OKRButton
																		className='btn-grey-border'
																		text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
																	/>
																	<Typography variant='body2'>
																		{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
																	</Typography>
																</Box>
															</Box>
															<Box className='kr-add-objective-right'>
																<ListItemAvatar>
																	<UserAvatarGroup
																		contributorDetails={item.contributors}
																		avatarClassName='contributor-people-img'
																		isButtonVisible={false}
																		isButtonDisable={true}
																		avatarGroupClassName='contributor-user-avatar'
																		loginUserAvatar={item}
																		max={3}
																	/>
																</ListItemAvatar>
															</Box>
														</MenuItem>
													</MenuList>
												</MenuItem>
											);
										})}
									<MenuItem disabled className='create-new-object select-create-new-object'>
										<OKRButton
											className='create-obj-btn'
											icon={<AddIconSvg />}
											text={'Create New Objective to associate with.'}
											title={'Align with Goal or Create new'}
										/>
									</MenuItem>
								</MenuList>
							</MenuItem>
						</Menu>

						<Select
							labelId='label'
							id='select'
							value={orphanKRData?.goalObjectiveId || 0}
							onChange={(event: React.ChangeEvent<{ value: unknown }>) => {
								setOrphanKRData({ ...orphanKRData, goalObjectiveId: event.target.value || 0 });
								setIsAcceptKRFormUpdated(true);
							}}
							className='add-objective-select'
						>
							<MenuItem value={0} className='select-default'>
								{'Choose an Objective to add this Key Result...'}
							</MenuItem>
							{/* <MenuItem className='kr-add-objective kr-add-existing-objective'>
								<MenuList className='kr-add-objective-wrap-list'> */}
							{filterGoal &&
								filterGoal.map((item: any) => {
									return (
										<MenuItem className='kr-add-objective kr-add-existing-objective' value={item.goalObjectiveId}>
											<MenuList className='kr-add-objective-wrap-list'>
												<MenuItem className=''>
													<Box className='kr-add-objective-left'>
														<Box className='obj-head-title'>
															<Typography variant='h4'>{item.objectiveName}</Typography>
														</Box>
														<Box className='kr-short-info'>
															<OKRButton
																className='btn-grey-border'
																text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
															/>
															<Typography variant='body2'>
																{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
															</Typography>
														</Box>
													</Box>
													<Box className='kr-add-objective-right'>
														<ListItemAvatar>
															<UserAvatarGroup
																contributorDetails={item.contributors}
																avatarClassName='contributor-people-img'
																isButtonVisible={false}
																isButtonDisable={true}
																avatarGroupClassName='contributor-user-avatar'
																loginUserAvatar={item}
																max={3}
															/>
														</ListItemAvatar>
													</Box>
												</MenuItem>
											</MenuList>
										</MenuItem>
									);
								})}
							{/* </MenuList> */}

							<MenuItem disabled className='create-new-object select-create-new-object'>
								<OKRButton
									className='create-obj-btn'
									icon={<AddIconSvg />}
									text={'Create New Objective to associate with.'}
									title={'Align with Goal or Create new'}
								/>
							</MenuItem>

							{/* </MenuItem> */}
						</Select>
						<Typography variant='body1' className='add-objective-short-des'>
							If you are not sure leave it as is.
						</Typography>
					</Box>
				</form>
			</Box>
		</Box>
	);
};
