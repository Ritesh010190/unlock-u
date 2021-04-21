import { Box, IconButton, List, ListItem, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, KebabIcon} from '../../../config/svg/CommonSvg';
import CircularProgress from '../CircularProgress';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';

export interface PeopleCompactCardProps {}

const PeopleCompactCard: React.FC<any> = (props: any) => {
	const {
		okr,
		currentUser,
	} = props;
	return (
		<React.Fragment>
			<Box className='people-view-card people-compact-view'>
				<Box className='people-view-card-inner'>
					<Box className='people-header'>
					    <IconButton className='connect-icon'>
							<IndividualSmallIcon />
						</IconButton>
						<IconButton className='connect-icon connect-icon-arrow'>
							<RightArrowIcon />
	                    </IconButton>

						<Box className='people-header-col1'>
					   	        <UserAvatarGroup
									//contributorDetails={[{ ...expandContributor }]}
									avatarClassName=''
									isButtonVisible={false}
									isButtonDisable={true}
									avatarGroupClassName='contributor-user-avatar'
								/>
								<Box className='contributor-people-info'>
									<Typography variant='h4'>Manuel Höferlin</Typography>
									<Typography variant='body2'>Enterprise Sales Representative</Typography>
								</Box>
						</Box>
						<Box className='people-header-col2'>
							<Box className='progressChart'>
								<CircularProgress percentage={25} />
							</Box>
							<OKRButton className='kebab-icon' icon={<KebabIcon />} />
						</Box>
					</Box>
					<Box className='card-toggle'>
						<List className='card-key-result'>
							<ListItem>
								<Typography variant='body2'>1 Objective</Typography>
							</ListItem>
							<ListItem>
								<Typography variant='body2'>2 Key Result</Typography>
							</ListItem>
						</List>
					</Box>
				</Box>
				
			</Box>
		</React.Fragment>
	);
};

export default PeopleCompactCard;
