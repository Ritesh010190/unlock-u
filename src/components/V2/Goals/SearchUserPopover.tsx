import React from 'react';
import { OKRPopover } from '../../Common/OKRPopover';
import { SearchUsers } from '../../Common/SearchUsers';

export const SearchUserPopover: React.FC<any> = (props) => {
	const {
		addContributorAnchorEl,
		addContributorOpen,
		setAddContributorOpen,
		setAddContributorAnchorEl,
		isCustomStyle,
		onSelectedUser,
		handleSearchUserInputChange,
		popperAddClassName,
		popperAnchorOrigin,
		searchPlaceHolderText,
		addUserInRole,
	} = props;
	return (
		<OKRPopover
			popperClassName={addUserInRole ? popperAddClassName : `search-contributor-popup ${popperAddClassName}`}
			popperInnerClass={addUserInRole ? 'search-user-inner' : 'search-contributor-inner'}
			addButtonClassName={addUserInRole ? '' : 'icon-search'}
			isButtonVisible={true}
			anchorEl={addContributorAnchorEl}
			open={addContributorOpen}
			setOpen={setAddContributorOpen}
			setAnchorEl={setAddContributorAnchorEl}
			handlePopperClose={() => {}}
			useCustomStyle={isCustomStyle}
			popperAnchorOrigin={popperAnchorOrigin}
			{...props}
		>
			<SearchUsers
				module={'myGoal'}
				{...props}
				onSelectedUser={onSelectedUser}
				defaultFocus={true}
				onInputChange={handleSearchUserInputChange}
				placeHolderText={searchPlaceHolderText}
			/>
		</OKRPopover>
	);
};
