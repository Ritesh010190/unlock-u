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
import { getMonthDate, getOkrProgressDetails } from '../../../config/utils';
import DatePicker from '../../Common/DatePicker';
import { OKRButton } from '../../Common/OKRButton';
import { SettingsIcon } from '../../../config/svg/MyGoalSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { LeftArrowIcon } from '../../../config/svg/GlobalSvg';
import { OkrPopperMenu } from '../../V2/Goals/OkrPopperMenu';

export interface RelaxedCardProps {}

const ObjectiveCard: React.FC<any> = (props: any) => {
	const {
		t,
		currentUser,
		data,
		handleDateChange,
		openCalender,
		handleKeyboardButtonClick,
		durationCycleDetail,
		handleKREndOfMonthDateSelection,
		currentCycleEndDate,
		handleDeleteOkr,
		setOpenDrawer,
	} = props;
	const okr = data.data;

	const handleAcceptDeclineClick = (open: Boolean, okr: any, kr: any, type: String, KRType: String) => {
		setOpenDrawer({ open, okr, kr, type, KRType });
	};
	const getProgessPercentage = (kr: any) => {
		const { color } = getOkrProgressDetails({
			value: kr.krScore,
			dueDate: kr.krDueDate,
		});

		return (
			<Typography className='kr-percentage' style={{ color: color }}>
				{kr?.krScore}%
			</Typography>
		);
	};
	return (
		<React.Fragment>
			<Box className='alignment-card relaxed-card'>
				<Box className='objective-section'>
					<Box className='cardHeader'>
						<IconButton className='connect-icon connect-icon-first'>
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
								<Tooltip title={okr?.name} arrow>
									<Typography variant='h4' className='cardTitle'>
										{okr?.name}
									</Typography>
								</Tooltip>
							</Box>
						</Box>
						<Box className='cardHeader-col2'>
							{/* {okr.okrViewKeyResults &&
								okr.okrViewKeyResults.find((item: any) => item.krStatusId === 0 || item.krStatusId === 2) && ( */}
							<OkrPopperMenu
								okr={okr}
								type={1}
								t={t}
								currentUser={currentUser}
								handleDeleteOkr={handleDeleteOkr}
								{...props}
							/>
							{/* )} */}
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
												(items: any) =>
													(items.goalStatusId && items.goalStatusId === Enums.KR_STATUS_ACCEPTED) ||
													items.userType !== 'Owner'
										  )
										: []
								}
								addButtonClassName='add-btn'
								avatarClassName=''
								isButtonVisible={false}
								max={3}
								loginUserAvatar={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											: okr
										: okr
								}
								currentUser={currentUser}
								contributorDetailsType={true}
								isOnHoverVisible={true}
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
											//error={''}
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
									<Typography variant='body2'>Cycle: {okr?.cycle}</Typography>
								</Box>
							</Box>

							<Box className='progressChart'>
								<CircularProgress percentage={okr?.score} score={okr.score} dueDate={okr.dueDate} />
							</Box>
						</Box>
					</Box>
				</Box>
				<Box className='kr-list'>
					{okr.okrViewKeyResults &&
						okr.okrViewKeyResults.map((kr: any, index: Number) => (
							<Box className='kr-item' key={`kr_${kr?.goalKeyId}`}>
								<IconButton className='connect-icon connect-icon-link'>
									<LinkIcon />
								</IconButton>
								<Box className='kr-item-col1'>
									<img src={krFlag} />
									<Tooltip arrow placement='top' title={kr?.krName}>
										<Typography variant='h4' className='kr-details'>
											{kr?.krName}
										</Typography>
									</Tooltip>
								</Box>
								<Box className='kr-item-col2'>
									{getProgessPercentage(kr)}

									{kr.krStatusId === Enums.KR_STATUS_PENDING ? (
										<OkrPopperMenu
											okr={okr}
											kr={kr}
											type={4}
											t={t}
											handleDeleteOkr={handleDeleteOkr}
											KRType={'WithParent'}
											handleAcceptDeclineClick={handleAcceptDeclineClick}
											{...props}
											currentUser={currentUser}
										/>
									) : (
										<OkrPopperMenu
											okr={okr}
											kr={kr}
											type={2}
											t={t}
											handleDeleteOkr={handleDeleteOkr}
											{...props}
											currentUser={currentUser}
										/>
									)}
								</Box>
							</Box>
						))}
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default ObjectiveCard;
