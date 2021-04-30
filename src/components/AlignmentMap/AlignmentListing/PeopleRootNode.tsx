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
	// console.log("Peopleroot========", props)
	return (
		<React.Fragment>
			<Box className='people-root-node'>
				<IconButton className='connect-icon'>
					<IndividualSmallIcon />
				</IconButton>
				<IconButton className='connect-icon connect-icon-arrow'>
					<RightArrowIcon />
				</IconButton>
				{userDetail && userDetail.imagePath && userDetail.imagePath.trim() !== '' ? (
					<Avatar src={userDetail.imagePath} />
				) : userDetail && userDetail.firstName ? (
					<Avatar>{getUserName(userDetail)}</Avatar>
				) : (
					<Avatar></Avatar>
				)}
			</Box>
		</React.Fragment>
	);
};

export default PeopleRootNode;
