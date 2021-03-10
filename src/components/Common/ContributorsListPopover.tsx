import React, { Fragment, useState } from 'react';
import {
	Avatar,
	Box,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	MenuItem,
	MenuList,
	Popper,
	Typography,
} from '@material-ui/core';
import { getUserName } from '../../config/utils';
import { LinkIcon } from '../../config/svg/CommonSvg';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	designation?: String;
}

export const ContributorsListPopover: React.FC<any> = (props) => {
	const { contributorDetails, open, anchorEl, setOpen, setAnchorEl, loginUserAvatar } = props;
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
	console.log(loginUserAvatar);
	return (
		<Popper className='contributor-details-popover' open={open} anchorEl={anchorEl} transition placement='bottom-start'>
			<MenuList className='' autoFocusItem={open} onKeyDown={handleListKeyDown}>
				<MenuItem>
					{contributorDetails && loginUserAvatar ? (
						<List className='contributor-details-list'>
							<ListItem>
								<Box className='contributordetails-left'>
									<ListItemAvatar className=''>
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
									</ListItemAvatar>
									<Box>
										<ListItemText
											className='contributor-name'
											primary={`${loginUserAvatar.firstName} ${loginUserAvatar.lastName}`}
											secondary={
												<Fragment>
													<LinkIcon /> <Typography variant='inherit'>Parent</Typography>
												</Fragment>
											}
										/>
										<Typography variant='body2'>
											{loginUserAvatar.designation ? loginUserAvatar.designation : ''}
										</Typography>
									</Box>
								</Box>
								<Box className='contributordetails-right'>
									<Typography variant='body2'>20%</Typography>
									<Typography variant='body2'>2 days ago</Typography>
								</Box>
							</ListItem>

							{contributorDetails.map(
								(item: ContributorDetailsProps) =>
									item &&
									item.employeeId && (
										<ListItem>
											<Box className='contributordetails-left'>
												<ListItemAvatar className=''>
													{item.imagePath ? (
														<Avatar alt={`${item.firstName} ${item.lastName}`} src={item.imagePath} />
													) : (
														<Avatar>
															{getUserName({
																firstName: item.firstName || '',
																lastName: item.lastName || '',
																fullName: item.fullName || '',
															})}
														</Avatar>
													)}
												</ListItemAvatar>
												<Box>
													<ListItemText
														className='contributor-name'
														primary={`${item.firstName} ${item.lastName}`}
														secondary={'Owner'}
													/>
													<Typography variant='body2'>{item.designation ? item.designation : ''}</Typography>
												</Box>
											</Box>
											<Box className='contributordetails-right'>
												<Typography variant='body2'>20%</Typography>
												<Typography variant='body2'>2 days ago</Typography>
											</Box>
										</ListItem>
									)
							)}
						</List>
					) : (
						<Typography></Typography>
					)}
				</MenuItem>
			</MenuList>
		</Popper>
	);
};
