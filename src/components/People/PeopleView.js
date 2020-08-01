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

export default function PeopleView({ nodeData }) {
	const item = nodeData;
	const [open, setOpen] = useState(false);
	const anchorRef = useRef(null);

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
	);
}
