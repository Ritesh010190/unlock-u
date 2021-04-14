import * as React from 'react';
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
} from '@material-ui/core';
import { AlignObjectiveIcon, SetGoalIcon } from '../../../config/svg/MyGoalSvg';
import { PageHeaderProps } from './dataTypes';
import { USER_VIEW } from '../../../config/app-url';
import { setLocalStorageItem } from '../../../services/StorageService';
import { SearchUserPopover } from '../../V2/Goals/SearchUserPopover';

export const GoalsActionItem: React.FC<PageHeaderProps> = (props) => {
	const { open, anchorEl, closePopup, showAddGoalForm, scrollTo } = props;
	const { t } = useTranslation();
	const [addContributorOpen, setAddContributorOpen] = React.useState<boolean>(false);
	const [addContributorAnchorEl, setAddContributorAnchorEl] = React.useState<HTMLElement | null>(null);
	const [customStyle, setCustomStyle] = React.useState<Boolean>(false);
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

	const onSelectedUser = (selected: any) => {
		if (Boolean(selected) && selected.length) {
			setLocalStorageItem('currentUser', JSON.stringify(selected[0]));
			props.resetOkr();
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};
	return (
		<React.Fragment>
			<Popper className='my-goal-actions' open={open || false} anchorEl={anchorEl} placement={'bottom-end'} transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							{/* <GoalsActionItem closePopup={closePopup} {...props} showAddGoalForm={showAddGoalForm} /> */}
							<ClickAwayListener onClickAway={() => closePopup()}>
								<List>
									<ListItem
										className='align-to-colleague'
										onClick={(e) => {
											//closePopup();
											onHandleAddUserClick(e);
											closePopup();
											//showAddGoalForm(false);
											//setShowAlignGoal(true);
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
											scrollTo();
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
				searchPlaceHolderText={t('SearchEmployee')}
				handleSearchUserInputChange={handleSearchUserInputChange}
			/>
		</React.Fragment>
	);
};
