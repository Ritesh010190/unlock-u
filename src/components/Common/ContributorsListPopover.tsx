import React, { useState } from 'react';
import {
	Avatar,
	Box,
	ClickAwayListener,
	Grow,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	MenuList,
	Popper,
	Typography,
} from '@material-ui/core';
import { getUserName } from '../../config/utils';
interface ContributorDetailsProps {
	employeeId: String | Number;
	firstName?: String;
	lastName?: String;
	imagePath?: string;
	fullName?: String;
	designation?: String;
}

export const ContributorsListPopover: React.FC<any> = (props) => {
	const { contributorDetails, open, anchorEl, setOpen, setAnchorEl } = props;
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
		<Popper
			className='contributor-details-popover'
			open={open}
			//anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
			anchorEl={anchorEl}
			transition
			//placement='bottom-start'
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<ClickAwayListener onClickAway={handleClose}>
						<MenuList className='' autoFocusItem={open} onKeyDown={handleListKeyDown}>
							{contributorDetails ? (
								<List>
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
								<Typography>test</Typography>
							)}
						</MenuList>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
};
