import React from 'react';
import { Avatar, Box } from '@material-ui/core';
import { AddIconSvg } from '../../config/svg/CommonSvg';
import { getUserName } from '../../config/utils';
import { OKRButton } from './OKRButton';
import { AvatarGroup } from '@material-ui/lab';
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
	avatarGroupClassName?: string;
	isButtonVisible?: Boolean;
	isButtonDisable?: boolean;
	max?: number;
}

export const UserAvatarGroup: React.FC<UserAvatarGroupProps> = (props) => {
	const {
		contributorDetails,
		handleAddUserClick,
		addButtonClassName,
		avatarClassName,
		avatarGroupClassName,
		isButtonVisible,
		isButtonDisable,
		max,
	} = props;

	return (
		<Box display='flex' className={avatarGroupClassName}>
			{contributorDetails && contributorDetails.length ? (
				<AvatarGroup max={max || 10}>
					{contributorDetails.map(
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
					)}
				</AvatarGroup>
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
