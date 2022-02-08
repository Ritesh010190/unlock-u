import React, { useEffect, useState } from 'react';
import { Box, Chip } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { LeaderIcon } from '../svg/formElementIcons';
import { SearchUserPopover } from '../../V2/Goals/SearchUserPopover';

export const QuickSearchPopover: React.FC<any> = (props) => {
	const { onSelectedUser, leader } = props;
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const { t } = useTranslation();

	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	return (
		<>
			<Box className='leader-detail'>
				{leader.firstName ? (
					<Box>
						<Chip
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
						/>
					</Box>
				) : (
					<OKRButton
						id='leader-btn'
						className='btn-link'
						icon={<LeaderIcon />}
						text={'Leader'}
						handleClick={(e) => handleAddUsersClick(e)}
					/>
				)}
			</Box>
			<Box className='user-quick-search'>
				<SearchUserPopover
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
				/>
			</Box>
		</>
	);
};
