import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, Chip, Grow, Typography } from '@material-ui/core';
import { AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { CategoryColoredIcon, GoalsCycleColoredIcon } from '../../../config/svg/MyGoalSvg';

export const PerformanceTeamGoals: React.FC<any> = (props) => {
	const { t } = props;

	return (
		<Box className='performance-team-goals'>
			<Box className='user-goal-section-head'>
				<Box className='user-goal-section-head-left'>
					<Box className='goals-remaining-days'>
						<AlertInfoIcon />
						<Typography variant='h6'>3 days remaining for goal seting</Typography>
					</Box>
				</Box>
				<Box className='user-goal-section-head-right'></Box>
			</Box>
			<Box className='user-goals-section-content'>
				<Box className='team-goals-card-area'>
					<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
						<Box className='team-goals-card'>
							<Box className='team-goals-card-top'>
								<Box className='user-info v-center'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>RS</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Box className='user-info-label'>
											<Typography variant='h4' className='font-weight-normal'>{`Ritesh Shrivastava`}</Typography>
										</Box>
									</Box>
								</Box>
								<Box className='team-goals-status'>
									<AlertInfoIcon />
									<Chip className='default-grey-chip' label='Not Set' />
								</Box>
							</Box>
							<Box className='team-goals-card-mid'>
								<Box className='category-count'>
									<CategoryColoredIcon />
									<Typography variant='body2' className='text-upper-case'>
										5 Categories
									</Typography>
								</Box>
								<Box className='goals-count'>
									<GoalsCycleColoredIcon />
									<Typography variant='body2' className='text-upper-case'>
										20 Goals
									</Typography>
								</Box>
							</Box>
							<Box className='team-goals-card-bottom'></Box>
						</Box>
					</Grow>
				</Box>
			</Box>
			<Box className='okr-card-main okr-directReport'>
				<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
					<Box className={`okr-tabpanel-card`}>
						<Box className='okr-tabpanel-card-top'>
							<Box className='user-info v-center'>
								<Box className='user-img'>
									<Avatar className='avatar-default'>RS</Avatar>
								</Box>
								<Box className='user-info-details'>
									<Box className='user-info-label'>
										<Typography variant='h4' className='font-weight-normal'>{`Ritesh Shrivastava`}</Typography>
									</Box>
								</Box>
							</Box>
							<Box className='okr-tabpanel-card-actions'></Box>
						</Box>
						<Box className='okr-tabpanel-card-bottom'>
							<Box className='user-progress-text'>
								<Box>
									<Box className='tabpanel-okr-counts'>
										<Box className='okr-counts-text'>
											<Typography variant='h6'>{`2 ${t('categoriesLabel')}`}</Typography>
											<Typography variant='h6'>{`2 ${t('goalsLabel')}`}</Typography>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Grow>
			</Box>
		</Box>
	);
};
