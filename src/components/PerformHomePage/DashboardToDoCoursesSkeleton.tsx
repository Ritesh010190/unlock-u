import React from 'react';
import { Avatar, Box, ListItem, Typography } from '@material-ui/core';

import { Skeleton } from '@material-ui/lab';

export const DashboardToDoCoursesSkeleton: React.FC<any> = (props: any) => {
	return (
		<>
			{' '}
			<ListItem>
				<Box className='courses-img'>
					<Skeleton animation={false} width='100%'>
						<Avatar />
					</Skeleton>
				</Box>
				<Box className='courses-content'>
					<Typography variant='h4'>
						<Skeleton animation={false} width='100%'>
							<Typography>.</Typography>
						</Skeleton>
					</Typography>

					<Box className='content-bottom'>
						<Box className='courses-status'>
							<Typography variant='h4'>
								<Skeleton animation={false} width='40%'>
									<Typography>.</Typography>
								</Skeleton>
							</Typography>
						</Box>
					</Box>
				</Box>
			</ListItem>
			<ListItem>
				<Box className='courses-img'>
					<Skeleton animation={false} width='100%'>
						<Avatar />
					</Skeleton>
				</Box>
				<Box className='courses-content'>
					<Typography variant='h4'>
						<Skeleton animation={false} width='100%'>
							<Typography>.</Typography>
						</Skeleton>
					</Typography>

					<Box className='content-bottom'>
						<Box className='courses-status'>
							<Typography variant='h4'>
								<Skeleton animation={false} width='40%'>
									<Typography>.</Typography>
								</Skeleton>
							</Typography>
						</Box>
					</Box>
				</Box>
			</ListItem>
			<ListItem>
				<Box className='courses-img'>
					<Skeleton animation={false} width='100%'>
						<Avatar />
					</Skeleton>
				</Box>
				<Box className='courses-content'>
					<Typography variant='h4'>
						<Skeleton animation={false} width='100%'>
							<Typography>.</Typography>
						</Skeleton>
					</Typography>

					<Box className='content-bottom'>
						<Box className='courses-status'>
							<Typography variant='h4'>
								<Skeleton animation={false} width='40%'>
									<Typography>.</Typography>
								</Skeleton>
							</Typography>
						</Box>
					</Box>
				</Box>
			</ListItem>
			<ListItem>
				<Box className='courses-img'>
					<Skeleton animation={false} width='100%'>
						<Avatar />
					</Skeleton>
				</Box>
				<Box className='courses-content'>
					<Typography variant='h4'>
						<Skeleton animation={false} width='100%'>
							<Typography>.</Typography>
						</Skeleton>
					</Typography>

					<Box className='content-bottom'>
						<Box className='courses-status'>
							<Typography variant='h4'>
								<Skeleton animation={false} width='40%'>
									<Typography>.</Typography>
								</Skeleton>
							</Typography>
						</Box>
					</Box>
				</Box>
			</ListItem>
		</>
	);
};
