import React, { Fragment, useEffect, useState } from 'react';
import { Box, Chip, Grow, Typography } from '@material-ui/core';
import { StrategicGoalIcon } from '../../../config/svg/MyGoalSvg';
import CircularProgress from '../../OkrAction/CircularProgress';

export const SoListing: React.FC<any> = (props: any) => {
	return (
		<Box className='so-okr-card-list'>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Increase employee retention from 75% to 90%</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={40} colorCode={'#ff0000'} score={'40%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Finance' />
							<Chip label='Customer' />
							<Chip label='Internal Process' />
							<Box className='no-of-tags'>2</Box>
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Establish a Wonderful Employee Wellness Program</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={50} colorCode={'#ff0000'} score={'50%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Customer' />
							<Chip label='Internal Process' />
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Implement Continuous Performance Management</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={20} colorCode={'#ff0000'} score={'20%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Finance' />
							<Chip label='Customer' />
							<Chip label='Internal Process' />
							<Box className='no-of-tags'>2</Box>
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Design Irresistible Employee Benefits Program</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={62} colorCode={'#ff0000'} score={'62%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Finance' />
							<Chip label='Internal Process' />
						</Box>
					</Box>
				</Box>
			</Grow>
			<Grow in={true} style={{ transformOrigin: '0 0 0' }} {...(true ? { timeout: 1500 } : {})}>
				<Box className='so-okr-card'>
					<Box className='so-okr-card-top'>
						<Box className='so-okr-card-info'>
							<Box className='so-okr-icon'>
								<StrategicGoalIcon />
							</Box>
							<Box className='so-okr-title'>
								<Typography variant='h4'>Make our Product Management team even better</Typography>
							</Box>
						</Box>
						<Box className='so-progress-chart'>
							<Box className='circular-progress-chart'>
								<CircularProgress percentage={58} colorCode={'#ff0000'} score={'58%'} />
							</Box>
						</Box>
					</Box>
					<Box className='so-okr-card-bottom'>
						<Box className='so-okr-tags'>
							<Chip label='Internal Process' />
							<Chip label='Learning & Growth' />
						</Box>
					</Box>
				</Box>
			</Grow>
		</Box>
	);
};
