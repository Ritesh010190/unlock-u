import * as React from 'react';
import { Box, List, ListItem, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import NotYetCheckedIn from '../../../../images/not-yet-checked-in.svg';
import CheckInsMissed from '../../../../images/check-ins-missed.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';

export const QuesAns: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='ques-ans-area'>
				<Typography variant='h3'>Reasons to be proud of this week?</Typography>
				<List component='ul' disablePadding className='ques-ans-list'>
					<ListItem>
						<Typography variant='h3'>What are the Projects or Items completed this week?</Typography>
						<Box className='ans-box'>
							<TextField
								value={`I only completed half of the tasks I promised, didn't get a workout, and didn't make much progress on a major project. On this, I'll speak with you. Here is the meeting request.`}
								multiline
								rows={2}
							/>
						</Box>
					</ListItem>
					<ListItem>
						<Typography variant='h3'>What are some of the Learnings and Problems faced?</Typography>
						<Box className='ans-box'>
							<TextField
								value={`It was a crisis. I was in Customer Care so I got the call. I spent an hour on the phone calming our client down`}
								multiline
								rows={2}
							/>
						</Box>
					</ListItem>
					<ListItem>
						<Typography variant='h3'>What are the Projects or Items to be completed next week?</Typography>
						<Box className='ans-box'>
							<TextField placeholder={`Write Your Plan`} multiline rows={2} />
						</Box>
					</ListItem>
					<ListItem>
						<Typography variant='h3'>Do you see any red flags to achieve your future projects?</Typography>
						<Box className='ans-box'>
							<TextField placeholder={`Write Your Plan`} multiline rows={2} />
						</Box>
					</ListItem>
				</List>
				<Box className='ques-ans-list-bottom'>
					<Box className='ques-ans-notes'>
						<Typography>
							<strong>Note:</strong> Once submitted, you will not be able to modify it. Everyone will be able to see
							your check-ins.
						</Typography>
					</Box>
					<Box className='ques-and-action'>
						<OKRButton className='button-blue-filled' text={t('saveBtn')} />
					</Box>
				</Box>
			</Box>
			<Box className='ques-ans-area'>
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
				<Box className='checkins-no-data'>
					<Box className='no-record'>
						<AnimatedIcon
							className='no-record-img'
							width={'212'}
							type='image/svg+xml'
							alt={'Not Yet Checked In'}
							imagePath={CheckInsMissed}
						/>
						<Typography variant='h2'>It was Missed</Typography>
						<Typography>Assist Afolabi in keeping up with his weekly check-ins.</Typography>
					</Box>
				</Box>
			</Box>
		</>
	);
};
