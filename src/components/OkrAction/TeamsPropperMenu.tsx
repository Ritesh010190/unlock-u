import React, { Fragment, useState } from 'react';
import {
	ClickAwayListener,
	Grow,
	ListItemIcon,
	ListItemText,
	MenuItem,
	MenuList,
	Paper,
	Popper,
} from '@material-ui/core';
import { KebabIcon, NudgeTeamIcon, ViewOkrIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
// import { getUserDetails } from '../../../config/utils';

export const TeamsPopperMenu: React.FC<any> = (props) => {
	const { t, isLocked, currentUser, team, type } = props;
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	// const userDetail: any = getUserDetails();

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenMenu(anchorEl ? false : true);
	};

	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenMenu(false);
	};

	const handleMenuAction = (menuName: string, selectedTeamDetails: any, type: string) => {
		// if (menuName === 'viewOKR') {
		// 	// viewTeams OKR
		// 	getMyTeamOKR(selectedTeamDetails);
		// 	localStorage.setItem('teamId', JSON.stringify(selectedTeamDetails));
		// } else if (menuName === 'nudgeTeam') {
		// 	setModalProps({
		// 		open: true,
		// 		type: 'nudgeTeam',
		// 		message: 'Are you sure want to nudge this team?',
		// 		module: 'nudgeTeam',
		// 		details: selectedTeamDetails,
		// 		actionType: type,
		// 	});
		// }
	};

	return (
		<Fragment>
			<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper
				className='popper-menu-list okr-list-popper-menu'
				open={openMenu}
				anchorEl={anchorEl}
				placement='bottom-end'
				transition
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									{!currentUser &&
										type === 'teams' && [
											<MenuItem
												onClick={(event: any) => {
													event.preventDefault();
													event.stopPropagation();
													setAnchorEl(null);
													setOpenMenu(false);
													handleMenuAction('viewOKR', team, type);
												}}
											>
												<ListItemIcon>
													<ViewOkrIcon />
												</ListItemIcon>
												<ListItemText primary={t('viewOkr')} />
											</MenuItem>,
										]}
									{!isLocked && !currentUser && team?.keyCount && team?.keyCount > 0
										? [
												<MenuItem
													onClick={(event: any) => {
														event.preventDefault();
														event.stopPropagation();
														setAnchorEl(null);
														setOpenMenu(false);
														handleMenuAction('nudgeTeam', team, type);
													}}
												>
													<ListItemIcon>
														<NudgeTeamIcon />
													</ListItemIcon>
													<ListItemText primary={t('nudgeTeam')} />
												</MenuItem>,
										  ]
										: []}
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
