import React from 'react';
import { OKRPopover } from '../../Common/OKRPopover';
import { SearchUsers } from '../../Common/SearchUsers';

export const SearchOwnerPopover: React.FC<any> = (props) => {
	const {
		addContributorAnchorEl,
		addContributorOpen,
		setAddContributorOpen,
		setAddContributorAnchorEl,
		isCustomStyle,
		onSelectedUser,
		handleSearchUserInputChange,
		searchPlaceHolderText,
		linkObjectiveData,
		showTeamsUsersOnly,
		linkSelectedOwner,
	} = props;

	return (
		<OKRPopover
			popperClassName={'search-owner-popup'}
			popperInnerClass={'search-contributor-inner'}
			isButtonVisible={false}
			anchorEl={addContributorAnchorEl}
			open={addContributorOpen}
			setOpen={setAddContributorOpen}
			setAnchorEl={setAddContributorAnchorEl}
			handlePopperClose={() => {}}
			useCustomStyle={isCustomStyle}
			popperAnchorOrigin={{ vertical: 'top', horizontal: 'left' }}
			popperTransformOrigin={{ vertical: 'top', horizontal: 'left' }}
		>
			<SearchUsers
				module={'myGoal'}
				{...props}
				onSelectedUser={onSelectedUser}
				defaultFocus={true}
				onInputChange={handleSearchUserInputChange}
				placeHolderText={searchPlaceHolderText}
				linkObjectiveData={linkObjectiveData}
				showTeamsUsersOnly={showTeamsUsersOnly}
				linkSelectedOwner={linkSelectedOwner}
			/>
		</OKRPopover>
	);
};
