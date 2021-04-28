import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Box,
	IconButton,
	List,
	ListItem,
	MenuItem,
	MenuList,
	Tooltip,
	Typography,
} from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, KebabIcon, LinkIcon, ProfileIcon } from '../../../config/svg/CommonSvg';
import OKRFlag from '../../../images/okrFlag.svg';
import CircularProgress from '../CircularProgress';
import cardLink from '../../../images/cardLink.svg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { AlignmentOkrListPopover } from '../../Common/AlignmentOkrListPopover';
//import { AlignmentOkrListPopover } from '../../Common/AlignmentOkrListPopover';

export interface PeopleRelaxedCardProps {
	isOnHoverTrue?: Boolean;
}

const PeopleRelaxedCard: React.FC<PeopleRelaxedCardProps> = (props: any) => {
	const { okr, currentUser, isOnHoverTrue = true } = props;
	const [anchorEl, setAnchorEl] = React.useState<any>(null);
	const [open, setOpen] = React.useState<boolean>(false);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);

		console.log('hi');
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const [expanded, setExpanded] = React.useState('panel1');

	const handleChange = (panel: any) => (event: any, newExpanded: any) => {
		setExpanded(newExpanded ? panel : false);
	};

	return (
		<React.Fragment>
			<Box className='people-view-card people-relax-view'>
				<Box className='people-view-card-inner'>
					<Box className='people-header'>
						<IconButton className='connect-icon connect-icon-first'>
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
						<Typography variant='body2'>Manuel, Hellen & you are connected through</Typography>
						<Box className='alignment-okrlist-hover'>
							<List className='card-key-result'>
								<ListItem>
									<Typography variant='body2'>{isOnHoverTrue ? 'true' : 'false'} 1 Objective</Typography>
								</ListItem>
								<ListItem>
									<Typography variant='body2'>2 Key Result</Typography>
								</ListItem>
							</List>

							<AlignmentOkrListPopover
								{...props}
								//open={open}
								//setOpen={setOpen}
								//anchorEl={anchorEl}
								//setAnchorEl={setAnchorEl}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='people-card-tag'>
					<Box className='people-tag'>
						<Typography variant='body2' className='tags-one-txt'>
							Recruitment
						</Typography>
					</Box>
					<UserAvatarGroup
						{...props}
						//contributorDetails={
						//	okr.okrViewContributors && okr.okrViewContributors.length
						//	? okr.okrViewContributors.filter(
						//			(items: any) => items.goalStatusId && items.goalStatusId === Enums.KR_STATUS_ACCEPTED
						//	  )
						//	: []
						//}
						addButtonClassName='add-btn'
						avatarClassName=''
						isButtonVisible={false}
						max={3}
						loginUserAvatar={okr}
						currentUser={currentUser}
						contributorDetailsType={true}
						//isOnHoverTrue={false}
					/>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default PeopleRelaxedCard;
