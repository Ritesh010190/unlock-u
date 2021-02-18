import React, { Fragment, useState } from 'react';
import clone from 'clone';
import {
	Box,
	FormLabel,
	List,
	ListItem,
	ListItemAvatar,
	TextField,
	ListItemText,
	Select,
	Divider,
	MenuItem,
} from '@material-ui/core';
import DatePicker from '../../../Common/DatePicker';
import { OKRButton } from '../../../Common/OKRButton';
import { PercentageIcon } from '../../../../config/svg/MyGoalSvg';

import { getMonthDate } from '../../../../config/utils';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import { Enums } from '../../../../config/enums';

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
					<Box>
						<Select labelId='label' id='select' value={0}>
							<MenuItem value={0}>{'Choose an objective to add with this key result'}</MenuItem>
							{filterGoal &&
								filterGoal.map((item: any) => {
									return (
										<MenuItem value={item.goalObjectiveId}>
											<ListItem alignItems='flex-start'>
												<ListItemText
													primary={item.objectiveName}
													secondary={
														<React.Fragment>
															{
																<Fragment>
																	<OKRButton
																		className=''
																		text={`${item.myGoalsDetails ? item.myGoalsDetails.length : ''} Key Result`}
																	/>{' '}
																	{getMonthDate(item.dueDate)}
																	{item.dueCycle}
																</Fragment>
															}
														</React.Fragment>
													}
												/>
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
											</ListItem>
											<Divider variant='inset' component='li' />
										</MenuItem>
									);
								})}
						</Select>
					</Box>
				</form>
			</Box>
		</Box>
	);
};
