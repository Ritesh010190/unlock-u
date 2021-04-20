import { Avatar, Box, Button, IconButton, Tooltip, Typography } from '@material-ui/core';
import * as React from 'react';
import '../../../styles/alignmentMap.scss';
import OKRFlag from '../../../images/okrFlag.svg';
import { IndividualSmallIcon, InfoIcon, KebabIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import krFlag from '../../../images/krFlag.svg';
import cardLink from '../../../images/cardLink.svg';
import CircularProgress from '../CircularProgress';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { getMonthDate } from '../../../config/utils';
import DatePicker from '../../Common/DatePicker';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { LeftArrowIcon } from '../../../config/svg/GlobalSvg';

export interface RelaxedCardProps {}

const ObjectiveCard: React.FC<any> = (props: any) => {
	const {
		currentUser,
		data,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		currentCycleEndDate,
	} = props;
	const okr = data.data;
	console.log('okr', okr);
	return (
		<React.Fragment>
			<Box className='alignment-card relaxed-card'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						<IconButton className='connect-icon'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-arrow'>
							<RightArrowIcon />
						</IconButton>

						<Box className='cardHeader-col1'>
							<Box className='cardFlag'>
								<img src={OKRFlag} />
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
						<OKRButton className='button-gray-kr ' text={'Individual'} icon={<IndividualSmallIcon />} />
						<Box className='okr-field-actions'>
							<OKRButton className='settings-btn' icon={<SettingsIcon />} title={'Attributes'} />
						</Box>
						{/*	<Box className='action-message-wrap'>
							<Box className='action-message'>
								<InfoIcon />
								<Typography variant='body2'>Action Required</Typography>
							</Box>

							
	                </Box>*/}
					</Box>
					<Box className='alignedRow'>
						<Box className='usersAligned'>
							<UserAvatarGroup
								{...props}
								contributorDetails={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.filter(
												(items: any) => items.goalStatusId && items.goalStatusId === Enums.KR_STATUS_ACCEPTED
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								max={3}
								loginUserAvatar={okr}
								currentUser={currentUser}
								contributorDetailsType={true}
								isOnHoverVisible={false}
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
											//error={''}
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
									<Typography variant='body2'>Cycle: Q1, 2021</Typography>
									{/*<Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>*/}
								</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} />
							</Box>
						</Box>
					</Box>
				</Box>
<<<<<<< HEAD

				<Box className='krList'>
					{okr.okrViewKeyResults &&
						okr.okrViewKeyResults.map((kr: any, index: Number) => (
							<Box className='item' key={`kr_${kr?.krId}`}>
								<img src={krFlag} />
								<Tooltip arrow placement='top' title={kr?.krName}>
									<Typography className='details'>{kr?.krName}</Typography>
								</Tooltip>
								<Box className='percentage'>{kr?.krScore}</Box>
								<IconButton
									size='small'
									// className="krOption"
								>
									<KebabIcon />
=======
				<Box className='kr-list'>
					{okr.myGoalsDetails &&
						okr.myGoalsDetails.map((kr: any, index: Number) => (
							<Box className='kr-item' key={`kr_${kr?.goalKeyId}`}>
								<IconButton className='connect-icon connect-icon-link'>
									<LinkIcon />
>>>>>>> 801ccc0e4a5908f445ba370feee4f4ad16a3acd2
								</IconButton>
								<Box className='kr-item-col1'>
									<img src={krFlag} />
									<Tooltip arrow placement='top' title={kr?.keyNotes}>
										<Typography variant='h4' className='kr-details'>
											{kr?.keyDescription}
										</Typography>
									</Tooltip>
								</Box>
								<Box className='kr-item-col2'>
									<Typography className='kr-percentage'>{kr?.score}</Typography>

									<OKRButton className='kebab-icon' icon={<KebabIcon />} />
								</Box>
							</Box>
						))}
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default ObjectiveCard;
