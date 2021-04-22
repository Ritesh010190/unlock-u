import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import '../../../styles/alignmentMap.scss';
import calendarSmall from '../../../images/calendarSmall.svg';
import { IndividualSmallIcon, InfoIcon, KebabIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import cardLink from '../../images/cardLink.svg';
import { AddIconSvg, ProfileIcon } from '../../../config/svg/CommonSvg';
import { AvatarGroup } from '@material-ui/lab';
import krFlag from '../../../images/krFlag.svg';
import settingIcon from '../../../images/settingIcon.svg';
import infoIcon from '../../../images/infoIcon.svg';
import CircularProgress from '../CircularProgress';
import { Enums } from '../../../config/enums';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import DatePicker from '../../Common/DatePicker';
import { getMonthDate } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';

const StandaloneCard: React.FC<any> = (props: any) => {
	const {
		// okr,
		data,
		isLocked,
		currentUser,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		currentCycleEndDate,
	} = props;
	const okr = data.data;
	return (
		<React.Fragment>
			<Box className='alignment-card orphan-card'>
				<Box className='objective-section wrapper-grey'>
					<Box className='cardHeader'>
						<IconButton className='connect-icon connect-icon-first'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-link'>
							<LinkIcon />
						</IconButton>
						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={krFlag} />
							</Box>
							<Box className='okr-after-edit'>
								<Tooltip title={'Description'} arrow>
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								</Tooltip>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							<OKRButton className='kebab-icon' icon={<KebabIcon />} />
						</Box>
					</Box>
					<Box className='card-toggle'>
						<OKRButton className='button-gray-kr' icon={<LinkIcon />} text={'Key Result'} />
						{/*<Box className='okr-field-actions'>
							<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
	                    </Box>*/}
						{okr?.krStatusId === Enums.KR_STATUS_PENDING && (
							<Box className='action-message-wrap'>
								<Box className='action-message'>
									<InfoIcon />
									<Typography variant='body2'>Action Required</Typography>
								</Box>

								<Box className='orphen-action-btn'>
									<OKRButton className='button-accept' text={'Accept'} />
									<OKRButton className='button-decline' text={'Decline'} />
								</Box>
							</Box>
						)}
					</Box>

					{/*okr.krStatusId === Enums.KR_STATUS_PENDING && !isLocked && (
						
					)*/}
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								contributorDetails={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.filter(
												(item: any) =>
													(item.krStatusId === Enums.KR_STATUS_ACCEPTED && !item.isSource) || item.userType !== 'Owner'
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								handleAddUserClick={() => {}}
								max={3}
								loginUserAvatar={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.find((item: any) => item.isSource || item.userType === 'Owner')
											? okr.okrViewContributors.find((item: any) => item.isSource || item.userType === 'Owner')
											: okr
										: okr
								}
								currentUser={currentUser}
								contributorDetailsType={true}
							/>
						</Box>

						<Box className='cycleProgress'>
							<Box className='quaterCycle'>
								<Box className='date-settings alignment-date-settings'>
									<Box className='calender-date'>
										<DatePicker
											currentCycleEndDate={currentCycleEndDate}
											value={getMonthDate(okr?.dueDate)}
											handleDateChange={() => {}} //(date: any) => handleDateChange(date, okr)
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date(currentCycleEndDate)}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={() => {}} //handleKeyboardButtonClick
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={(detail: any) =>
												handleKREndOfMonthDateSelection(detail.endOfMonthDate)
											}
											module='goal'
										/>
									</Box>
									{/*<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>*/}
								</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};
export default StandaloneCard;
