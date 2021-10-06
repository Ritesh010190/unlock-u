import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Paper,
	Popper,
	Grow,
	ClickAwayListener,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Button,
} from '@material-ui/core';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { AlignObjectiveIcon, SetGoalIcon } from '../../../config/svg/MyGoalSvg';
import { SearchUserPopover } from '../../V2/Goals/SearchUserPopover';
import { USER_VIEW, HOME } from '../../../config/app-url';
import { getLocalStorageItem, removeLocalStorageItem, setLocalStorageItem } from '../../../services/StorageService';
import { getCurrentUserDetails, isCurrentCycle } from '../../../config/utils';
import { Enums } from '../../../config/enums';

export interface CreateAlignOkrProps {
	showAddGoalForm?: (hideShowFlag: Boolean) => void;
	history?: any;
	updateRoute?: (route: string) => void;
	resetOkr: () => void;
	listOkrResult?: any;
}
export const CreateAlignOkr: React.FC<any> = (props) => {
	const { showAddGoalForm, isTeamSearch, currentCycleId, getMyTeamDetails } = props;
	const { t } = useTranslation();

	const [addContributorOpen, setAddContributorOpen] = useState<boolean>(false);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = useState<HTMLElement | null>(null);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [open, setOpen] = useState<boolean>(false);

	const isLocked = props.listOkrResult && props.listOkrResult.isLocked;
	const currentUser = getCurrentUserDetails();
	const currentYear = getLocalStorageItem('currentYear') || null;
	const year: any = getLocalStorageItem('year') || null;
	const anchorRef = useRef<HTMLButtonElement>(null);
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');

	const onHandleAddUserClick = (event: any) => {
		setCustomStyle(false);
		setAddContributorAnchorEl(addContributorAnchorEl ? null : anchorEl || event.currentTarget);
		setAddContributorOpen(true);
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	const onSelectedUser = (selected: any, ref?: any) => {
		if (Boolean(selected) && selected.length) {
			if (selected.isLeaderClicked === true) {
				setLocalStorageItem('currentUser', JSON.stringify(selected[0]));
				props.resetOkr();
				props.history.push(USER_VIEW);
				props.updateRoute(USER_VIEW);
			} else {
				if (selected[0]?.searchType && selected[0]?.searchType === 2) {
					setLocalStorageItem('currentSearchedTeam', JSON.stringify(selected[0]));
					setLocalStorageItem('currentSearchedTeamId', JSON.stringify(selected[0].organisationId));
					setLocalStorageItem('currentSearchedTeamData', JSON.stringify(selected[0]));
					props.resetOkr();
					props.history.push(HOME);
					props.updateRoute(HOME);
				} else {
					setLocalStorageItem('currentUser', JSON.stringify(selected[0]));
					props.resetOkr();
					props.history.push(USER_VIEW);
					props.updateRoute(USER_VIEW);
				}
			}
		}
	};

	const scrollTo = (e: any) => {
		let element = document.getElementById('dashboard');
		if (element) {
			let eleHeight = element!.offsetHeight;
			let topPos = element!.offsetTop;
			let finalPos = topPos + eleHeight;
			//topPos = topPos ? topPos - 50 : 0;

			setTimeout(function () {
				window.scroll({ top: finalPos - 120, left: 0, behavior: 'smooth' });
			}, 500);
		}
	};

	const handleToggle = (event: React.MouseEvent<HTMLElement>) => {
		if (year !== currentYear) {
			window.location.reload();
			setAnchorEl(null);
			setOpen(false);
		} else {
			setAnchorEl(anchorEl ? null : event.currentTarget);
			setOpen(anchorEl ? false : true);
		}
	};
	const closePopup = () => {
		setAnchorEl(null);
		setOpen(false);
	};
	//const createNew = getLocalStorageItem('createNew') || '';
	useEffect(() => {
		//const createNew = getLocalStorageItem('createNew') || '';
		//if (createNew === 'active') {
		//console.log(createNew);
		//showAddGoalForm(true);
		//removeLocalStorageItem(createNew);
		//}
	});
	return (
		<React.Fragment>
			{!isLocked && !currentUser && isCurrentCycle() && (
				<Button
					className={open || addContributorOpen ? 'add-btn active' : 'add-btn'}
					color='primary'
					ref={anchorRef}
					onClick={handleToggle}
				>
					<AddIconSvg />
				</Button>
			)}

			<Popper className='my-goal-actions' open={open || false} anchorEl={anchorEl} placement={'bottom-end'} transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={() => closePopup()}>
								<List>
									<ListItem
										className='align-to-colleague'
										onClick={(e) => {
											onHandleAddUserClick(e);
											closePopup();
										}}
									>
										<ListItemAvatar>
											<AlignObjectiveIcon />
										</ListItemAvatar>
										<ListItemText primary={t('contributeToColleague')} />
									</ListItem>
									<ListItem
										className='set-new-goal'
										onClick={(e) => {
											closePopup();
											showAddGoalForm(true);
											scrollTo(e);
										}}
									>
										<ListItemAvatar>
											<SetGoalIcon />
										</ListItemAvatar>
										<ListItemText primary={t('createGoalLabel')} />
									</ListItem>
								</List>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
			<SearchUserPopover
				{...props}
				popperAddClassName={'search-add-contributor-popup'}
				addContributorAnchorEl={addContributorAnchorEl}
				addContributorOpen={addContributorOpen}
				setAddContributorOpen={setAddContributorOpen}
				setAddContributorAnchorEl={setAddContributorAnchorEl}
				isCustomStyle={customStyle}
				onSelectedUser={onSelectedUser}
				popperAnchorOrigin={{
					vertical: 'bottom',
					horizontal: 'right',
				}}
				searchPlaceHolderText={isTeamSearch ? t('SearchTeamColleague') : t('SearchEmployee')}
				handleSearchUserInputChange={handleSearchUserInputChange}
				isTeamSearch={isTeamSearch ? isTeamSearch : false}
			/>
		</React.Fragment>
	);
};
