import React, { Fragment, useState } from 'react';
import { Avatar, Badge, Box, Typography } from '@material-ui/core';
import { AddIconSvg, ProfileIcon } from '../../config/svg/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import { OKRButton } from './OKRButton';
import { AvatarGroup } from '@material-ui/lab';
import { ContributorsListPopover } from './ContributorsListPopover';
import { checkPermission } from '../../config/rolePermission';
import { assignOkr } from '../Admin/AdminConstant';

interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	image?: string;
	fullName?: String;
	isSource?: boolean;
	teamId?: String | Number;
	krStatusId?: String | Number;
}
interface UserAvatarGroupNewProps {
	contributorDetails?: Array<ContributorDetailsProps>;
	handleAddUserClick?: (event: any) => void;
	addButtonClassName?: string;
	avatarClassName?: string;
	avatarGroupClassName?: string;
	isButtonVisible?: Boolean;
	isButtonDisable?: boolean;
	max: number;
	loginUserAvatar?: any;
	showLoginUserAvatar?: any;
	currentUser?: any;
	contributorDetailsType?: boolean;
	isOnHoverVisible?: Boolean;
	poperContainer?: Boolean;
	contributorClassName?: any;
	diagramInstance?: any;
	alignmentMapTab?: any;
	virtualAlignmentList?: any;
	virtualAlignmentListPopUp?: any;
	getVirtuals?: any;
	showEditHeader?: boolean;
	onEditHeaderclick?: (event: any) => void;
	hideScore?: boolean;
	hideLinks?: boolean;
	doNotAllowUserSelection?: boolean;
	showTeamDetails?: boolean;
	isCoach?: boolean;
	t?: (event: any) => void;
	showTarget?: any;
	popoverNoModifiers?: any;
	actionLevel?: any;
	getPermissionResult?: any;
	tooltipText?: string;
	buttonType?: string;
	kr?: any;
	fullEmailId?: boolean;
}

export const UserAvatarGroupNew: React.FC<UserAvatarGroupNewProps> = (props) => {
	const {
		contributorDetails,
		handleAddUserClick,
		addButtonClassName,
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
		diagramInstance,
		alignmentMapTab,
		virtualAlignmentList,
		virtualAlignmentListPopUp,
		getVirtuals,
		onEditHeaderclick,
		hideLinks,
		hideScore,
		doNotAllowUserSelection,
		showTeamDetails,
		t,
		isCoach,
		showTarget,
		popoverNoModifiers,
		actionLevel,
		getPermissionResult,
		tooltipText,
		buttonType,
		kr,
		fullEmailId,
	} = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [scaleValue, setScaleValue] = useState<any>(1);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
		if (diagramInstance) {
			setScaleValue(scaleValue ? diagramInstance.scrollSettings.currentZoom : 1);
		}
	};
	const [popupView, setPopupView] = useState<Number>(0);

	const handleTabChange = (e: any, view: Number) => {
		e.preventDefault();
		setPopupView(view);
		if (view === 1) {
			getVirtuals();
		}
	};

	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
		setPopupView(0);
	};
	const onEditHeaderclicked = (e: any) => {
		if (onEditHeaderclick) {
			handleClose();
			onEditHeaderclick(e);
		}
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
						<>
							<Badge
								color='primary'
								badgeContent={
									contributorDetails && contributorDetails.length > 0 ? (
										<Typography component='span'>+{contributorDetails && contributorDetails.length}</Typography>
									) : (
										<></>
									)
								}
								invisible={contributorDetails && contributorDetails.length > 0 ? false : true}
							>
								<Avatar
									className='contributor-owner'
									key={`user-icon-${loginUserAvatar.employeeId}`}
									alt={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
									src={loginUserAvatar.imagePath || loginUserAvatar.image || ''}
								>
									{getUserName({
										firstName: loginUserAvatar.firstName || '',
										lastName: loginUserAvatar.lastName || '',
										fullName: loginUserAvatar.fullName || '',
									})}
								</Avatar>
							</Badge>
						</>
					) : (
						<>
							<Badge
								color='primary'
								badgeContent={
									contributorDetails && contributorDetails.length > 0 ? (
										<Typography component='span'>+{contributorDetails && contributorDetails.length}</Typography>
									) : (
										<></>
									)
								}
								invisible={contributorDetails && contributorDetails.length > 0 ? false : true}
							>
								<Avatar>
									{getUserName({
										firstName: loginUserAvatar.firstName || '',
										lastName: loginUserAvatar.lastName || '',
										fullName: loginUserAvatar.fullName || '',
									})}
								</Avatar>
							</Badge>
						</>
					))}
				{contributorDetailsType && (
					<ContributorsListPopover
						{...props}
						t={t}
						open={open}
						setOpen={setOpen}
						anchorEl={anchorEl}
						setAnchorEl={setAnchorEl}
						contributorDetails={contributorDetails}
						loginUserAvatar={loginUserAvatar}
						poperContainer={poperContainer}
						contributorClassName={contributorClassName}
						scaleValue={scaleValue}
						alignmentMapPopover={alignmentMapTab ? true : false}n
						popupView={popupView}
						handleTabChange={handleTabChange}
						virtualAlignmentListPopUp={virtualAlignmentListPopUp}
						onEditHeaderclick={onEditHeaderclicked}
						hideScore={hideScore}
						hideLinks={hideLinks}
						doNotAllowUserSelection={doNotAllowUserSelection}
						showTeamDetails={showTeamDetails}
						showTarget={showTarget ? true : false}
						popoverNoModifiers={popoverNoModifiers ? true : false}
						actionLevel={actionLevel}
						fullEmailId={fullEmailId}
					/>
				)}
			</Box>
			{checkPermission(getPermissionResult?.employeePermissions, assignOkr) && isButtonVisible && !currentUser ? (
				<OKRButton
					className={`add-btn2 ${isButtonDisable ? addButtonClassName : ''}`}
					icon={<AddIconSvg />}
					color='primary'
					title={tooltipText || 'Assign a contributor'}
					handleClick={handleAddUserClick}
					disabled={isButtonDisable}
					buttonType={buttonType}
					id={`assign-contributor-btn-${kr.goalKeyId}`}
				/>
			) : (
				<></>
			)}
		</Box>
	);
};
