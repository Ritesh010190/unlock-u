import { Box, IconButton} from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon} from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';

export interface PeopleRootNodeProps {}

const PeopleRootNode: React.FC<any> = (props: any) => {
	const {
		okr,
		currentUser,
	} = props;
	return (
		<React.Fragment>
			<Box className='people-root-node'>
			           <IconButton className='connect-icon'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-arrow'>
							<RightArrowIcon />
	                    </IconButton>
						<UserAvatarGroup
									//contributorDetails={[{ ...expandContributor }]}
									avatarClassName=''
									isButtonVisible={false}
									isButtonDisable={true}
									avatarGroupClassName='contributor-user-avatar'
						/>
			</Box>
		</React.Fragment>
	);
};

export default PeopleRootNode;
