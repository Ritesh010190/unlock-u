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
		isButtonVisible,
		customClass,
		hideList,
		setHideList,
	} = props;
	return (
		<OKRPopover
			popperClassName={`search-contributor-popup ${popperAddClassName}`}
			popperInnerClass={'search-contributor-inner'}
			addButtonClassName='add-btn3'
			isButtonVisible={isButtonVisible !== undefined ? isButtonVisible : true}
			anchorEl={addContributorAnchorEl}
			open={addContributorOpen}
			setOpen={setAddContributorOpen}
			setAnchorEl={setAddContributorAnchorEl}
			handlePopperClose={() => {}}
			useCustomStyle={isCustomStyle}
			popperAnchorOrigin={popperAnchorOrigin}
		>
			<SearchUsers
				module={'myGoal'}
				{...props}
				onSelectedUser={onSelectedUser}
				defaultFocus={true}
				onInputChange={handleSearchUserInputChange}
				placeHolderText={searchPlaceHolderText}
				customClass={customClass ? customClass : ''}
				hideList={hideList ? hideList : false}
				setHideList = {setHideList}
			/>
		</OKRPopover>
	);
};
