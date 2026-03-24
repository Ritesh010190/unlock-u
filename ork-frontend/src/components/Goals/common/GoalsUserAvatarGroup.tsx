import React, { Fragment, useState } from 'react';
import { AddIconSvg, ProfileIcon } from '../assets/icons/CommonSvg';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../utils/goalUtils';
import { OKRButton } from './GoalsButton';
import { ContributorsListPopover } from '../bridges/ContributorsListPopover';
import { checkPermission } from '../../../config/rolePermission';
import { assignOkr } from '../bridges/AdminConstant';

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
	backGroundColorCode?: string;
	colorCode?: string;
}

const GoalsAvatar: React.FC<{
	src?: string;
	alt?: string;
	className?: string;
	style?: React.CSSProperties;
	children?: React.ReactNode;
}> = ({ src, alt, className = '', style, children }) => {
	return (
		// <div
		// 	className={`w-[30px] h-[30px] rounded-full overflow-hidden flex items-center justify-center text-[11px] font-bold bg-okr-bg-info text-okr-tags border-2 border-white shrink-0 ${className}`}
		// 	style={style}
		// >
		// 	{src ? <img src={src} alt={alt} className='w-full h-full object-cover' /> : children}
		// </div>
		<Avatar
			className={`w-[30px] h-[30px] rounded-full overflow-hidden flex items-center justify-center text-[11px] font-bold bg-okr-bg-info text-okr-tags border-2 border-white shrink-0 ${className}`}
			style={style}
			src={src}
			alt={alt}
		/>
	);
};

export const UserAvatarGroup: React.FC<any> = (props) => {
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
		avatarView = 'avatar',
		showContributorGroup = true,
	} = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [scaleValue, setScaleValue] = useState<any>(1);
	const [popupView, setPopupView] = useState<Number>(0);

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
		if (diagramInstance) {
			setScaleValue(scaleValue ? diagramInstance.scrollSettings.currentZoom : 1);
		}
	};

	const handleTabChange = (e: any, view: Number) => {
		e.preventDefault();
		setPopupView(view);
		if (view === 1) getVirtuals();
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

	const renderAvatar = (user: any, className?: string) => {
		const name = getUserName({
			firstName: user.firstName || '',
			lastName: user.lastName || '',
			fullName: user.fullName || '',
		});
		const src = user.imagePath || user.image || '';
		return (
			<GoalsAvatar
				className={className || ''}
				src={src || undefined}
				alt={`${user.firstName} ${user.lastName}`}
				style={
					!src
						? {
								backgroundColor: getRandomBackgroundColor(user.backGroundColorCode),
								color: getRandomColor(user.colorCode),
						  }
						: undefined
				}
			>
				{!src && name}
			</GoalsAvatar>
		);
	};

	const maxDisplay = max || 10;
	const visibleContributors = contributorDetails ? contributorDetails.slice(0, maxDisplay - 1) : [];
	const remainingCount = contributorDetails ? contributorDetails.length - visibleContributors.length : 0;

	return (
		<div className='contributors'>
			<div
				className='flex contributors-avatar-group'
				aria-owns={open ? 'mouse-over-popover' : undefined}
				aria-haspopup='true'
				onMouseOver={isOnHoverVisible ? handleOpen : undefined}
				onMouseLeave={isOnHoverVisible ? handleClose : undefined}
			>
				{/* Badge view (avatar with +N count) */}
				{avatarView === 'badge' && Boolean(loginUserAvatar) && loginUserAvatar && (
					<div className='relative inline-flex'>
						{renderAvatar(loginUserAvatar, 'contributor-owner')}
						{contributorDetails && contributorDetails.length > 0 && (
							<span className='absolute -top-1 -right-1 bg-okr-primary text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1'>
								+{contributorDetails.length}
							</span>
						)}
					</div>
				)}

				{/* Standard avatar view (login user avatar) */}
				{avatarView !== 'badge' &&
					Boolean(loginUserAvatar) &&
					loginUserAvatar &&
					renderAvatar(loginUserAvatar, 'contributor-owner')}

				{/* Coach avatar */}
				{Boolean(isCoach) &&
					contributorDetails &&
					contributorDetails.length > 0 &&
					renderAvatar(contributorDetails[0], 'contributor-owner')}

				{/* Contributor group (stacked avatars) */}
				{showContributorGroup && !isCoach && (
					<Fragment>
						{contributorDetails && contributorDetails.length ? (
							<div
								className={`flex -space-x-2 contributor-list ${
									contributorDetails.length - (maxDisplay - 1) > 9 ? 'not-two-digit' : ''
								}`}
							>
								{visibleContributors.map((item: ContributorDetailsProps, idx: number) =>
									showTarget && item.krStatusId === 3 ? (
										<GoalsAvatar key={`av-${idx}`} className='avatar-decline opacity-50' />
									) : (
										<GoalsAvatar
											key={`av-${item.employeeId}-${idx}`}
											className={contributorDetails.length <= 10 ? 'removeBlue' : avatarClassName || ''}
											src={item.imagePath || item.image || '' || undefined}
											alt={`${item.firstName} ${item.lastName}`}
											style={
												!(item.imagePath || item.image)
													? {
															backgroundColor: getRandomBackgroundColor((item as any).backGroundColorCode),
															color: getRandomColor((item as any).colorCode),
													  }
													: undefined
											}
										>
											{!(item.imagePath || item.image) &&
												getUserName({
													firstName: item.firstName || '',
													lastName: item.lastName || '',
													fullName: item.fullName || '',
												})}
										</GoalsAvatar>
									)
								)}
								{remainingCount > 0 && (
									<div className='w-[18px] h-[18px] rounded-full bg-okr-primary text-white text-[9px] font-bold flex items-center justify-center border-0 shrink-0 z-[22] mt-[1px]'>
										+{remainingCount}
									</div>
								)}
							</div>
						) : (
							!loginUserAvatar &&
							showLoginUserAvatar && (
								<GoalsAvatar className='avatar-default bg-okr-bg-info'>
									<ProfileIcon />
								</GoalsAvatar>
							)
						)}
					</Fragment>
				)}

				{/* Contributors list popover (bridge — still uses MUI internally) */}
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
						alignmentMapPopover={alignmentMapTab ? true : false}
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
			</div>
			{checkPermission(getPermissionResult?.employeePermissions, assignOkr) && isButtonVisible && !currentUser ? (
				<OKRButton
					className={`add-btn2 ${isButtonDisable ? addButtonClassName : ''}`}
					icon={<AddIconSvg />}
					color='primary'
					title={tooltipText || 'Assign a contributor'}
					handleClick={handleAddUserClick}
					disabled={isButtonDisable}
					buttonType={buttonType}
					id={`assign-contributor-btn-${kr?.goalKeyId}`}
				/>
			) : (
				<></>
			)}
		</div>
	);
};
