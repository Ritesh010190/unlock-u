import * as React from 'react';
import { Box, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import NotYetCheckedIn from '../../../../images/not-yet-checked-in.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import { CancelIcon } from '../../../../config/svg/Action';
import { TickIcon } from '../../../Admin/svg/CommonSvgIcon';

export const QuesAns: React.FC<any> = (props) => {
	const { checkInData, handleQuestionChange, handleCheckInUpdate, handleCancelUpdate, canCheckInEdit } = props;
	const { t } = useTranslation();

	return (
		<>
			<Box className='ques-ans-area'>
				<Typography variant='h3'>Reasons to be proud of this week?</Typography>
				<List component='ul' disablePadding className='ques-ans-list'>
					{checkInData && checkInData.length > 0 && checkInData.map((item: any, index: number) => (
						<ListItem key={index}>
							<Typography variant='h3'>{item.checkInPoints}</Typography>
							<Box className='ans-box'>
								{canCheckInEdit() ? (
									<TextField
										value={item.checkInDetails}
										multiline
										rows={2}
										onChange={(e) => handleQuestionChange(e, item, index)}
									/>
								) : (
									<Typography variant='body2'>
										{item.checkInDetails ? item.checkInDetails : '--'}
									</Typography>
								)
								}
								{canCheckInEdit() && item.isEdited && (
									<Box className='task-edit-actions'>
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
												handleCheckInUpdate(item, 'singleCheckIn');
											}}
										/>
									</Box>
								)}
							</Box>
						</ListItem>
					))}
				</List>
				{canCheckInEdit() && checkInData && checkInData.length > 0 &&
					<Box className='ques-ans-list-bottom'>
						<Box className='ques-ans-notes'>
							<Typography>
								<strong>Note:</strong> Once submitted, you will not be able to modify it. Everyone will be able to see
								your check-ins.
							</Typography>
						</Box>
						<Box className='ques-and-action'>
							<OKRButton handleClick={(e) => handleCheckInUpdate(e, 'submitCheckin')} className='button-blue-filled' text={t('saveBtn')} />
						</Box>
					</Box>
				}
			</Box>
			{/* <Box className='ques-ans-area'>
				<Typography variant='h3'>Reasons to be proud of this week?</Typography>
				<Box className='checkins-no-data'>
					<Box className='no-record'>
						<AnimatedIcon
							className='no-record-img'
							width={'296'}
							type='image/svg+xml'
							alt={'Not Yet Checked In'}
							imagePath={NotYetCheckedIn}
						/>
						<Typography variant='h2'>Not yet Checked-In</Typography>
						<Typography>Remind Afolabi for his thoughts of the week.</Typography>
					</Box>
				</Box>
			</Box> */}
		</>
	);
};
