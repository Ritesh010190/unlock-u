import { Avatar, Box, IconButton } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { getUserName } from '../../../config/utils';

export interface PeopleRootNodeProps {}

const PeopleRootNode: React.FC<any> = (props: any) => {
	const { data, currentUser, userDetail } = props;
	const okr = data.data;
	return (
		<React.Fragment>
			<Box className='people-root-node'>
				{okr?.isContributorExist === true && (
					<IconButton className='connect-icon'>
						<IndividualSmallIcon />
					</IconButton>
				)}
				{okr?.isSourceExist === true && (
					<IconButton className='connect-icon connect-icon-arrow'>
						<RightArrowIcon />
					</IconButton>
				)}
				{userDetail && userDetail.imagePath && userDetail.imagePath.trim() !== '' ? (
					<Avatar className='profile-avatar-style' src={userDetail.imagePath} />
				) : userDetail && userDetail.firstName ? (
					<Avatar className='profile-avatar-style'>{getUserName(userDetail)}</Avatar>
				) : (
					<Avatar className='profile-avatar-style'></Avatar>
				)}
			</Box>
		</React.Fragment>
	);
};

export default PeopleRootNode;
