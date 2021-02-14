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
		<Box className='contributors'>
			<Box display='flex' className='contributors-avatar-group'>
				{contributorDetails && contributorDetails.length ? (
					<AvatarGroup max={max || 10} className='contributor-list'>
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
					<AvatarGroup max={max || 10} className='contributor-list'>
						<Avatar className={avatarClassName}></Avatar>
						<Avatar className={avatarClassName}></Avatar>
						<Avatar className={avatarClassName}></Avatar>
					</AvatarGroup>
				)}
				{isButtonVisible ? (
					<OKRButton
						className='add-btn2'
						icon={<AddIconSvg />}
						color='primary'
						handleClick={handleAddUserClick}
						disabled={isButtonDisable}
					/>
				) : (
					<></>
				)}
			</Box>
		</Box>
	);
};
