import React, { useState } from 'react';
import { Avatar, Badge, Box, Chip, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRPopper } from './OKRPopper';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import NewIcon from '../../images/newsvg.svg';
import { AnimatedIcon } from './AnimatedIcon';

export const RecognizeBadges: React.FC<any> = (props) => {
	const { icon, text, data } = props;
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const { t } = useTranslation();

	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	return (
		<Box
			className={`recognize-badge-box ${data.totalCount > 0 ? '' : 'zero-count'}`}
			aria-owns={open ? 'mouse-over-popover' : undefined}
			aria-haspopup='true'
			onMouseEnter={handleOpen}
			onMouseLeave={handleClose}
		>
			{data?.isNewBadge && (
				<Box className='recognize-badge-new'>
					<AnimatedIcon className='add-user-img' width='28' type='image/svg+xml' alt='New Badge' imagePath={NewIcon} />
				</Box>
			)}
			<Box className='recognize-badge-icon'>
				<Badge
					badgeContent={data.totalCount || '0'}
					anchorOrigin={{
						vertical: 'bottom',
						horizontal: 'right',
					}}
					className={'badge-anchor-bottom'}
				>
					<img src={icon || ''} alt='' />
				</Badge>
			</Box>
			<Typography variant='h6'>{text || ''}</Typography>
			{data.recognitionUserDetails && data.recognitionUserDetails.length > 0 && (
				<>
					{open && (
						<OKRPopper
							{...props}
							children={
								<>
									<List>
										{data.recognitionUserDetails.map((user: any, index: number) => (
											<ListItem>
												<Box className='user-info'>
													<Box className='user-img'>
														{user.imagePath ? (
															<Avatar className='avatar-default' src={user.imagePath} />
														) : (
															<Avatar className='avatar-default'>
																{getUserName({
																	fullName: '',
																	firstName: user.firstName,
																	lastName: user.lastName,
																})}
															</Avatar>
														)}
													</Box>
													<Box className='user-info-details'>
														{(user?.firstName + ' ' + user.lastName).length > 30 ? (
															<Tooltip title={user?.firstName + ' ' + user?.lastName} arrow>
																<Typography variant='h4'>
																	{(user?.firstName + ' ' + user.lastName).substring(0, 30)}
																	...
																</Typography>
															</Tooltip>
														) : (
															<Typography variant='h4'>
																{user.firstName} {user.lastName}
															</Typography>
														)}
														{(user?.emailId).length > 30 ? (
															<Tooltip title={user.emailId} arrow>
																<Typography variant='subtitle2'>
																	{user.emailId.substring(0, 30)}
																	...
																</Typography>
															</Tooltip>
														) : (
															<Typography variant='subtitle2'>{user.emailId}</Typography>
														)}
													</Box>
												</Box>
												<Box className='badge-count-details'>
													{user?.teamId && user?.teamId > 0 ? (
														<Box className='user-team-info'>
															<Tooltip title={user?.teamName} arrow>
																<span>
																	{user?.logoImagePath ? (
																		<Avatar className='team-avatar' alt={user?.teamName} src={user?.logoImagePath} />
																	) : (
																		<Avatar
																			className='team-avatar'
																			style={{
																				backgroundColor: getRandomBackgroundColor(user?.backGroundColorCode),
																				color: getRandomColor(user?.colorCode),
																			}}
																			src={user?.logoImagePath}
																		>
																			{getUserName({
																				firstName: '',
																				lastName: '',
																				fullName: user?.teamName,
																			})}
																		</Avatar>
																	)}
																</span>
															</Tooltip>
														</Box>
													) : (
														<></>
													)}
													<Box className='recognize-badge-count'>{user.count}</Box>
												</Box>
											</ListItem>
										))}
									</List>
								</>
							}
							openPopper={open}
							anchorEl={anchorEl}
							setOpenPopper={setOpen}
							setAnchorEl={setAnchorEl}
							popperContainer={true}
							popperClassName={'recognize-badge-dropdown'}
							handlePopperClose={handleClose}
						/>
					)}
				</>
			)}
		</Box>
	);
};
