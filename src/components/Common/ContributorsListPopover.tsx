import React, { Fragment } from 'react';
import {
	Avatar,
	Box,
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
import { LinkIcon } from '../../config/svg/CommonSvg';
import { USER_VIEW } from '../../config/app-url';
import { setLocalStorageItem } from '../../services/StorageService';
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
		if (Boolean(selected) && loggedInUserDetail.employeeId !== selected.employeeId) {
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
			className={contributorClassName || 'contributor-details-popover'}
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
					<MenuList className='contributor-details-list'>
						{loginUserAvatar && (
							<MenuItem>
								<Box className='contributordetails-left' onClick={() => onSelectedUser(loginUserAvatar)}>
									<ListItemAvatar
										className={loginUserAvatar.employeeId === userDetail.employeeId ? 'owner-avatar' : 'parent-avatar'}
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
										{loginUserAvatar?.designation && loginUserAvatar?.designation.length > 25 ? (
											<Tooltip title={loginUserAvatar.designation} arrow>
												<Typography variant='body2'>{loginUserAvatar.designation.substring(0, 25) + '...'}</Typography>
											</Tooltip>
										) : (
											<Typography variant='body2'>{loginUserAvatar?.designation}</Typography>
										)}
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
												<ListItemAvatar className={item.employeeId === userDetail.employeeId ? 'owner-avatar' : ''}>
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
												</Box>
											</Box>
											{getScoreDetails(item)}
										</MenuItem>
									)
							)
						) : (
							<Typography></Typography>
						)}
					</MenuList>
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};
