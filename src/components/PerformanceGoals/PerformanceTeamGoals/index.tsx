import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, Chip, Grow, Typography } from '@material-ui/core';
import { AlertInfoIcon } from '../../../config/svg/CommonSvg';
import { CategoryColoredIcon, GoalsCycleColoredIcon } from '../../../config/svg/MyGoalSvg';
import { getPerformanceGoalTeamDetails } from '../../../action/adminSettings';
import { useDispatch } from 'react-redux';
import { Enums } from '../../../config/enums';
import { getUserDetails } from '../../../config/utils';

export const PerformanceTeamGoals: React.FC<any> = (props) => {
	const { t } = props;
	const dispatch = useDispatch();
	const [performanceGoalTeamDetails, setPerformanceGoalTeamDetails] = useState<any>({});
	useEffect(() => {
		getUserPerformanceGoalTeamDetails();
	}, []);

	const userDetail = getUserDetails();

	const getUserPerformanceGoalTeamDetails = async () => {
		try {
			let requestParam: any = `performanceGoalCycleId=12`;
			const response: any = await dispatch(getPerformanceGoalTeamDetails(requestParam));
			if (response && response?.data?.status === Enums.STATUS_SUCCESS) {
				setPerformanceGoalTeamDetails(response?.data.entity);
				//setLoader(false);
			} else {
				//setLoader(false);
			}
		} catch (error) {}
	};
	console.log(performanceGoalTeamDetails);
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
							<Box className='team-goals-card-bottom'>
								<Chip
									className='user-team-chip'
									avatar={<Avatar className='avatar-default'>RS</Avatar>}
									label={'Ritesh Shrivastava'}
								/>
							</Box>
						</Box>
					</Grow>
				</Box>
			</Box>
		</Box>
	);
};
