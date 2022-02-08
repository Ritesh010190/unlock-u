import React, { useEffect, useState } from 'react';
import { Avatar, Box, Chip, ClickAwayListener, Paper } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { LeaderIcon } from '../svg/formElementIcons';
import { SearchUserPopover } from '../../V2/Goals/SearchUserPopover';
import { SearchUsers } from '../../Common/SearchUsers';
import { CrossIcon } from '../svg/CommonSvgIcon';

export const QuickSearchPopover: React.FC<any> = (props) => {
	const { onSelectedUser, leader } = props;
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const { t } = useTranslation();

	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
		const element = document.getElementById('leader-btn');
		console.log(element);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
		}
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	const handleClose = (event: any) => {
		setAddUserAnchorEl(null);
		setAddUserOpen(false);
	};
	return (
		<>
			<Box className='leader-detail user-quick-search-type1'>
				{leader.firstName ? (
					<Box>
						{/* <Chip
							className={'chip'}
							label={`${leader.firstName} ${leader.lastName}`}
							component='h2'
							onDelete={() => {
								onSelectedUser({
									firstName: '',
									lastName: '',
									employeeId: '',
									imagePath: '',
								});
							}}
						/> */}
						<Chip
							avatar={<Avatar src={''}>GM</Avatar>}
							label={`${leader.firstName} ${leader.lastName}`}
							className='chip-avatar'
							deleteIcon={
								<span>
									<CrossIcon />
								</span>
							}
							onDelete={() => {
								onSelectedUser({
									firstName: '',
									lastName: '',
									employeeId: '',
									imagePath: '',
								});
							}}
						/>
					</Box>
				) : (
					<OKRButton
						id='leader-btn'
						className={`btn-link ${addUserOpen ? 'active' : ''}`}
						icon={<LeaderIcon />}
						text={'Leader'}
						handleClick={(e) => handleAddUsersClick(e)}
					/>
				)}
				{addUserOpen && (
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='user-quick-search-popover'>
							<Box className='connnector-icon'></Box>
							<Box className='search-user-inner'>
								<SearchUsers
									module={'myGoal'}
									{...props}
									onSelectedUser={onSelectedUser}
									defaultFocus={true}
									onInputChange={handleSearchUserInputChange}
									placeHolderText={t('searchLeader')}
								/>
							</Box>
						</Box>
					</ClickAwayListener>
				)}
			</Box>

			{/* <SearchUserPopover
					{...props}
					addContributorAnchorEl={addUserAnchorEl}
					addContributorOpen={addUserOpen}
					setAddContributorOpen={setAddUserOpen}
					setAddContributorAnchorEl={setAddUserAnchorEl}
					isCustomStyle={customStyle}
					onSelectedUser={(user: any) => {
						onSelectedUser(user[0]);
						setAddUserAnchorEl(null);
						setAddUserOpen(false);
					}}
					handleSearchUserInputChange={handleSearchUserInputChange}
					addUserInRole={true} //Flag to role only
					popperAddClassName={'user-quick-search-popover'}
				/> */}
		</>
	);
};
