import * as React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const QuesAns: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='ques-ans-area'>
			<Typography variant='h4'>Reasons to be proud of this week?</Typography>
			<List component='ul' disablePadding className='ques-ans-list'>
				<ListItem>
					<Typography variant='h4'>What are the Projects or Items completed this week?</Typography>
					<Box className='ans-box'>
						I only completed half of the tasks I promised, didn't get a workout, and didn't make much progress on a
						major project. On this, I'll speak with you.
					</Box>
				</ListItem>
				<ListItem>
					<Typography variant='h4'>What are the Projects or Items completed this week?</Typography>
					<Box className='ans-box'>
						I only completed half of the tasks I promised, didn't get a workout, and didn't make much progress on a
						major project. On this, I'll speak with you.
					</Box>
				</ListItem>
			</List>
		</Box>
	);
};
