import React, { useState } from 'react';
import { Avatar, Box } from '@material-ui/core';
import { AddIconSvg, ProfileIcon } from '../../config/svg/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import { OKRButton } from './OKRButton';
import { AvatarGroup } from '@material-ui/lab';
import { ContributorsListPopover } from './ContributorsListPopover';

interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	image?: string;
	fullName?: String;
	isSource?: boolean;
	teamId?: String | Number;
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
	showLoginUserAvatar?: any;
	currentUser?: any;
	contributorDetailsType?: boolean;
	isOnHoverVisible?: Boolean;
	poperContainer?: Boolean;
	contributorClassName?: any;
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
		contributorDetailsType,
		isOnHoverVisible = true,
		showLoginUserAvatar = true,
		poperContainer,
		contributorClassName,
	} = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};

	return (
		<Box className='contributors'>
			<Box
				display='flex'
				className='contributors-avatar-group'
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				onMouseOver={isOnHoverVisible && handleOpen}
				onMouseLeave={isOnHoverVisible && handleClose}
			>
				{Boolean(loginUserAvatar) &&
					loginUserAvatar &&
					(loginUserAvatar.imagePath || loginUserAvatar.image ? (
						<Avatar
							className='contributor-owner'
							key={`user-icon-${loginUserAvatar.employeeId}`}
							alt={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
							src={loginUserAvatar.imagePath || loginUserAvatar.image || ''}
						/>
					) : (
						<Avatar
							className='contributor-owner'
							key={`user-icon-${loginUserAvatar.employeeId}`}
							// style={{
							// 	backgroundColor: getRandomBackgroundColor(loginUserAvatar.backGroundColorCode),
							// 	color: getRandomColor(loginUserAvatar.colorCode),
							// }}
						>
							{getUserName({
								firstName: loginUserAvatar.firstName || '',
								lastName: loginUserAvatar.lastName || '',
								fullName: loginUserAvatar.fullName || '',
							})}
						</Avatar>
					))}
				{contributorDetails && contributorDetails.length ? (
					<AvatarGroup max={max || 10} className='contributor-list'>
						{contributorDetails.map(
							(item: ContributorDetailsProps) =>
								item &&
								!item.isSource &&
								(item.employeeId || item.teamId) &&
								(item.imagePath || item.image ? (
									<Avatar
										className={`${contributorDetails.length <= 3 ? 'removeBlue' : avatarClassName}`}
										key={`user-icon-${item.employeeId}`}
										alt={`${item.firstName} ${item.lastName}`}
										src={item.imagePath || item.image || ''}
									/>
								) : (
									<Avatar
										className={`${contributorDetails.length <= 3 ? 'removeBlue' : avatarClassName}`}
										key={`user-icon-${item.employeeId}`}
										// style={{
										// 	backgroundColor: getRandomBackgroundColor(loginUserAvatar.backGroundColorCode),
										// 	color: getRandomColor(loginUserAvatar.colorCode),
										// }}
									>
										{getUserName({
											firstName: item.firstName || '',
											lastName: item.lastName || '',
											fullName: item.fullName || '',
										})}
									</Avatar>
								))
						)}
					</AvatarGroup>
				) : (
					!loginUserAvatar &&
					showLoginUserAvatar && (
						<Avatar className='avatar-default'>
							<ProfileIcon />
						</Avatar>
					)
				)}
				{contributorDetailsType && (
					<ContributorsListPopover
						{...props}
						open={open}
						setOpen={setOpen}
						anchorEl={anchorEl}
						setAnchorEl={setAnchorEl}
						contributorDetails={contributorDetails}
						loginUserAvatar={loginUserAvatar}
						poperContainer={poperContainer}
						contributorClassName={contributorClassName}
					/>
				)}
			</Box>
			{isButtonVisible && !currentUser ? (
				<OKRButton
					className='add-btn2'
					icon={<AddIconSvg />}
					color='primary'
					title={'Assign Contributor'}
					handleClick={handleAddUserClick}
					disabled={isButtonDisable}
				/>
			) : (
				<></>
			)}
		</Box>
	);
};
