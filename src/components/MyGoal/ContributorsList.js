import React from 'react';
import {
	Typography,
	Avatar,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Popper,
	Grow,
	ClickAwayListener,
	MenuList,
} from '@material-ui/core';
import { getUserName, createUUID } from '../../config/utils';
import { useTranslation } from 'react-i18next';

const ContributorsList = (props) => {
	const { okr, contributors, anchorEl, open, setOpen, setAnchorEl } = props;
	const { t } = useTranslation();
	const { firstName, lastName, imagePath } = okr;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleListKeyDown = (event) => {
		if (event.key === 'Tab') {
			event.preventDefault();
			setOpen(false);
		}
	};

	const renderContributors = contributors.map(
		(item) =>
			item &&
			item.employeeId && (
				<ListItem key={`contributorsList_${item.employeeId}_${createUUID()}`}>
					<ListItemAvatar>
						{item.imagePath ? (
							<Avatar alt={`${item.firstName} ${item.lastName}`} src={item.imagePath} />
						) : (
							<Avatar>{getUserName(item)}</Avatar>
						)}
					</ListItemAvatar>
					<ListItemText
						primary={`${item.firstName} ${item.lastName}`}
						secondary={item.designation ? item.designation : ''}
					/>
				</ListItem>
			)
	);

	return (
		<Popper
			className='contributor-details'
			open={open}
			anchorOrigin={{
				vertical: 'bottom',
				horizontal: 'right',
			}}
			anchorEl={anchorEl}
			transition
			placement='bottom-start'
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<ClickAwayListener onClickAway={handleClose}>
						<MenuList className='' autoFocusItem={open} onKeyDown={handleListKeyDown}>
							<div className='contributor-parent'>
								<List>
									<ListItem>
										<ListItemAvatar>
											{imagePath ? (
												<Avatar alt={`${firstName} ${lastName}`} src={imagePath} />
											) : (
												<Avatar>{getUserName(okr)}</Avatar>
											)}
										</ListItemAvatar>
										<ListItemText
											primary={`${firstName} ${lastName}`}
											secondary={okr.designation ? okr.designation : ''}
										/>
									</ListItem>
								</List>
							</div>
							{contributors?.length > 0 && (
								<div className='contributor-child' id='custom-scroll'>
									<Typography variant='body2'>{t('contributorsLabel')}</Typography>
									<List>{renderContributors}</List>
								</div>
							)}
						</MenuList>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
};

export default ContributorsList;
