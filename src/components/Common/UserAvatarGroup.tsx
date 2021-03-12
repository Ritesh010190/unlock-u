import React from 'react';
import { Avatar, Box } from '@material-ui/core';
import { AddIconSvg, ProfileIcon } from '../../config/svg/CommonSvg';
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
	loginUserAvatar?: any;
	currentUser?: any;
}

export const UserAvatarGroup: React.FC<UserAvatarGroupProps> = (props) => {
	const {
		contributorDetails,
		handleAddUserClick,
		avatarClassName,
		isButtonVisible,
		isButtonDisable,
		max,
		loginUserAvatar,
		currentUser,
	} = props;

	return (
		<Box className='contributors'>
			<Box className='contributors-avatar-group'>
				{loginUserAvatar && (
					<Avatar
						className='contributor-owner'
						key={`user-icon-${loginUserAvatar.employeeId}`}
						alt={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
						src={loginUserAvatar.imagePath || ''}
					>
						{getUserName({
							firstName: loginUserAvatar.firstName || '',
							lastName: loginUserAvatar.lastName || '',
							fullName: loginUserAvatar.fullName || '',
						})}
					</Avatar>
				)}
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
					!loginUserAvatar && (
						<Avatar className='avatar-default'>
							<ProfileIcon />
						</Avatar>
					)
				)}
				{isButtonVisible && !currentUser ? (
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
			<Box className='contributor-avatar-group-details'></Box>
		</Box>
	);
};
