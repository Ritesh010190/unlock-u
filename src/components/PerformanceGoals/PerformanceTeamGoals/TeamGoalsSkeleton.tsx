import React from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Chip, List, ListItem, Typography } from '@material-ui/core';
import { Skeleton } from '@material-ui/lab';
import SkeletonAvatar from '../../Common/SkeletonAvatar';
import { OKRButton } from '../../Common/OKRButton';

export const TeamGoalsSkeleton = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='team-goals-card team-goals-card-skeleton'>
			<Box className='team-goals-card-top'>
				<Box className='user-info v-center'>
					<Box className='user-img'>
						<Skeleton animation={false} variant='circle' width={30} height={30}>
							<Avatar />
						</Skeleton>
					</Box>
					<Box className='user-info-details'>
						<Typography variant='h4'>
							<Skeleton animation={false} width='136px' height={16}>
								<Typography>.</Typography>
							</Skeleton>
						</Typography>
					</Box>
				</Box>
				<Box className='team-goals-status'>
					<Skeleton animation={false} width='50px' height={16}>
						<Chip className='draft-chip' label={t('draft')} />
						<Chip className='lagging-chip' label={t('activeLabel')} />
					</Skeleton>
				</Box>
			</Box>
			<Box className='team-goals-card-mid'>
				<Box className='pip-feedback-list'>
					<List disablePadding>
						<ListItem>
							<Typography variant='h4' className='font-weight-normal'>
								<Skeleton animation={false} width='100%' height={22}>
									<Typography>.</Typography>
								</Skeleton>
							</Typography>
							<Box className='feedback-date-range'>
								<Typography variant='h6' className='alert-field'>
									<Skeleton animation={false} width={170} height={16}>
										<Typography>.</Typography>
									</Skeleton>
								</Typography>
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>
			<Box className='team-goals-card-bottom'></Box>
		</Box>
	);
};
