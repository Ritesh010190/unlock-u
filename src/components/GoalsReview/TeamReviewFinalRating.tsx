import React, { useEffect, useState } from 'react';
import { Avatar, Box, ClickAwayListener, FormLabel, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';
import { AcceptIcon, BottomArrowIcon, FinalRatingIcon2, SalaryIcon } from '../../config/svg/CommonSvgIcon';
import { OKRButton } from '../Common/OKRButton';
import { RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';
import ReactDateRangePicker from 'react-daterange-picker';
import { Enums } from '../../config/enums';
import { NoUnitsIcon } from '../../config/svg/MyGoalSvg';
import { DesignationIcon } from '../../config/svg/CommonSvg';

export const TeamReviewFinalRating: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [openFinalRating, setOpenFinalRating] = useState<Boolean>(false);

	const minDateValue = new Date();
	minDateValue.setMonth(minDateValue.getMonth() - 18);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 12);

	const handleRatingDropdown = () => {
		setOpenFinalRating((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenFinalRating(false);
	};

	const { chartData } = props;
	const columnWithGroupedChartData = {
		credits: {
			enabled: false,
		},
		chart: {
			plotBackgroundColor: null,
			plotBorderWidth: 0,
			plotShadow: false,
			margin: [0, 0, 0, 0], // top, right, bottom, left
			height: '90',
		},
		title: {
			text: '10%',
			align: 'center',
			verticalAlign: 'middle',
			y: 35,
			style: {
				fontWeight: 'bold',
				fontSize: '28px',
				fontFamily: 'Lato',
				color: '#292929',
			},
		},
		tooltip: {
			pointFormat: '{series.name}: <b>{point.percentage:.1f}%</b>',
		},
		accessibility: {
			point: {
				valueSuffix: '%',
			},
		},
		plotOptions: {
			pie: {
				// dataLabels: {
				// 	enabled: true,
				// 	distance: -50,
				// 	style: {
				// 		fontWeight: 'bold',
				// 		color: 'white',
				// 	},
				// },
				startAngle: -102,
				endAngle: 102,
				center: ['50%', '100%'],
				size: '230%',
			},
		},
		series: [
			{
				type: 'pie',
				name: 'Check-in Coverage',
				innerSize: '80%',
				enableMouseTracking: false,
				data: [
					{
						name: '',
						y: chartData?.checkInCompletionCount,
						color: '#0CBC74',
						dataLabels: {
							enabled: false,
						},
					},
					{
						name: 'Other',
						y: chartData?.totalWeekCount - chartData?.checkInCompletionCount,
						color: '#D5DAE1',
						dataLabels: {
							enabled: false,
						},
					},
				],
			},
		],
	};

	return (
		<Box className='final-ratings-card full-rectangular-card'>
			<Box className='final-ratings-head'>
				<Box className='final-ratings-head-left'>
					<Typography variant='h4' className='font-weight-normal'>
						{t('finalRatings')}
					</Typography>
					<Typography variant='subtitle2' className='subtitle3'>
						{t('comprehensiveRatingText')}
					</Typography>
				</Box>
				<Box className='final-ratings-head-right'></Box>
			</Box>
			<Box className='user-final-review-info-box'>
				<Box className='user-info v-center'>
					<Box className='user-img'>
						<Avatar className='avatar-default'>RS</Avatar>
					</Box>
					<Box className='user-info-details'>
						<Typography variant='h4'>Ritesh Shrivastava</Typography>
						<Typography variant='subtitle2'>Frontend Developer</Typography>
					</Box>
				</Box>
				<Box className='user-final-review-info-row'>
					<Box className='user-final-review-info-col'>
						<Box className='pie-chart'>
							<HighchartsReact highcharts={Highcharts} options={columnWithGroupedChartData} />
						</Box>
					</Box>
					<Box className='user-final-review-info-col'>
						<Box className='select-rating-box'>
							<Box className='final-rating-label'>
								<FinalRatingIcon2 />
								<Typography>
									{t('ratingLabel')}
									<i style={{ color: 'red' }}>*</i>
								</Typography>
							</Box>
							<Box className='final-rating-select-box helperText-bottom'>
								<Box className={`ques-type-selection custom-type-dropdown-top`}>
									<OKRButton
										//disabled={formDisabled}
										className={`dropdown-button button-placeholder`}
										text={'-- Select --'}
										icon={<BottomArrowIcon />}
										handleClick={() => handleRatingDropdown()}
									/>
									<Typography variant='body2'>Calculated based on score</Typography>
									{openFinalRating && (
										<ClickAwayListener onClickAway={handleRatingClickAway}>
											<Box className='ques-type-dropdown'>
												<List component='div' disablePadding>
													<ListItem component='div' className={'active'}>
														<Typography>Rating 1</Typography>
													</ListItem>
													<ListItem component='div'>
														<Typography>Rating 2</Typography>
													</ListItem>
												</List>
											</Box>
										</ClickAwayListener>
									)}
								</Box>
							</Box>
						</Box>
						<Box className='final-rating-eligible-box'>
							<Box className='final-rating-label'>
								<SalaryIcon />
								<Typography>
									{t('eligibleForSalaryIncrement')}
									<i style={{ color: 'red' }}>*</i>
								</Typography>
							</Box>
							<Box className='setting-box-list'>
								<OKRButton
									className={`setting-box active`}
									icon={<AcceptIcon />}
									text={t('yesLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 1)}
								/>
								<OKRButton
									className={`setting-box`}
									icon={<NoUnitsIcon />}
									text={t('noLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 2)}
								/>
							</Box>
						</Box>
					</Box>
					<Box className='user-final-review-info-col'>
						<Box className={'final-rating-one-on-one-field helperText-bottom'}>
							<FormLabel id='one-on-one-duration' component='legend' className='form-label-required'>
								<RequestOneOnOneIcon2 />
								{t('requestOnetoOne')} <i style={{ color: 'red' }}>*</i>
							</FormLabel>
							<Box className='calendar-start-end-fields'>
								{/* <ReactDateRangePicker
									type={'joiningDate'}
									startDateValue={null}
									minimumDate={minDateValue}
									maximumDate={maxDateValue}
									handleDateSelection={(range: any, start: any, end: any) => {
										handleEditTieFrameDateRangeSelection && handleEditTieFrameDateRangeSelection(range, start, end);
									}}
									isDateRangeTextFieldVisible={true}
									isOnlyDueDateVisible={false}
									allCycleDetails={[]}
									isCycleVisible={false}
									isEndOfMonthVisible={false}
									numberOfCalendars={Enums.ONE}
									selectionType={'single'}
									selectedDateRange={null}
									setSelectedDateRange={() => {}}
									placeholderText={t('selectDateLabel')}
									isDatePickerDisable={false}
								/> */}
							</Box>
							<Typography variant='body2'>Review discussion date with employee</Typography>
						</Box>
						<Box className='final-rating-eligible-box'>
							<Box className='final-rating-label'>
								<DesignationIcon />
								<Typography>
									{t('eligibleForPromotion')}
									<i style={{ color: 'red' }}>*</i>
								</Typography>
							</Box>
							<Box className='setting-box-list'>
								<OKRButton
									className={`setting-box active`}
									icon={<AcceptIcon />}
									text={t('yesLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 1)}
								/>
								<OKRButton
									className={`setting-box`}
									icon={<NoUnitsIcon />}
									text={t('noLabel')}
									//disabled={handleSOProgressCheckDisabled()}
									//handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 2)}
								/>
							</Box>
						</Box>
					</Box>
					<Box className='user-final-review-info-col'></Box>
				</Box>
			</Box>
			{/* <Box className='so-setting-card-row'>
				<Box className='so-setting-card-col so-creator-col'>
					<Typography variant='h5' className='font-weight-normal'>
						{t('addCreatorSoLabel')}
					</Typography>
					<Box className='creator-info'>
						{selectedUser && selectedUser.length ? (
							<Box className='user-info'>
								<Box className='user-img'>
									<Tooltip arrow title={`${selectedUser[0]?.firstName} ${selectedUser[0]?.lastName}`}>
										{selectedUser[0]?.imagePath && selectedUser[0]?.imagePath.trim() !== '' ? (
											<Avatar className='avatar-default' src={selectedUser[0].imagePath} />
										) : selectedUser[0].firstName ? (
											<Avatar className='avatar-default'>{getUserName(selectedUser[0])}</Avatar>
										) : (
											<></>
										)}
									</Tooltip>
								</Box>
							</Box>
						) : (
							<UserCirclePlaceholderIcon />
						)}
						<OKRButton
							id='add-creator'
							className='add-btn2'
							icon={<AddIconSvg />}
							disabled={!initialSoSettings?.isSofeature}
							handleClick={handleAddCreatorClick}
						/>
						{addCreatorOpen && (
							<SearchUserPopover
								{...props}
								addContributorAnchorEl={addCreatorAnchorEl}
								addContributorOpen={addCreatorOpen}
								setAddContributorOpen={setAddCreatorOpen}
								setAddContributorAnchorEl={setAddCreatorAnchorEl}
								isCustomStyle={customStyle}
								onSelectedUser={onSelectedUser}
								handleSearchUserInputChange={handleSearchUserInputChange}
								popperAddClassName={'user-quick-search-popover check-ins-quick-search'}
								customId={'role-card-src-field'}
								isOwnerSearch={true}
							/>
						)}
					</Box>
					<Typography variant='subtitle1'>{t('addCreatorSoNotes')}</Typography>
				</Box>
				<Box className='so-setting-card-col'>
					<Typography variant='h5' className='font-weight-normal'>
						{t('visibiltySoSettingLabel')}
					</Typography>
					<Box className='setting-box-list'>
						<OKRButton
							className={`setting-box ${initialSoSettings?.soVisibilityTypeId === Enums.ONE ? 'active' : ''}`}
							icon={<NoUnitsIcon />}
							text={'None'}
							disabled={!initialSoSettings?.isSofeature}
							handleClick={(event) => handleChangeSoVisibilityForUser(event, 'soVisibilityTypeId', 1)}
						/>
						<OKRButton
							className={`setting-box ${initialSoSettings?.soVisibilityTypeId === Enums.TWO ? 'active' : ''}`}
							icon={<TeamIcon />}
							text={'All Users'}
							disabled={!initialSoSettings?.isSofeature}
							handleClick={(event) => handleChangeSoVisibilityForUser(event, 'soVisibilityTypeId', 2)}
						/>
						<OKRButton
							className={`setting-box ${initialSoSettings?.soVisibilityTypeId === Enums.THREE ? 'active' : ''}`}
							icon={<UserIcon />}
							text={'Specific Users'}
							disabled={!initialSoSettings?.isSofeature}
							handleClick={(event) => handleChangeSoVisibilityForUser(event, 'soVisibilityTypeId', 3)}
						/>
					</Box>
					{initialSoSettings?.soVisibilityTypeId === Enums.THREE ? (
						<UserAvatarGroup
							{...props}
							assignedUserDetails={
								includedUseList && includedUseList?.selectedUser && includedUseList?.selectedUser.length > 0
									? includedUseList?.selectedUser.map((item: any) => item)
									: []
							}
							isUserPlaceholder={true}
							subTitle={' '}
							helpText={' '}
							max={6}
							handleAddUserClick={handleAddUserClick}
							// handleAddUserClick={handleExcludeUserClick}
							isOnHoverVisible={false}
							isUserAvatarClick={true}
							handleUserAvatarClick={handleUserAvatarClick}
							isDisabled={!initialSoSettings?.isSofeature}
						/>
					) : (
						<></>
					)}
					{openUserDrawer && openUserDrawer?.open && (
						<MainDrawer
							open={openUserDrawer?.open || false}
							loader={loader}
							transitionDuration={{ enter: 500, exit: 1000 }}
							headerTitle={
								openUserDrawer?.type === 'viewSoVisibilitySpecificUsers' ? 'Selected Users' : t('addUserLabel')
							}
							children={
								<Box className='drawer-inner-content'>
									{openUserDrawer?.type === 'SoVisibilitySpecificUsers' ||
									openUserDrawer?.type === 'viewSoVisibilitySpecificUsers' ? (
										<SoAddUserDrawer
											settingType={'soVisibility'}
											type={openUserDrawer?.type || ''}
											selectedUserDetails={openUserDrawer?.selectedUserDetails}
											includedUseList={includedUseList}
											setIncludedUseList={setIncludedUseList}
											localArrList={localArrList}
											setLocalArrList={setLocalArrList}
											setLoader={setLoader}
											isEdited={isSoUsersEdited}
											setIsEdited={setIsSoUsersEdited}
											isSoVisibilitySpecificUserSelected={true}
										/>
									) : (
										<></>
									)}
								</Box>
							}
							saveButtonText={t('saveBtn')}
							rightCloseBtn={false}
							drawerClassName={'main-drawer-panel '}
							isSaveButtonVisible={openUserDrawer?.type !== 'viewSoVisibilitySpecificUsers' ? true : false}
							handleDrawerClose={(event: any) => handleDrawerClose(event, 'cancel')}
							handleSaveClick={(event: any) => handleDrawerClose(event, 'include')}
							handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
						/>
					)}
				</Box>
			</Box>
			<Box className='so-setting-card-separator'></Box>
			<Box className='progress-setting-area'>
				<Box className='so-setting-head'>
					<Typography variant='h4' className='font-weight-normal'>
						{t('progress')}
					</Typography>
				</Box>
				<Box className='so-setting-switch'>
					<FormControlLabel
						control={
							<Switch
								disabled={!initialSoSettings?.isSofeature}
								name='Set Strategic Objective'
								checked={initialSoSettings?.calculationTechniqueTypeId === Enums.ZERO ? false : true}
								onChange={(event) =>
									handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', event?.target?.checked ? 1 : 0)
								}
							/>
						}
						label={t('setProgressLabel')}
						labelPlacement='end'
						className='toggle-label'
					/>
				</Box>
				<Box className='so-setting-card-row'>
					<Box className='so-setting-card-col so-creator-col'>
						<Box className='setting-box-list'>
							<OKRButton
								className={`setting-box ${initialSoSettings?.calculationTechniqueTypeId === Enums.ONE ? 'active' : ''}`}
								icon={<AutoRollUp />}
								text={'Auto Roll-up'}
								disabled={handleSOProgressCheckDisabled()}
								handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 1)}
							/>
							<OKRButton
								className={`setting-box ${initialSoSettings?.calculationTechniqueTypeId === Enums.TWO ? 'active' : ''}`}
								icon={<ManualUpdate />}
								text={'Manual Update'}
								disabled={handleSOProgressCheckDisabled()}
								handleClick={(event) => handleChangeSoProgressForUser(event, 'calculationTechniqueTypeId', 2)}
							/>
						</Box>
					</Box>
					<Box className='so-setting-card-col'>
						<Typography variant='h5' className='font-weight-normal'>
							{t('visibiltyProgresLabel')}
						</Typography>
						<Box className='setting-box-list'>
							<OKRButton
								className={`setting-box ${initialSoSettings?.progressVisibilityTypeId === Enums.ONE ? 'active' : ''}`}
								icon={<NoUnitsIcon />}
								text={'None'}
								disabled={!initialSoSettings?.isSofeature}
								handleClick={(event) => handleChangeSoVisibilityProgressForUser(event, 'progressVisibilityTypeId', 1)}
							/>
							<OKRButton
								className={`setting-box  ${initialSoSettings?.progressVisibilityTypeId === Enums.TWO ? 'active' : ''}`}
								icon={<TeamIcon />}
								text={'All Users'}
								disabled={
									!initialSoSettings?.isSofeature ||
									initialSoSettings?.soVisibilityTypeId === Enums.THREE ||
									initialSoSettings?.soVisibilityTypeId === Enums.ONE
								}
								handleClick={(event) => handleChangeSoVisibilityProgressForUser(event, 'progressVisibilityTypeId', 2)}
							/>
							<OKRButton
								className={`setting-box  ${
									initialSoSettings?.progressVisibilityTypeId === Enums.THREE ? 'active' : ''
								}`}
								icon={<UserIcon />}
								text={'Specific Users'}
								disabled={!initialSoSettings?.isSofeature || initialSoSettings?.soVisibilityTypeId === Enums.ONE}
								handleClick={(event) => handleChangeSoVisibilityProgressForUser(event, 'progressVisibilityTypeId', 3)}
							/>
						</Box>

						{initialSoSettings?.progressVisibilityTypeId === Enums.THREE ? (
							<UserAvatarGroup
								{...props}
								assignedUserDetails={
									includedProgressUseList &&
									includedProgressUseList?.selectedUser &&
									includedProgressUseList?.selectedUser.length > 0
										? includedProgressUseList?.selectedUser.map((item: any) => item)
										: []
								}
								isUserPlaceholder={true}
								subTitle={' '}
								helpText={' '}
								max={6}
								handleAddUserClick={handleAddProgressUserClick}
								isOnHoverVisible={false}
								isUserAvatarClick={true}
								handleUserAvatarClick={handleProgressUserAvatarClick}
								isDisabled={!initialSoSettings?.isSofeature || initialSoSettings?.soVisibilityTypeId === Enums.THREE}
							/>
						) : (
							<></>
						)}
						{openProgressUserDrawer && openProgressUserDrawer?.open && (
							<MainDrawer
								open={openProgressUserDrawer?.open || false}
								loader={loader}
								transitionDuration={{ enter: 500, exit: 1000 }}
								headerTitle={
									openProgressUserDrawer?.type === 'viewProgressVisibilitySpecificUsers'
										? 'Selected Users'
										: t('addUserLabel')
								}
								children={
									<Box className='drawer-inner-content'>
										{openProgressUserDrawer?.type === 'progressVisibilitySpecificUsers' ||
										openProgressUserDrawer?.type === 'viewProgressVisibilitySpecificUsers' ? (
											<SoAddUserDrawer
												settingType={'progressVisibility'}
												type={openProgressUserDrawer?.type || ''}
												selectedUserDetails={openProgressUserDrawer?.selectedUserDetails}
												includedUseList={includedProgressUseList}
												setIncludedUseList={setIncludedProgressUseList}
												localArrList={localArrProgressList}
												setLocalArrList={setLocalArrProgressArrList}
												setLoader={setLoader}
												isEdited={isProgressUsersEdited}
												setIsEdited={setIsProgressUsersEdited}
												isSoVisibilitySpecificUserSelected={
													initialSoSettings?.soVisibilityTypeId === Enums.THREE ? false : true
												}
											/>
										) : (
											<></>
										)}
									</Box>
								}
								saveButtonText={t('saveBtn')}
								rightCloseBtn={false}
								drawerClassName={'main-drawer-panel '}
								isSaveButtonVisible={
									openProgressUserDrawer?.type !== 'viewProgressVisibilitySpecificUsers'
										? initialSoSettings?.soVisibilityTypeId === Enums.THREE
											? false
											: true
										: false
								}
								handleDrawerClose={(event: any) => handleProgressDrawerClose(event, 'cancel')}
								handleSaveClick={(event: any) => handleProgressDrawerClose(event, 'include')}
								handleCancelClick={(event: any) => handleProgressDrawerClose(event, 'cancel')}
							/>
						)}
					</Box>
				</Box>
			</Box>
			<Box className='so-setting-card-actions'>
				<Box className='so-setting-card-actions-left'></Box>
				<Box className='so-setting-card-actions-right'>
					<OKRButton className='btn-link' text={t('resetLabel')} handleClick={handleResetSoSettingsForUser} />
					<OKRButton className='btn-primary' text={t('saveBtn')} handleClick={handleSaveSoSettingsForUser} />
				</Box>
			</Box> */}
		</Box>
	);
};
