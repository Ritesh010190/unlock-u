import React, { useState } from 'react';
import { Avatar, Badge, Box, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRPopper } from './OKRPopper';


export const RecognizeBadges: React.FC<any> = (props) => {
	const { icon, text } = props;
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
			className='recognize-badge-box'
			aria-owns={open ? 'mouse-over-popover' : undefined}
			aria-haspopup='true'
			onMouseOver={handleOpen}
			onMouseLeave={handleClose}
		>
			<Box className='recognize-badge-icon'>
				<Badge
					badgeContent={4}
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
			<OKRPopper
				{...props}
				children={
					<>
						<List>
							<ListItem>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>SG</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Typography variant='h4'>First Name</Typography>
										<Typography variant='subtitle2'>{'test@gmail.com'}</Typography>
									</Box>
								</Box>
								<Box className='recognize-badge-count'>20</Box>
							</ListItem>
							<ListItem>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className='avatar-default'>SG</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Typography variant='h4'>First Name</Typography>
										<Typography variant='subtitle2'>{'test@gmail.com'}</Typography>
									</Box>
								</Box>
								<Box className='recognize-badge-count'>20</Box>
							</ListItem>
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
		</Box>
	);
};
