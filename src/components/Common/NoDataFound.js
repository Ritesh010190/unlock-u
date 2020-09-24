import React, { Fragment } from 'react';
import { List, ListItem, Typography, Button, Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { Skeleton } from '@material-ui/lab';
import noFound from '../../images/no-found.svg';

export default function NoDataFound() {
	return (
		<Fragment>
			<div className='okr-listing-content okr-no-listing'>
				<List component='ul'>
					<ListItem className='okr-col1'>
						<div className='okr-objective'>
							<Skeleton width='100%' animation='false'>
								<Typography>.</Typography>
							</Skeleton>
						</div>
						<div className='okr-keys'>
							<Skeleton width='25%' animation='false'>
								<Button className='btn3'></Button>
							</Skeleton>
						</div>
					</ListItem>
					<ListItem className='okr-col2'>
						<div className='contributors'>
							<div className='contributors-avatar-group'>
								<Skeleton variant='circle' animation='false'>
									<Avatar className='contributor-owner' />
								</Skeleton>
								<AvatarGroup max={3} className='contributor-list'>
									<Skeleton variant='circle' animation='false'>
										<Avatar />
									</Skeleton>
									<Skeleton variant='circle' animation='false'>
										<Avatar />
									</Skeleton>
									<Skeleton variant='circle' animation='false'>
										<Avatar />
									</Skeleton>
								</AvatarGroup>
							</div>
							<Skeleton variant='circle' width={30} height={30} animation='false'>
								<Button className='add-btn2'></Button>
							</Skeleton>
						</div>
					</ListItem>
					<ListItem className='okr-col3'>
						<Skeleton width='40%' animation='false'>
							<Typography>.</Typography>
						</Skeleton>
						<Skeleton width='60%' animation='false'>
							<Typography>.</Typography>
						</Skeleton>
					</ListItem>
					<ListItem className='okr-col4'>
						<div className='okr-progress'>
							<Skeleton width='10%' animation='false'>
								<Typography>.</Typography>
							</Skeleton>
							<Skeleton width='100%' animation='false' />
							<Skeleton width='60%' animation='false'>
								<Typography>.</Typography>
							</Skeleton>
						</div>
					</ListItem>
				</List>
			</div>
			<div className='no-record-message' align='center'>
				<Typography variant='h1' component='h2'>
					{'OOPS!'}
				</Typography>
				<Typography variant='h3'>{'All done here'}</Typography>
				<Typography>Nothing to see! Now why don't you spend this time to progress your KRs?</Typography>
				<img alt={'No Record Found'} src={noFound} />
			</div>
		</Fragment>
	);
}
