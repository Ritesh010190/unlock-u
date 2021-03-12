import React, { useState } from 'react';
import { Avatar, Box } from '@material-ui/core';
import { AddIconSvg, ProfileIcon } from '../../config/svg/CommonSvg';
import { getUserName } from '../../config/utils';
import { OKRButton } from './OKRButton';
import { AvatarGroup } from '@material-ui/lab';
import { ContributorsListPopover } from './ContributorsListPopover';
import { clone } from 'lodash';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	isSource?: boolean;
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
	type?: any;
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
		type,
	} = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);

	const goalType = type || 'okr';
	const sourceContributor = contributorDetails && clone(contributorDetails).filter((item) => item.isSource);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	console.log(loginUserAvatar);
	console.log(currentUser);
	return (
		<Box className='contributors'>
			<Box
				display='flex'
				className='contributors-avatar-group'
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				onMouseOver={handleOpen}
				onMouseLeave={handleClose}
			>
				{loginUserAvatar && goalType !== 'kr' && (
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
				{sourceContributor &&
					sourceContributor.map((item: any) => (
						<Avatar
							className='contributor-owner'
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
					))}

				{contributorDetails && contributorDetails.length ? (
					<AvatarGroup max={max || 10} className='contributor-list'>
						{contributorDetails.map(
							(item: ContributorDetailsProps) =>
								item &&
								!item.isSource &&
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
				<ContributorsListPopover
					open={open}
					setOpen={setOpen}
					anchorEl={anchorEl}
					setAnchorEl={setAnchorEl}
					contributorDetails={contributorDetails}
					loginUserAvatar={loginUserAvatar}
				/>
			</Box>
		</Box>
	);
};
