import React, { Fragment, useState } from 'react';
import clone from 'clone';
import {
	Box,
	FormLabel,
	ListItemAvatar,
	TextField,
	Select,
	Divider,
	MenuItem,
	Typography,
	MenuList,
} from '@material-ui/core';
import DatePicker from '../../../Common/DatePicker';
import { OKRButton } from '../../../Common/OKRButton';
import { PercentageIcon } from '../../../../config/svg/MyGoalSvg';

import { getMonthDate } from '../../../../config/utils';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { Enums } from '../../../../config/enums';
import { AddIconSvg } from '../../../../config/svg/CommonSvg';

export const KrAcceptAttributeDetail: React.FC<any> = (props) => {
	const { okr, goalList, durationCycleDetail } = props;
	const keyData = clone(okr);
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [krAttrDateError, setKRAttrDateError] = useState<any>({
		error: '',
		helperText: '',
	});
	const filterGoal =
		goalList &&
		clone(goalList).filter(
			(goal: any) =>
				(goal.krStatusId !== Enums.KR_STATUS_DECLINED || goal.krStatusId !== Enums.KR_STATUS_PENDING) &&
				goal.assignmentTypeId !== 1
		);

	console.log(filterGoal);
	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-accept-attributes-form' noValidate autoComplete='off'>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value={keyData?.keyDescription}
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
							value={keyData?.startDate}
							handleDateChange={(date: any) => {
								setOpenCalender(false);
							}}
							name={''}
							showLabel={false}
							minDate='Mar 31'
							maxDate='Oct 29'
							error={krAttrDateError?.error || ''}
							helperText={krAttrDateError?.helperText || ''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(details: any) => {
								setOpenCalender(false);
							}}
							module='key-attribute'
						/>
						<DatePicker
							id={'kr-contributor-due-date'}
							value={keyData.dueDate}
							handleDateChange={(date: any) => {
								setOpenCalender(false);
							}}
							name={''}
							showLabel={true}
							minDate='Mar 5'
							maxDate='Mar 8'
							error={''}
							helperText={''}
							format='MMM d, yyyy'
							open={openCalender}
							disableToolbar={false}
							durationCycleDetail={durationCycleDetail}
							handleEndOfMonthDateSelection={(details: any) => {
								setOpenCalender(false);
							}}
							module='key-attribute'
						/>
					</Box>
					<Box className='kr-field-row kr-measure-unit'>
						<FormLabel component='legend'>How will you measure progress?</FormLabel>
						<Box display='flex'>
							<OKRButton className={`measure-btn active`} icon={<PercentageIcon />} text='Percentage' disabled={true} />
							<Box className='kr-metrics-fileds'>
								<Box className='kr-metrics-fileds-wrap'>
									<TextField
										value={keyData.currentValue || ''}
										className='current-value'
										label='Current'
										placeholder='0'
										fullWidth
									/>
									<Box className='matrics-field-seprator' component='span'>
										{'/'}
									</Box>
									<TextField
										value={keyData.targetValue || ''}
										className='target-value'
										label='Target'
										placeholder='0'
										fullWidth
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value=''
							multiline
							rows={2}
							label='Message'
							InputProps={{ 'aria-label': 'Message', disableUnderline: true }}
							fullWidth
						/>
					</Box>

					<Box className='kr-field-row add-objective-dropdown'>
						<FormLabel component='legend'>Would you like to move this Key Result in an existing Objective</FormLabel>
						<Select labelId='label' id='select' value={0} className='add-objective-select'>
							<MenuItem value={0} className='select-default'>
								{'Choose an Objective to add this Key Result...'}
							</MenuItem>
							<MenuItem className='kr-add-objective kr-add-existing-objective'>
								<MenuList className='kr-add-objective-wrap-list'>
									{filterGoal &&
										filterGoal.map((item: any) => {
											return (
												<MenuItem className='' value={item.goalObjectiveId}>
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
																contributorDetails={keyData.contributors}
																avatarClassName='contributor-people-img'
																isButtonVisible={false}
																isButtonDisable={true}
																avatarGroupClassName='contributor-user-avatar'
																loginUserAvatar={item}
															/>
														</ListItemAvatar>
													</Box>
												</MenuItem>
											);
										})}
								</MenuList>

								<MenuList>
									<MenuItem className='create-new-object'>
										<OKRButton
											className='create-obj-btn'
											icon={<AddIconSvg />}
											text={'Create New Objective to associate with.'}
											title={'Align with Goal or Create new'}
										/>
									</MenuItem>
								</MenuList>
							</MenuItem>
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
