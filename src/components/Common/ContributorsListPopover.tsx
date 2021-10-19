import React, { Fragment, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import {
	getOkrProgressDetails,
	getRandomBackgroundColor,
	getRandomColor,
	getTime,
	getUserDetails,
	getUserName,
} from '../../config/utils';
import { EditIcon, ExternalContributorIcon, LinkIcon, VirtualLinkContributorIcon } from '../../config/svg/CommonSvg';
import { USER_VIEW } from '../../config/app-url';
import { setLocalStorageItem } from '../../services/StorageService';
import { OKRButton } from './OKRButton';
import { BackArrow } from '../../config/svg/GlobalSvg';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	image?: string;
	fullName?: String;
	designation?: String;
	contributorsContribution?: String | Number;
	updatedOn?: any;
	isSource?: boolean;
	userType?: String;
	scaleValue?: any;
	alignmentMapPopover?: any;
	isExternal?: boolean;
	teamName?: string;
	backGroundColorCode?: string;
	colorCode?: string;
}

export const ContributorsListPopover: React.FC<any> = (props) => {
	const {
		contributorDetails,
		open,
		anchorEl,
		setOpen,
		setAnchorEl,
		loginUserAvatar,
		currentUser,
		poperContainer,
		contributorClassName,
		scaleValue,
		alignmentMapPopover,
		popupView,
		handleTabChange,
		okr,
		handleViewAllVirtualAlignments,
		virtualAlignmentListPopUp,
		t,
		hideLinks,
		hideScore,
		doNotAllowUserSelection,
		showTeamDetails,
	} = props;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleListKeyDown = (event: any) => {
		if (event.key === 'Tab') {
			event.preventDefault();
			setOpen(false);
		}
	};
	const userDetail = getUserDetails();
	const loggedInUserDetail = currentUser ? currentUser : userDetail;
	const okrOwnerInfo = okr?.contributors && okr?.contributors.length > 0 ? okr?.contributors[0]?.designation : '';

	const getScoreDetails = (kr: any) => {
		const { color } = getOkrProgressDetails({
			value: kr.contributorsContribution,
			dueDate: kr.dueDate,
		});
		return (
			<Box className='contributordetails-right'>
				{kr.updatedOn ? (
					<Fragment>
						<Typography variant='body2' style={{ color }}>
							{`${kr.contributorsContribution}%`}
						</Typography>
						<Typography variant='body2'>{getTime(kr.updatedOn)}</Typography>
					</Fragment>
				) : kr.contributorsContribution === 0 ? (
					<Fragment>
						<Typography variant='body2' style={{ color }}>
							{`${kr.contributorsContribution}%`}
						</Typography>
						<Typography variant='body2'>Not Started</Typography>
					</Fragment>
				) : null}
			</Box>
		);
	};

	const onSelectedUser = (selected: any) => {
		if (
			Boolean(selected) &&
			loggedInUserDetail.employeeId !== selected.employeeId &&
			doNotAllowUserSelection !== true
		) {
			setLocalStorageItem('currentUser', JSON.stringify(selected));
			props.resetOkr();
			props.history.push(USER_VIEW);
			props.updateRoute(USER_VIEW);
		}
	};
	const scaleStyle = {
		transform: `scale(${scaleValue})`,
	};
	return (
		<Popper
			className={
				contributorClassName && alignmentMapPopover
					? contributorClassName
					: props.viewType && okr?.virtualAlignmentCount
					? 'contributor-details-popover virtual-contributors-list'
					: 'contributor-details-popover'
			}
			open={open}
			anchorEl={anchorEl}
			transition
			placement='bottom-start'
			modifiers={{
				preventOverflow: {
					enabled: alignmentMapPopover ? false : true,
					boundariesElement: alignmentMapPopover ? 'window' : 'scrollParent',
				},
			}}
			container={poperContainer === true ? anchorEl : document.body}
		>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className='contributor-details-inner' onKeyDown={handleListKeyDown} style={scaleStyle}>
					{props.viewType && (
						<Box className='contributors-details-head'>
							{popupView === 1 && (
								<OKRButton
									className='back-btn'
									handleClick={(e) => handleTabChange(e, 0)}
									icon={<BackArrow />}
									text={t('back')}
								/>
							)}
							{popupView !== 1 && (
								<Box className='contributor-label'>
									<Typography variant='body2'>{t('contributorsLabel')}</Typography>
								</Box>
							)}
							{okr.isVirtualAlignment && (
								<Box className={`virtual-link-btn ${popupView === 1 ? 'active' : ''}`}>
									<OKRButton
										className='button-blue-text'
										icon={<VirtualLinkContributorIcon />}
										text={t('virtuallylinked', { count: okr.virtualAlignmentCount })}
										handleClick={(e) => {
											handleTabChange(e, 1);
										}}
									/>
								</Box>
							)}
						</Box>
					)}

					{props.showEditHeader && (
						<Box className='contributors-details-head'>
							<Typography>{'Your all Contributor(s)'}</Typography>
							<OKRButton
								className='button-blue-text'
								text={'Edit'}
								icon={<EditIcon />}
								handleClick={() => {
									props.onEditHeaderclick && props.onEditHeaderclick();
								}}
							/>
						</Box>
					)}
					{props.showEditHeader && (
						<Box className='contributors-details-head'>
							<Typography>{'Your all Contributor(s)'}</Typography>
							<OKRButton
								className='button-blue-text'
								text={'Edit'}
								icon={<EditIcon />}
								handleClick={() => {
									props.onEditHeaderclick && props.onEditHeaderclick();
								}}
							/>
						</Box>
					)}
					{props.showTarget && (
						<Box className='contributors-details-head contributors-details-targethead'>
							<Box className='col-1'>
								<Box className='contributor-label'>
									<Typography variant='body2'>{t('contributorsLabel')}</Typography>
								</Box>
							</Box>
							<Box className='col-2'>
								<Box className='contributor-label'>
									<Typography variant='body2'>{t('target')}</Typography>
								</Box>
							</Box>
							<Box className='col-3'>
								<Box className='contributor-label'>
									<Typography variant='body2'>{t('progress')}</Typography>
								</Box>
							</Box>
						</Box>
					)}
					{props.showTarget ? (
						<MenuList className={`contributor-details-list contributorsList contributor-details-targetlist`}>
							{loginUserAvatar && (
								<MenuItem>
									<Box className='contributor-details-col-1'>
										<Box className='contributordetails-left ' onClick={() => onSelectedUser(loginUserAvatar)}>
											<ListItemAvatar
												className={
													loginUserAvatar.employeeId === userDetail.employeeId ? 'owner-avatar' : 'parent-avatar'
												}
											>
												{loginUserAvatar.imagePath || loginUserAvatar.image ? (
													<Avatar
														className='avatar-default'
														alt={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
														src={loginUserAvatar.imagePath || loginUserAvatar.image}
													/>
												) : (
													<Avatar
														className='avatar-default'
														style={{
															backgroundColor: getRandomBackgroundColor(loginUserAvatar.backGroundColorCode),
															color: getRandomColor(loginUserAvatar.colorCode),
														}}
													>
														{getUserName({
															firstName: loginUserAvatar.firstName || '',
															lastName: loginUserAvatar.lastName || '',
															fullName: loginUserAvatar.fullName || '',
														})}
													</Avatar>
												)}
											</ListItemAvatar>
											<Box className='contributor-info'>
												<ListItemText
													className='contributor-name'
													primary={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
													secondary={
														Boolean(loginUserAvatar.userType) ||
														loginUserAvatar?.userType === '' ||
														loginUserAvatar?.userType === null ? (
															loginUserAvatar.userType === null ? (
																''
															) : (
																loginUserAvatar.userType
															)
														) : loginUserAvatar.employeeId === loggedInUserDetail.employeeId ? (
															'Owner'
														) : (
															<Fragment>
																<LinkIcon /> <Typography variant='inherit'>Parent</Typography>
															</Fragment>
														)
													}
												/>
												{props.viewType === 'okrList' ? (
													okrOwnerInfo && okrOwnerInfo.length > 25 ? (
														<Tooltip title={okrOwnerInfo} arrow>
															<Typography variant='body2'>{okrOwnerInfo.substring(0, 25) + '...'}</Typography>
														</Tooltip>
													) : (
														<Typography variant='body2'>{okrOwnerInfo}</Typography>
													)
												) : loginUserAvatar?.designation && loginUserAvatar?.designation.length > 25 ? (
													<Tooltip title={loginUserAvatar.designation} arrow>
														<Typography variant='body2'>
															{loginUserAvatar.designation.substring(0, 25) + '...'}
														</Typography>
													</Tooltip>
												) : (
													<Typography variant='body2'>{loginUserAvatar?.designation}</Typography>
												)}
											</Box>
										</Box>
									</Box>
									<Box className='contributor-details-col-2'>
										<Typography variant='body2'>$0.47m</Typography>
									</Box>
									<Box className='contributor-details-col-3'>{getScoreDetails(loginUserAvatar)}</Box>
								</MenuItem>
							)}
						</MenuList>
					) : (
						<>
							{popupView === 0 && (
								<MenuList
									className={`contributor-details-list contributorsList ${hideLinks === true ? 'hide-linking' : ''}`}
								>
									{loginUserAvatar && (
										<MenuItem>
											<Box className='contributordetails-left ' onClick={() => onSelectedUser(loginUserAvatar)}>
												<ListItemAvatar
													className={
														loginUserAvatar.employeeId === userDetail.employeeId ? 'owner-avatar' : 'parent-avatar'
													}
												>
													{loginUserAvatar.imagePath || loginUserAvatar.image ? (
														<Avatar
															className='avatar-default'
															alt={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
															src={loginUserAvatar.imagePath || loginUserAvatar.image}
														/>
													) : (
														<Avatar
															className='avatar-default'
															style={{
																backgroundColor: getRandomBackgroundColor(loginUserAvatar.backGroundColorCode),
																color: getRandomColor(loginUserAvatar.colorCode),
															}}
														>
															{getUserName({
																firstName: loginUserAvatar.firstName || '',
																lastName: loginUserAvatar.lastName || '',
																fullName: loginUserAvatar.fullName || '',
															})}
														</Avatar>
													)}
												</ListItemAvatar>
												<Box className='contributor-info'>
													<ListItemText
														className='contributor-name'
														primary={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
														secondary={
															Boolean(loginUserAvatar.userType) ||
															loginUserAvatar?.userType === '' ||
															loginUserAvatar?.userType === null ? (
																loginUserAvatar.userType === null ? (
																	''
																) : (
																	loginUserAvatar.userType
																)
															) : loginUserAvatar.employeeId === loggedInUserDetail.employeeId ? (
																'Owner'
															) : (
																<Fragment>
																	<LinkIcon /> <Typography variant='inherit'>Parent</Typography>
																</Fragment>
															)
														}
													/>
													{props.viewType === 'okrList' ? (
														okrOwnerInfo && okrOwnerInfo.length > 25 ? (
															<Tooltip title={okrOwnerInfo} arrow>
																<Typography variant='body2'>{okrOwnerInfo.substring(0, 25) + '...'}</Typography>
															</Tooltip>
														) : (
															<Typography variant='body2'>{okrOwnerInfo}</Typography>
														)
													) : loginUserAvatar?.designation && loginUserAvatar?.designation.length > 25 ? (
														<Tooltip title={loginUserAvatar.designation} arrow>
															<Typography variant='body2'>
																{loginUserAvatar.designation.substring(0, 25) + '...'}
															</Typography>
														</Tooltip>
													) : (
														<Typography variant='body2'>{loginUserAvatar?.designation}</Typography>
													)}

													{/* {loginUserAvatar?.designation && loginUserAvatar?.designation.length > 25 ? (
												<Tooltip title={loginUserAvatar.designation} arrow>
													<Typography variant='body2'>
														{loginUserAvatar.designation.substring(0, 25) + '...'}
													</Typography>
												</Tooltip>
											) : (
												<Typography variant='body2'>{loginUserAvatar?.designation}</Typography>
											)} */}
													{/* {loginUserAvatar.designation ? loginUserAvatar.designation : ''} */}
												</Box>
											</Box>
											{getScoreDetails(loginUserAvatar)}
										</MenuItem>
									)}
									{contributorDetails ? (
										contributorDetails.map(
											(item: ContributorDetailsProps) =>
												item &&
												item.employeeId && (
													<MenuItem key={`cd${item.employeeId}`}>
														<Box className='contributordetails-left' onClick={() => onSelectedUser(item)}>
															<ListItemAvatar
																className={item.employeeId === userDetail.employeeId ? 'owner-avatar' : ''}
															>
																{item.imagePath || item.image ? (
																	<Avatar
																		className='avatar-default'
																		alt={`${item.firstName} ${item.lastName}`}
																		src={item.imagePath || item.image}
																	/>
																) : (
																	<Avatar
																		className='avatar-default'
																		// style={{
																		// 	backgroundColor: getRandomBackgroundColor(item.backGroundColorCode),
																		// 	color: getRandomColor(item.colorCode),
																		// }}
																	>
																		{getUserName({
																			firstName: item.firstName || '',
																			lastName: item.lastName || '',
																			fullName: item.fullName || '',
																		})}
																	</Avatar>
																)}
															</ListItemAvatar>
															<Box className='contributor-info'>
																<ListItemText
																	className='contributor-name'
																	primary={`${item.firstName} ${item.lastName}`}
																	secondary={`${
																		Boolean(item?.userType) || item?.userType === '' || item?.userType === null
																			? item.userType === null
																				? ''
																				: item.userType
																			: item.employeeId === loggedInUserDetail.employeeId
																			? 'Owner'
																			: ''
																	}`}
																/>
																{item?.designation && item?.designation.length > 25 ? (
																	<Tooltip title={item.designation} arrow>
																		<Typography variant='body2'>{item.designation.substring(0, 25) + '...'}</Typography>
																	</Tooltip>
																) : (
																	<Typography variant='body2'>{item?.designation}</Typography>
																)}
																{showTeamDetails && item.teamName && (
																	<Box className='teams-chips'>
																		{item?.isExternal && (
																			<Tooltip title={t('externalContributorTooltip')} arrow>
																				<span className='external-link'>
																					{' '}
																					<ExternalContributorIcon />{' '}
																				</span>
																			</Tooltip>
																		)}
																		<Tooltip title={item.teamName} arrow>
																			<Chip
																				className='chip'
																				style={{
																					backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																					color: getRandomColor(item?.colorCode),
																				}}
																				label={item.teamName}
																			/>
																		</Tooltip>
																	</Box>
																)}
															</Box>
														</Box>
														{props.viewType !== 'okrList' && hideScore !== true && getScoreDetails(item)}
													</MenuItem>
												)
										)
									) : (
										<Typography></Typography>
									)}
								</MenuList>
							)}
							{popupView === 1 && (
								<MenuList className='contributor-details-list virtualAlignment'>
									<Box className='virtualAlignments'>
										{virtualAlignmentListPopUp && virtualAlignmentListPopUp.length ? (
											virtualAlignmentListPopUp.map(
												(item: any) =>
													item && (
														<MenuItem>
															<Box className='contributordetails-left' onClick={() => onSelectedUser(item)}>
																<ListItemAvatar>
																	{item.imagePath || item.image ? (
																		<Avatar
																			className='avatar-default'
																			alt={`${item.firstName} ${item.lastName}`}
																			src={item.imagePath || item.image}
																		/>
																	) : (
																		<Avatar
																			className='avatar-default'
																			// style={{
																			// 	backgroundColor: getRandomBackgroundColor(item.backGroundColorCode),
																			// 	color: getRandomColor(item.colorCode),
																			// }}
																		>
																			{getUserName({
																				firstName: item.firstName || '',
																				lastName: item.lastName || '',
																				fullName: item.fullName || '',
																			})}
																		</Avatar>
																	)}
																</ListItemAvatar>
																<Box className='contributor-info'>
																	<ListItemText
																		className='contributor-name'
																		primary={`${item.firstName} ${item.lastName}`}
																		secondary={`${
																			Boolean(item?.userType) || item?.userType === '' || item?.userType === null
																				? item.userType === null
																					? ''
																					: item.userType
																				: ''
																		}`}
																	/>
																	{item?.designation && item?.designation.length > 25 ? (
																		<Tooltip title={item.designation} arrow>
																			<Typography variant='body2'>
																				{item.designation.substring(0, 25) + '...'}
																			</Typography>
																		</Tooltip>
																	) : (
																		<Typography variant='body2'>{item?.designation}</Typography>
																	)}
																	<Box className='teams-chips'>
																		<Tooltip title={item.teamName} arrow>
																			<Chip
																				className='chip'
																				style={{
																					backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																					color: getRandomColor(item?.colorCode),
																				}}
																				label={item.teamName}
																			/>
																		</Tooltip>
																	</Box>
																</Box>
															</Box>
															{props.viewType !== 'okrList' && getScoreDetails(item)}
														</MenuItem>
													)
											)
										) : (
											<Typography></Typography>
										)}
									</Box>
								</MenuList>
							)}

							{popupView === 1 && props.viewType && virtualAlignmentListPopUp && virtualAlignmentListPopUp.length > 0 && (
								<Box className='virtual-contributor-actions'>
									<OKRButton
										handleClick={(e) => {
											handleTabChange(e, 0);
											handleViewAllVirtualAlignments();
											handleClose();
										}}
										className='button-blue-text'
										text={t('viewAll')}
									/>
								</Box>
							)}
						</>
					)}
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};
