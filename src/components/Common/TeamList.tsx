import React, { Fragment } from 'react';
import { Avatar, Box, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import { TeamUserIcon, UserReportingToIcon } from '../../config/svg/CommonSvgIcon';

export const TeamList: React.FC<any> = (props) => {
	return (
		<List className='team-chip-hover popper-inner' component='div' disablePadding>
			<ListItem component='div' key={'1'} id={`team-list-${1}`}>
				<ListItemText className='team-details' disableTypography>
					<ListItemAvatar>
						<Avatar
							className='team-avatar'
							style={{
								backgroundColor: '',
								color: '',
							}}
							src={''}
						>
							GM
						</Avatar>
					</ListItemAvatar>
					<Box className='team-info'>
						<Typography variant='h4'>{'team name'}</Typography>
						<Box display='flex'>
							<Typography variant='subtitle2'>
								<TeamUserIcon /> {'count'}
							</Typography>
							<Typography variant='subtitle2'>
								<UserReportingToIcon />
								{'teamHeadName'}
							</Typography>
						</Box>
					</Box>
				</ListItemText>
			</ListItem>
			<ListItem component='div' key={'1'} id={`team-list-${1}`}>
				<ListItemText className='team-details' disableTypography>
					<ListItemAvatar>
						<Avatar
							className='team-avatar'
							style={{
								backgroundColor: '',
								color: '',
							}}
							src={''}
						>
							GM
						</Avatar>
					</ListItemAvatar>
					<Box className='team-info'>
						<Typography variant='h4'>{'team name'}</Typography>
						<Box display='flex'>
							<Typography variant='subtitle2'>
								<TeamUserIcon /> {'count'}
							</Typography>
							<Typography variant='subtitle2'>
								<UserReportingToIcon />
								{'Leader Name'}
							</Typography>
						</Box>
					</Box>
				</ListItemText>
			</ListItem>
			
		</List>
	);
};
