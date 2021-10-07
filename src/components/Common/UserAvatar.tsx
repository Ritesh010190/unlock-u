import React, { useState } from 'react';
import { Avatar, Box, Typography } from '@material-ui/core';
import { AddIconSvg, ProfileIcon } from '../../config/svg/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import { OKRButton } from './OKRButton';
import { AvatarGroup } from '@material-ui/lab';
import { ContributorsListPopover } from './ContributorsListPopover';

interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	image?: string;
	fullName?: String;
	teamId?: String | Number;
	teamName?: String;
	designation?: String;
}
interface UserAvatarGroupProps {
	userDetails?: ContributorDetailsProps;
	t?: (event: any) => void;
}

export const UserAvatar: React.FC<UserAvatarGroupProps> = (props) => {
	const {
		userDetails,
		t,
	} = props;
	return (
		<Box className='user-avatar-main'>
			{
				userDetails && 
				(
					<Box className='user-avatar-inner'>
						<div className='contributor-image'>
							{
								userDetails &&
								(userDetails.imagePath || userDetails.image ? (
									<Avatar
										className='contributor-owner'
										key={`user-icon-${userDetails.employeeId}`}
										alt={`${userDetails.firstName} ${userDetails.lastName}`}
										src={userDetails.imagePath || userDetails.image || ''}
									/>
								) : (
									<Avatar className='contributor-owner' key={`user-icon-${userDetails.employeeId}`}>
										{getUserName({
											firstName: userDetails.firstName || '',
											lastName: userDetails.lastName || '',
											fullName: userDetails.fullName || '',
										})}
									</Avatar>
								))
							}
						</div>
						<div className='contributor-info'>
							<Typography variant='body1'>
								{userDetails.fullName ? userDetails.fullName : userDetails.firstName + ' '+ userDetails.lastName}
							</Typography>
							<Typography className='secondary-text-div' variant='body2'>
								{userDetails.designation}
							</Typography>
						</div>
					</Box>
				)
			}
		</Box>
	);
};
