import React, { Fragment } from 'react';
import { Avatar, Box, Button, List, ListItem, Typography } from '@material-ui/core';
import { AvatarGroup, Skeleton } from '@material-ui/lab';

export const NoListFound: React.FC<any> = (props) => {
	return (
		<Box className='my-obj-listing-content no-okr-listing'>
			<Box className='my-obj-listing-inner'>
				<Box className='okr-head'>
					<List component='ul'>
						<ListItem className='okr-col1 okr-drag-wrap'>
							<Box className='okr-objective'>
								<Skeleton width='100%'>
									<Typography>.</Typography>
								</Skeleton>
							</Box>
							<Box className='okr-keys okr-keys card-toggle'>
								<Skeleton width='25%'>
									<Button className='btn3'></Button>
								</Skeleton>
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							<Box className='contributors'>
								<Box className='contributors-avatar-group'>
									<Skeleton variant='circle'>
										<Avatar className='contributor-owner' />
									</Skeleton>
									<AvatarGroup max={3} className='contributor-list'>
										<Skeleton variant='circle'>
											<Avatar />
										</Skeleton>
										<Skeleton variant='circle'>
											<Avatar />
										</Skeleton>
										<Skeleton variant='circle'>
											<Avatar />
										</Skeleton>
									</AvatarGroup>
								</Box>
								<Skeleton variant='circle' width={30} height={30}>
									<Button className='add-btn2'></Button>
								</Skeleton>
							</Box>
						</ListItem>
						<ListItem className='okr-col3'>
							<Skeleton width='40%'>
								<Typography>.</Typography>
							</Skeleton>
							<Skeleton width='60%'>
								<Typography>.</Typography>
							</Skeleton>
						</ListItem>
						<ListItem className='okr-col4'>
							<Box display='flex' flexDirection='column'>
								<Skeleton width='10%'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton width='100%' />
								<Skeleton width='60%'>
									<Typography>.</Typography>
								</Skeleton>
							</Box>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Box>
	);
};
