import React from 'react';
import { Avatar, Box } from '@material-ui/core';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { getUserName } from '../../config/utils';
import { OKRButton } from './OKRButton';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
}
interface UserAvatarGroupProps {
	contributorDetails?: Array<ContributorDetailsProps>;
	handleAddUserClick?: (event: any) => void;
	addButtonClassName?: string;
	avatarClassName?: string;
	isButtonVisible?: Boolean;
	isButtonDisable?: boolean;
}

export const UserAvatarGroup: React.FC<UserAvatarGroupProps> = (props) => {
	const {
		contributorDetails,
		handleAddUserClick,
		addButtonClassName,
		avatarClassName,
		isButtonVisible,
		isButtonDisable,
	} = props;

	return (
		<Box display='flex'>
			{contributorDetails && contributorDetails.length ? (
				contributorDetails.map(
					(item: ContributorDetailsProps) =>
						item &&
						item.employeeId && (
							<Avatar
								className={avatarClassName}
								key={`user-icon-${item.employeeId}`}
								alt={`${item.firstName} ${item.lastName}`}
								src={item.imagePath || ''}
							>
								{getUserName({
									firstName: item.firstName || '',
									lastName: item.lastName || '',
									fullName: item.fullName || '',
								})}
							</Avatar>
						)
				)
			) : (
				<></>
			)}
			{isButtonVisible ? (
				<OKRButton
					className={addButtonClassName || ''}
					icon={<AddIconSvg />}
					color='primary'
					handleClick={handleAddUserClick}
					disabled={isButtonDisable}
				/>
			) : (
				<></>
			)}
		</Box>
	);
};
