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
import AlertDialog from '../Common/Dialog';
import { Enums } from '../../config/enums';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import { useSnackbar } from 'notistack';
import { HOME } from '../../config/app-url';
import Home from '../../containers/Home';
// import { getUserDetails } from '../../../config/utils';

export const TeamsPopperMenu: React.FC<any> = (props) => {
	const { t, isLocked, currentUser, team, type, poperPlacement } = props;
	const { enqueueSnackbar } = useSnackbar();
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const year = getLocalStorageItem('currentYear') || null;
	const currentCycleId = getLocalStorageItem('currentCycleId') || 0;
	const selectedYear = getLocalStorageItem('year') || year;
	const [modalProps, setModalProps] = useState({
		open: false,
		type: '',
		message: '',
		module: '',
		details: { teamId: 0, teamName: '' },
		actionType: '',
	});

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
		if (menuName === 'viewOKR') {
			// viewTeams OKR
			setLocalStorageItem(
				'backUrl',
				JSON.stringify({
					url: HOME,
					tabToOpen: 'TEAMSOKR',
					teamDetails: true,
				})
			);
			setLocalStorageItem('teamId', JSON.stringify(selectedTeamDetails));
			props.history.push(HOME);
			props.updateRoute(HOME);
		} else if (menuName === 'nudgeTeam') {
			setModalProps({
				open: true,
				type: 'nudgeTeam',
				message: 'Are you sure want to nudge this team?',
				module: 'nudgeTeam',
				details: selectedTeamDetails,
				actionType: type,
			});
		}
	};

	const handleCloseModal = async (event: any, type: Number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			const { teamId, teamName } = modalProps?.details;
			const apiRequest = {
				teamName: teamName || '',
				teamId: teamId || 0,
				cycle: currentCycleId || 0,
				year: selectedYear || 0,
			};
			props
				.updateNudgeTeams(apiRequest)
				.then((response: any) => {
					if (response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
						const { messageList } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'success');
						}
						// if (modalProps?.actionType === 'teamsOKR') {
						// 	getMyTeamOKR(modalProps?.details);
						// 	localStorage.setItem('teamId', JSON.stringify(modalProps?.details));
						// } else {
						// 	getTeamDetails();
						// }
					} else {
						const { messageList } = response?.data;
						if (messageList) {
							const keys = Object.keys(messageList);
							const messages = keys.map((item) => messageList[item]);
							showApiMsgs(messages, 'error');
						}
					}
				})
				.catch((_error: any) => {
					showApiMsgs(t('internalServerError'), 'error');
				});
		}
		setModalProps({
			open: false,
			type: '',
			message: '',
			module: '',
			details: { teamId: 0, teamName: '' },
			actionType: '',
		});
	};

	const showApiMsgs = (msg: any, variant: any) => {
		enqueueSnackbar(msg, {
			variant: variant,
			autoHideDuration: 2000,
		});
	};

	return (
		<Fragment>
			<OKRButton className='kebab-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper
				className='popper-menu-list okr-list-popper-menu'
				open={openMenu}
				anchorEl={anchorEl}
				placement={poperPlacement || 'bottom-end'}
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
									{!isLocked &&
									!currentUser &&
									((team?.keyCount && team?.keyCount > 0) || (team?.keyResultCount && team?.keyResultCount > 0))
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

			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
