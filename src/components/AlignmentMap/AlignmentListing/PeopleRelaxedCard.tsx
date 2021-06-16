import { Box, IconButton, List, ListItem, Typography } from '@material-ui/core';
import * as React from 'react';
import { IndividualSmallIcon, KebabIcon } from '../../../config/svg/CommonSvg';
import CircularProgress from '../../OkrAction/CircularProgress';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { OKRButton } from '../../Common/OKRButton';
import { UserAvatarGroup } from '../../Common/UserAvatarGroup';
import { Enums } from '../../../config/enums';
import { AlignmentOkrListPopover } from '../../Common/AlignmentOkrListPopover';
import { OkrPopperMenu } from '../../OkrAction/OkrPopperMenu';

export interface PeopleRelaxedCardProps {
	isOnHoverTrue?: Boolean;
}

const PeopleRelaxedCard: React.FC<PeopleRelaxedCardProps> = (props: any) => {
	const { currentUser, data, handleDeleteOkr, t } = props;
	const okr = data.data;
	const [anchorEl, setAnchorEl] = React.useState<any>(null);
	const [open, setOpen] = React.useState<boolean>(false);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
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
						{data?.data.isContributorExist === true && data?.data.isParent === false && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{data?.data.isContributorExist === false && data?.data.isParent === true && (
							<IconButton className='connect-icon connect-icon-first'>
								<IndividualSmallIcon />
							</IconButton>
						)}
						{data?.data.isSourceExist === true && data?.data.isParent === true && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}
						{data?.data.isSourceExist === false && data?.data.isParent === false && (
							<IconButton className='connect-icon connect-icon-arrow'>
								<RightArrowIcon />
							</IconButton>
						)}
						<Box className='people-header-col1'>
							<UserAvatarGroup
								avatarClassName=''
								isButtonVisible={false}
								isButtonDisable={true}
								avatarGroupClassName='contributor-user-avatar'
								loginUserAvatar={
									okr.okrViewContributors && okr.okrViewContributors.length
										? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											? okr.okrViewContributors.find((itemKR: any) => itemKR.userType === 'Owner')
											: okr
										: okr
								}
							/>

							<Box className='contributor-people-info'>
								<Typography variant='h4'>{`${data?.data.firstName} ${data?.data.lastName}`}</Typography>
								<Typography variant='body2'>{data?.data.designation}</Typography>
							</Box>
						</Box>
						<Box className='people-header-col2'>
							<Box className='progressChart'>
								<CircularProgress
									percentage={data?.data.score}
									score={data?.data.score}
									dueDate={data?.data?.cycleEndDate}
								/>
							</Box>
							<OkrPopperMenu
								poperClassName={'alignment-popper-menu popper-menu-list okr-list-popper-menu'}
								okr={okr}
								type={1}
								t={t}
								currentUser={currentUser}
								handleDeleteOkr={() => {}}
								poperPlacement={'bottom-start'}
								peopleMap={true}
								poperContainer={false}
								{...props}
							/>
						</Box>
					</Box>
					<Box className='card-toggle'>
						{data?.data.actionLevel < 0 ? (
							<Typography variant='body2'>{`${data?.data.firstName}`}, & you are connected through</Typography>
						) : data?.data.actionLevel > 0 ? (
							<Typography variant='body2'>{`You & ${data?.data.firstName}`} are connected through</Typography>
						) : (
							<></>
						)}

						<Box
							className='alignment-okrlist-hover'
							aria-owns={open ? 'mouse-over-popover' : undefined}
							aria-haspopup='true'
							onMouseOver={handleOpen}
							onMouseLeave={handleClose}
						>
							<List className='card-key-result'>
								<ListItem>
									<Typography variant='body2'>{`${data?.data.objectiveCount || 0} Objective(s)`}</Typography>
								</ListItem>
								<ListItem>
									<Typography variant='body2'>{`${data?.data.keyResultCount || 0} Key Result(s)`}</Typography>
								</ListItem>
							</List>

							<AlignmentOkrListPopover
								{...props}
								data={data?.data}
								open={open}
								setOpen={setOpen}
								anchorEl={anchorEl}
								setAnchorEl={setAnchorEl}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='people-card-tag'>
					<Box className='people-tag'>
						<Typography variant='body2' className='tags-one-txt'>
							{data?.data.teamName}
						</Typography>
					</Box>
					<UserAvatarGroup
						{...props}
						contributorDetails={okr.peopleViewContributors}
						addButtonClassName='add-btn'
						avatarClassName=''
						isButtonVisible={false}
						max={3}
						loginUserAvatar={false}
						showLoginUserAvatar={false}
						currentUser={currentUser}
						contributorDetailsType={true}
						poperContainer={false}
						//isOnHoverTrue={false}
					/>
				</Box>
			</Box>
		</React.Fragment>
	);
};

export default PeopleRelaxedCard;
