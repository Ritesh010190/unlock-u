import React, { useEffect, useState } from 'react';
import clone from 'clone';
import DatePicker from '../../Common/DatePicker';
import { OKRButton } from '../common/GoalsButton';
import { BooleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../config/svg/MyGoalSvg';
import { getCurrencyIcon, getMonthDate } from '../../../config/utils';
import { UserAvatarGroup } from '../common/GoalsUserAvatarGroup';
import { Enums } from '../../../config/enums';
// import { AddIconSvg } from '../../../../config/svg/CommonSvg';

export const KrBecomeContributorDetail: React.FC<any> = (props) => {
	const {
		okr,
		goalList,
		okrMasterData,
		orphanKRData,
		setOrphanKRData,
		krAttrDateError,
		setIsAcceptKRFormUpdated,
		KRType,
		kr,
		t,
	} = props;
	const keyData = KRType === 'WithParent' ? clone(kr) : clone(okr);
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [selectedGoalData, setSelectedGoalData] = useState<any>(null);
	const filterGoal =
		goalList &&
		clone(goalList).filter(
			(goal: any) =>
				goal.goalStatusId === Enums.GOAL_STATUS_PUBLIC && goal.assignmentTypeId !== Enums.ONE && !goal.isPrivate
		);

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
				metricDescription: selectedMetric && selectedMetric?.description ? selectedMetric?.description : '',
				currencyName: selectedCurrencyDetail && selectedCurrencyDetail?.name ? selectedCurrencyDetail?.name : '',
			});
		}
		orphanKRData?.goalObjectiveId
			? setSelectedGoalData(filterGoal.map((item: any) => item.goalObjectiveId === orphanKRData.goalObjectiveId))
			: setSelectedGoalData(null);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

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
	const handleClickListItem = (event: any) => {
		setAnchorEl(event.currentTarget);
	};
	const handleMenuItemClick = (event: any, selectedGoal: any) => {
		if (selectedGoalData && selectedGoalData?.goalObjectiveId === selectedGoal?.goalObjectiveId) {
			setSelectedGoalData(null);
			setOrphanKRData({
				...orphanKRData,
				objectiveName: '',
				goalObjectiveId: Enums.ZERO,
				assignmentTypeId: Enums.ONE,
			});
		} else {
			setOrphanKRData({
				...orphanKRData,
				objectiveName: selectedGoal?.objectiveName || '',
				goalObjectiveId: selectedGoal?.goalObjectiveId || Enums.ZERO,
				assignmentTypeId: selectedGoal.assignmentTypeId || Enums.ONE,
			});
			setSelectedGoalData(selectedGoal);
		}
		setIsAcceptKRFormUpdated(true);
		setAnchorEl(null);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<div className='okr-drawer-content'>
			<div className='okr-drawer-content-inner'>
				<form
					className='okr-attributes-form kr-accept-attributes-form become-contributor-form'
					noValidate
					autoComplete='off'
				>
					<div className='kr-field-row kr-assign-type'>
						<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1'>{t('KRAssignmentType')}</label>
						<div className='button-group kr-btn-group'>
							<OKRButton key={'type'} text={'Standalone'} />
							<OKRButton key={'type'} text={'With Parent Objective'} />
						</div>
					</div>

					<div className='kr-field-row'>
						<div className='kr-text-field'>
							<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1'>Objective</label>
							<textarea className='kr-text-field' value='' rows={2} aria-label='Objective' readOnly />
						</div>
					</div>

					<div className='kr-field-row'>
						<div className='kr-text-field'>
							<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1'>Key Result</label>
							<textarea className='kr-text-field' value='' rows={2} aria-label='key result' readOnly />
						</div>
					</div>
					<div className='kr-field-row date-settings'>
						<DatePicker
							id={'kr-contributor-start-date'}
							value='03/23/2019'
							name={''}
							disablePast={false}
							showLabel={false}
							minDate={new Date()}
							maxDate={new Date()}
							format='MMM d, yyyy'
							open={openCalender}
							module='key-attribute'
						/>
						<DatePicker
							id={'kr-contributor-due-date'}
							value='03/26/2019'
							name={''}
							disablePast={false}
							showLabel={true}
							minDate={new Date()}
							maxDate={new Date()}
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							open={openCalender}
							module='key-attribute'
						/>
					</div>
					<div className='kr-field-row kr-measure-unit'>
						<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1'>How will you measure progress?</label>
						<div className='flex'>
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
								text={orphanKRData?.metricDescription || ''}
								disabled={true}
							/>
							{/*orphanKRData && (orphanKRData?.metricName === 'NoUnits' || orphanKRData?.metricName === 'Boolean') ? (
								<></>
							) : ( */}
							<div className='kr-metrics-fileds'>
								<div className='kr-metrics-fileds-inner'>
									<div className='current-value'>
										<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1' htmlFor='start-value'>
											Current
										</label>
										{krAttrDateError.type === 'startValue' && krAttrDateError?.error && (
											<span className='field-error'>{krAttrDateError.helperText}</span>
										)}
										<div className='input-with-icon'>
											{orphanKRData?.metricName === 'Percentage' ? (
												<PercentageIcon />
											) : orphanKRData?.metricName === 'Numbers' ? (
												<NumbersIcon />
											) : (
												getCurrencyIcon(orphanKRData?.currencyName ? orphanKRData.currencyName : 'Dollar')
											)}
											<input
												type='text'
												value={orphanKRData.startValue || '0'}
												onChange={(event: any) => {
													event.preventDefault();
													event.stopPropagation();
													const { value } = event?.target;
													setOrphanKRData({ ...orphanKRData, startValue: checkNumber(value) });
													setIsAcceptKRFormUpdated(true);
												}}
												className='current-value'
												id='start-value'
												placeholder='0'
												maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
											/>
										</div>
									</div>
									<span className='matrics-field-seprator'>{'/'}</span>
									<div className='target-value'>
										<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1' htmlFor='target-value'>
											Target
										</label>
										{krAttrDateError.type === 'targetValue' && krAttrDateError?.error && (
											<span className='field-error'>{krAttrDateError.helperText}</span>
										)}
										<div className='input-with-icon'>
											{orphanKRData?.metricName === 'Percentage' ? (
												<PercentageIcon />
											) : orphanKRData?.metricName === 'Numbers' ? (
												<NumbersIcon />
											) : (
												getCurrencyIcon(orphanKRData?.currencyName ? orphanKRData.currencyName : 'Dollar')
											)}
											<input
												type='text'
												value={orphanKRData.targetValue || '0'}
												onChange={(event: any) => {
													event.preventDefault();
													event.stopPropagation();
													const { value } = event?.target;
													setOrphanKRData({ ...orphanKRData, targetValue: checkNumber(value) });
													setIsAcceptKRFormUpdated(true);
												}}
												className='target-value'
												id='target-value'
												placeholder='0'
												maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
											/>
										</div>
									</div>
								</div>
							</div>
							{/*})*/}
						</div>
					</div>
					<div className='kr-field-row'>
						<div className='kr-text-field'>
							<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1'>Message</label>
							<textarea className='kr-text-field' value='' rows={2} aria-label='Message' readOnly />
						</div>
					</div>

					<div className='kr-field-row add-objective-dropdown'>
						<label className='block text-okr-h6 font-bold text-okr-secondary1 mb-1'>Would you like to move this Key Result in an existing Objective</label>
						<ul aria-label='Device settings' className='add-objective-select' onClick={handleClickListItem}>
							{selectedGoalData === null ? (
								<li className='choose-txt'>
									<p>{'Choose an Objective to add this Key Result...'}</p>
								</li>
							) : (
								<li aria-haspopup='true' className='add-objective-select-list'>
									<div className='kr-add-objective-left'>
										<div className='obj-head-title'>
											<h4>{selectedGoalData?.objectiveName || ''}</h4>
										</div>
										<div className='kr-short-info'>
											<OKRButton
												className='btn-grey-border'
												text={`${
													selectedGoalData.myGoalsDetails ? selectedGoalData.myGoalsDetails.length : ''
												} Key Result`}
											/>
											<p className='body2'>
												{getMonthDate(selectedGoalData.dueDate)}, Cycle: {selectedGoalData.dueCycle}
											</p>
										</div>
									</div>
									<div className='kr-add-objective-right'>
										<div>
											<UserAvatarGroup
												contributorDetails={
													selectedGoalData.contributors && selectedGoalData.contributors.length
														? selectedGoalData.contributors.filter(
																(item: any) => item.krStatusId === Enums.KR_STATUS_ACCEPTED
														  )
														: []
												}
												avatarClassName='contributor-people-img'
												isButtonVisible={false}
												isButtonDisable={true}
												avatarGroupClassName='contributor-user-avatar'
												loginUserAvatar={selectedGoalData}
												max={3}
											/>
										</div>
									</div>
								</li>
							)}
						</ul>
						{Boolean(anchorEl) && (
							<div className='kr-menu-root' onClick={handleClose}>
								<div role='menuitem' className='kr-add-objective kr-add-existing-objective'>
									<div role='menu' className='kr-add-objective-wrap-list'>
										{filterGoal &&
											filterGoal.map((item: any, index: any) => (
												<div
													role='menuitem'
													className={item?.goalObjectiveId === selectedGoalData?.goalObjectiveId ? 'selected' : ''}
													key={item}
													onClick={(event: any) => handleMenuItemClick(event, item)}
												>
													<div className='kr-add-objective-left'>
														<div className='obj-head-title'>
															<h4>{item.objectiveName}</h4>
														</div>
														<div className='kr-short-info'>
															<OKRButton
																className='btn-grey-border'
																text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
															/>
															<p className='body2'>
																{getMonthDate(item.dueDate)}, Cycle: {item.dueCycle}
															</p>
														</div>
													</div>
													<div className='kr-add-objective-right'>
														<div>
															<UserAvatarGroup
																contributorDetails={item.contributors}
																avatarClassName='contributor-people-img'
																isButtonVisible={false}
																isButtonDisable={true}
																avatarGroupClassName='contributor-user-avatar'
																loginUserAvatar={item}
																max={3}
															/>
														</div>
													</div>
												</div>
											))}
									</div>
									{/* Date-25-02-2020 - Currently Not in scope */}
									{/* <MenuList>
											<MenuItem disabled className='create-new-object select-create-new-object'>
												<OKRButton
													className='create-obj-btn'
													icon={<AddIconSvg />}
													text={'Create New Objective to associate with.'}
													title={'Align with Goal or Create new'}
												/>
											</MenuItem>
										</MenuList> */}
								</div>
							</div>
						)}
						<p className='add-objective-short-des'>If you are not sure leave it as is.</p>
					</div>
				</form>
			</div>
		</div>
	);
};
