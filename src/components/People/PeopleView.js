import React, { useEffect, useState, useRef } from 'react';
import {
	Card,
	CardHeader,
	Avatar,
	IconButton,
	CardContent,
	Typography,
	Button,
	Popper,
	Grow,
	Paper,
	ClickAwayListener,
	MenuItem,
	MenuList,
} from '@material-ui/core';
import MoreVertIcon from '@material-ui/icons/MoreVert';
import UserImg from '../../images/user-img.png';
import { getUserName, getFullName } from '../../config/utils';

export default function PeopleView(props) {
	const { data } = props;
	const [open, setOpen] = useState(false);
	const anchorRef = useRef(null);
	const [userData, setUserData] = useState(data);
	const parent = userData && userData.filter((item) => item.alignLevel === 0);

	const handleToggle = () => {
		setOpen((prevOpen) => !prevOpen);
	};

	const handleClose = (event) => {
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}

		setOpen(false);
	};

	return (
		<div className='objective-info' id='custom-scroll'>
			<div className='objective-info-inner'>
				{parent &&
					parent.length > 0 &&
					parent.map((item) => (
						<Card className='objective-info-inner-card'>
							<CardHeader
								action={
									<IconButton aria-label='settings' className='more-action-btn'>
										<MoreVertIcon />
									</IconButton>
								}
							/>
							<CardContent className='card-content'>
								{item.imagePath ? (
									<Avatar aria-label='recipe' src={item.imagePath} className='user-img' />
								) : (
									<Avatar>{getUserName(item)}</Avatar>
								)}
								<div className='user-detail'>
									<Typography variant='h3'>{getFullName(item)}</Typography>
									<Typography variant='body'>{item.designation}</Typography>
									<Typography variant='body'>{item.department}</Typography>
								</div>
								<Button className='result-btn'>
									{' '}
									{item.objectiveCount} Objectives, {item.keyResultCount} Key Results{' '}
								</Button>
							</CardContent>
						</Card>
					))}
			</div>
			{/* <CurveLine1 /> */}
			<img src={UserImg} className='people-user-img' alt='user-img' />

			<div className='objective-info-inner scrollbar inner-objectives'>
				<Card className='objective-info-inner-card'>
					<CardHeader
						action={
							<IconButton
								aria-label='settings'
								className='more-action-btn'
								ref={anchorRef}
								aria-controls={open ? 'menu-list-grow' : undefined}
								aria-haspopup='true'
								onClick={handleToggle}
							>
								<MoreVertIcon />
							</IconButton>
						}
					/>
					<CardContent className='card-content'>
						<Popper
							className='objective-popper'
							open={open}
							anchorEl={anchorRef.current}
							role={undefined}
							transition
							disablePortal
						>
							{({ TransitionProps, placement }) => (
								<Grow
									{...TransitionProps}
									style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}
								>
									<Paper>
										<ClickAwayListener onClickAway={handleClose}>
											<MenuList autoFocusItem={open} id='menu-list-grow'>
												<MenuItem onClick={handleClose}>View Objective(s)</MenuItem>
												<MenuItem onClick={handleClose}>Request 1:1</MenuItem>
											</MenuList>
										</ClickAwayListener>
									</Paper>
								</Grow>
							)}
						</Popper>
						<Avatar aria-label='recipe' className='user-img'>
							<img src={UserImg} alt='user-image' />
						</Avatar>
						<div className='user-detail'>
							<Typography variant='h3'>Scott Margason</Typography>
							<Typography variant='body'>Designation</Typography>
							<Typography variant='body'>Department Name</Typography>
						</div>
						<Button className='result-btn'> 1 Objectives, 2 Key Results </Button>
					</CardContent>
				</Card>
				<Card className='objective-info-inner-card'>
					<CardHeader
						action={
							<IconButton aria-label='settings' className='more-action-btn'>
								<MoreVertIcon />
							</IconButton>
						}
					/>
					<CardContent className='card-content'>
						<Avatar aria-label='recipe' className='user-img'>
							<img src={UserImg} alt='user-image' />
						</Avatar>
						<div className='user-detail'>
							<Typography variant='h3'>Scott Margason</Typography>
							<Typography variant='body'>Designation</Typography>
							<Typography variant='body'>Department Name</Typography>
						</div>
						<Button className='result-btn'> 1 Objectives, 2 Key Results </Button>
					</CardContent>
				</Card>
				<Card className='objective-info-inner-card'>
					<CardHeader
						action={
							<IconButton aria-label='settings' className='more-action-btn'>
								<MoreVertIcon />
							</IconButton>
						}
					/>
					<CardContent className='card-content'>
						<Avatar aria-label='recipe' className='user-img'>
							<img src={UserImg} alt='user-image' />
						</Avatar>
						<div className='user-detail'>
							<Typography variant='h3'>Scott Margason</Typography>
							<Typography variant='body'>Designation</Typography>
							<Typography variant='body'>Department Name</Typography>
						</div>
						<Button className='result-btn'> 1 Objectives, 2 Key Results </Button>
					</CardContent>
				</Card>
				<Card className='objective-info-inner-card'>
					<CardHeader
						action={
							<IconButton aria-label='settings' className='more-action-btn'>
								<MoreVertIcon />
							</IconButton>
						}
					/>
					<CardContent className='card-content'>
						<Avatar aria-label='recipe' className='user-img'>
							<img src={UserImg} alt='user-image' />
						</Avatar>
						<div className='user-detail'>
							<Typography variant='h3'>Scott Margason</Typography>
							<Typography variant='body'>Designation</Typography>
							<Typography variant='body'>Department Name</Typography>
						</div>
						<Button className='result-btn'> 1 Objectives, 2 Key Results </Button>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
