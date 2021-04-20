import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import '../../../styles/alignmentMap.scss';
import calendarSmall from '../../../images/calendarSmall.svg';
import { KebabIcon } from '../../../config/svg/CommonSvg';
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
			<Box className='standaloneCard'>
				<Box className='wrapper-grey'>
					<Box className='cardHeader'>
						<Box className='cardFlag'>
							<img src={krFlag} />
						</Box>
						<Box className='okrTitle'>
							<Typography>{okr?.keyDescription}</Typography>
						</Box>
						<Box>
							<IconButton size='small' aria-haspopup='true' className='kebabIcon'>
								<KebabIcon />
							</IconButton>
						</Box>
					</Box>

					{okr.krStatusId === Enums.KR_STATUS_PENDING && !isLocked && (
						<Box className='actionKeyResult'>
							<Box className='keyRes'>
								<img src={settingIcon} /> Key Result
							</Box>

							<Box className='actions'>
								<img src={infoIcon} /> Action Required
							</Box>

							<Box className='okrActionsBtn'>
								<Button className='btn button-accept'>Accept</Button>
								<Button className='btn button-decline'>Decline</Button>
							</Box>
						</Box>
					)}
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								contributorDetails={
									okr.contributors && okr.contributors.length
										? okr.contributors.filter(
												(item: any) => item.krStatusId === Enums.KR_STATUS_ACCEPTED && !item.isSource
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								handleAddUserClick={() => {}}
								max={3}
								loginUserAvatar={
									okr.contributors && okr.contributors.length
										? okr.contributors.find((item: any) => item.isSource)
											? okr.contributors.find((item: any) => item.isSource)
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
											handleDateChange={(date: any) => handleDateChange(date, okr)}
											name={''}
											showLabel={false}
											minDate={new Date()}
											maxDate={new Date(currentCycleEndDate)}
											error={''}
											helperText={''}
											format='MMM d'
											open={openCalender}
											handleKeyboardButtonClick={handleKeyboardButtonClick}
											disableToolbar={false}
											durationCycleDetail={durationCycleDetail}
											handleEndOfMonthDateSelection={(detail: any) =>
												handleKREndOfMonthDateSelection(detail.endOfMonthDate)
											}
											module='goal'
										/>
									</Box>
									<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>
								</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} />
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</React.Fragment>
	);
};
export default StandaloneCard;
