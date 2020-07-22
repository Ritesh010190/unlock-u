import React from 'react';
import { List, ListItem, Typography, Button, Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { Skeleton } from '@material-ui/lab';

export default function NoDataFound() {
	return (
		<div className='okr-listing-content'>
			<List component='ul'>
				<ListItem className='okr-col1'>
					<div className='okr-objective'>
						<Skeleton width="100%">
							<Typography>.</Typography>
						</Skeleton>
					</div>
					<div className='okr-keys'>
						<Skeleton width="25%">
							<Button className="btn3"></Button>
						</Skeleton>
					</div>
				</ListItem>
				<ListItem className='okr-col2'>
					<div className='contributors'>
						<div className='contributors-avatar-group'>
							<Skeleton variant="circle">
								<Avatar className='contributor-owner' />
							</Skeleton>
							<AvatarGroup max={3} className='contributor-list'>
								<Skeleton variant="circle"><Avatar /></Skeleton>
								<Skeleton variant="circle"><Avatar /></Skeleton>
								<Skeleton variant="circle"><Avatar /></Skeleton>
							</AvatarGroup>
						</div>
						<Skeleton variant="circle" width={30} height={30}><Button className='add-btn2'></Button></Skeleton>
					</div>
				</ListItem>
				<ListItem className='okr-col3'>
					<Skeleton width="40%">
						<Typography>.</Typography>
					</Skeleton>
					<Skeleton width="60%">
						<Typography>.</Typography>
					</Skeleton>
				</ListItem>
				<ListItem className='okr-col4'>
					<div className='okr-progress'>
						<Skeleton width="10%">
							<Typography>.</Typography>
						</Skeleton>
						<Skeleton width="100%" />
						<Skeleton width="60%">
							<Typography>.</Typography>
						</Skeleton>
					</div>
				</ListItem>
			</List>
		</div >
	);
}
