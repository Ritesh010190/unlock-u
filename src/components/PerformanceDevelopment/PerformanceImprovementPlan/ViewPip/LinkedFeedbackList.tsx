import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Chip, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import '../../../../styles/pages/performance-development/pip-view-mode.scss';
import NofoundImg from '../../../../images/no-feedback.svg';
import { CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';

export const LinkedFeedbackList = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='pip-linked-feedback-box full-rectangular-card'>
			{/* <>
				<Typography variant='h6'>Linked Feedback (1)</Typography>
				<Box className='pip-feedback-list'>
					<List disablePadding>
						<ListItem>
							<Box className='pip-status'>
								<Chip className='lagging-chip' label={t('activeLabel')} />
								<Tooltip arrow title={<>Review・Behavioural</>} placement='top'>
									<Chip className='review-chip' label={t('Review')} />
								</Tooltip>
							</Box>
							<Typography variant='h4'>Sales Boost Plan: Accelerating Performance for Results</Typography>
							<Box className='feedback-date-range'>
								<Typography variant='h6'>
									<CalendarIcon />
									Aug 15, 2023 - Dec 31, 2023
								</Typography>
							</Box>
						</ListItem>
						<ListItem>
							<Box className='pip-status'>
								<Chip className='on-track-chip' label={t('Successfully cleared')} />
								<Tooltip arrow title={<>Review・Behavioural</>} placement='top'>
									<Chip className='review-chip' label={t('Review')} />
								</Tooltip>
							</Box>
							<Typography variant='h4'>Final Warning: Professional Conduct Reminder</Typography>
							<Box className='feedback-date-range'>
								<Typography variant='h6'>
									<CalendarIcon />
									Aug 15, 2023 - Dec 31, 2023
								</Typography>
							</Box>
						</ListItem>
					</List>
				</Box>
			</> */}
			{/* No Record content */}
			<Box className='user-no-record'>
				<Typography variant='h4'>No Feedback Linked</Typography>
				<Typography className='font-weight-normal'>No associated feedback to this</Typography>
				<AnimatedIcon
					className=''
					width='150'
					type='image/svg+xml'
					alt={t('globalSearchNoRecord')}
					imagePath={NofoundImg}
				/>
			</Box>
		</Box>
	);
};
