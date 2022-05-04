import * as React from 'react';
import { Box, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import NotYetCheckedIn from '../../../images/not-yet-checked-in.svg';
import CheckInsMissed from '../../../images/check-ins-missed.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { CancelIcon } from '../../../config/svg/Action';
import { TickIcon } from '../../Admin/svg/CommonSvgIcon';
import { EditIcon, RefreshIcon } from '../../../config/svg/CommonSvg';
import { Enums } from '../../../config/enums';

export const QuesAns: React.FC<any> = (props) => {
	const {
		checkInData,
		handleQuestionChange,
		handleCheckInUpdate,
		handleCancelUpdate,
		canCheckInEdit,
		viewToShow,
		editCheckIn,
		currentDate,
		isCheckinSubmitted,
		isEdit,
		showQuestionHeading,
		selectedUser,
	} = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='ques-ans-area'>
				<Box className='ques-ans-head'>
					{showQuestionHeading() ? (
						<Typography variant='h2'>{t('checkinsHeading')}</Typography>
					) : (
						<Typography variant='h2'>{t('checkinsHeading2')}</Typography>
					)}
					{currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && checkInData.length > 0 && canCheckInEdit() && (
						<OKRButton
							handleClick={(e) => editCheckIn()}
							icon={<EditIcon />}
							text={t('editResponses')}
							className={'btn-link'}
							disabled={isEdit}
						></OKRButton>
					)}
				</Box>

				{viewToShow === 'missed' ? (
					<Box className='checkins-no-data'>
						<Box className='no-record'>
							<AnimatedIcon
								className='no-record-img'
								width={'212'}
								type='image/svg+xml'
								alt={'Not Yet Checked In'}
								imagePath={CheckInsMissed}
							/>
							<Typography variant='h2'>{t('itwasMissedPrimaryText')}</Typography>
							<Typography>
								{t('itwasMissedSecondaryText', { userName: `${selectedUser.firstName} ${selectedUser.lastName}` })}
							</Typography>
						</Box>
					</Box>
				) : viewToShow === 'noYetChecked' ? (
					<Box className='ques-ans-area'>
						{/* <Typography variant='h3'>Reasons to be proud of this week?</Typography> */}
						<Box className='checkins-no-data'>
							<Box className='no-record'>
								<AnimatedIcon
									className='no-record-img'
									width={'296'}
									type='image/svg+xml'
									alt={'Not Yet Checked In'}
									imagePath={NotYetCheckedIn}
								/>
								<Typography variant='h2'>{t('notYetCheckedInPrimaryText')}</Typography>
								<Typography>
									{t('notYetCheckedInSecondaryText', {
										userName: `${selectedUser?.firstName} ${selectedUser?.lastName}`,
									})}
								</Typography>
							</Box>
						</Box>
					</Box>
				) : (
					<List component='ul' disablePadding className='ques-ans-list'>
						{checkInData &&
							checkInData.length > 0 &&
							checkInData.map((item: any, index: number) => (
								<ListItem key={index}>
									<Typography className='qa-list-index'>{item.checkInPointsId}</Typography>
									<Typography variant='h3'>{item.checkInPoints}</Typography>
									<Box className='ans-box'>
										{canCheckInEdit() ? (
											<TextField
												value={item.checkInDetails}
												multiline
												minRows={2}
												className={currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && !isEdit ? 'inactive' : ''}
												disabled={currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && !isEdit}
												onChange={(e) => handleQuestionChange(e, item, index)}
											/>
										) : (
											<Typography variant='body2'>{item.checkInDetails ? item.checkInDetails : '--'}</Typography>
										)}
									</Box>
									{/* <Box className='action-btn'>
										{canCheckInEdit() && (
											<Box className='ans-edit-actions'>
												<OKRButton
													className='task-edit-cancel'
													icon={<CancelIcon />}
													handleClick={(e) => {
														handleCancelUpdate(e, index);
													}}
												/>
												<OKRButton
													className='task-edit-save'
													icon={<TickIcon />}
													handleClick={(e) => {
														handleCheckInUpdate(item, 'singleCheckIn', index);
													}}
												/>
											</Box>
										)}
										<Typography variant='body2' className='saving-changes'>
											{item.isSaving && (
												<>
													<RefreshIcon />
													{t('savingChangesText')}
												</>
											)}
										</Typography>
									</Box> */}
								</ListItem>
							))}
					</List>
				)}

				{canCheckInEdit() && checkInData && checkInData.length > 0 && (
					<Box className='ques-ans-list-bottom'>
						<Box className='ques-ans-notes'>
							<Typography
								className='short-des-text'
								dangerouslySetInnerHTML={{ __html: t('checkinNotes') }}
							></Typography>
						</Box>
						<Box className='ques-and-action'>
							<OKRButton
								handleClick={(e) => handleCheckInUpdate(e)}
								className='btn-primary'
								disabled={currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && !isEdit}
								text={currentDate.checkInStatus === Enums.STATUS_CHECKED_ID && !isEdit ? t('submitted') : t('submit')}
							/>
						</Box>
					</Box>
				)}
			</Box>
		</>
	);
};
