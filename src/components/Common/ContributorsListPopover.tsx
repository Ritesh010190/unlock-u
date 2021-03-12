import React, { Fragment } from 'react';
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
import { getTime, getUserName } from '../../config/utils';
import { LinkIcon } from '../../config/svg/CommonSvg';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	designation?: String;
	contributorsContribution?: String | Number;
	updatedOn?: any;
	isSource?: boolean;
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
	console.log(contributorDetails);
	return (
		<Popper className='contributor-details-popover' open={open} anchorEl={anchorEl} transition placement='bottom-start'>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className='' onKeyDown={handleListKeyDown}>
					{contributorDetails ? (
						<MenuList className='contributor-details-list'>
							{contributorDetails.map(
								(item: ContributorDetailsProps) =>
									item &&
									item.employeeId && (
										<MenuItem>
											<Box className='contributordetails-left'>
												<ListItemAvatar className={item.isSource && loginUserAvatar ? 'owner-avatar' : ''}>
													{item.imagePath ? (
														<Avatar
															className='avatar-default'
															alt={`${item.firstName} ${item.lastName}`}
															src={item.imagePath}
														/>
													) : (
														<Avatar className='avatar-default'>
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
														secondary={`${item.employeeId === loginUserAvatar.employeeId ? 'Owner' : ''}`}
													/>
													<Typography variant='body2'>{item.designation ? item.designation : ''}</Typography>
												</Box>
											</Box>
											<Box className='contributordetails-right'>
												<Typography variant='body2'>{item.contributorsContribution}%</Typography>
												<Typography variant='body2'>{getTime(item.updatedOn)}</Typography>
											</Box>
										</MenuItem>
									)
							)}
						</MenuList>
					) : (
						<Typography></Typography>
					)}
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};
