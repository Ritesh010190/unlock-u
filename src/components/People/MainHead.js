import React from 'react';
import {
	Typography,
	List,
	ListItem,
	ListItemText,
	ButtonGroup,
	Button,
	MenuItem,
	MenuList,
	ClickAwayListener,
	Paper,
	Grow,
	Popper,
} from '@material-ui/core';
import { DownloadIcon, LockIcon } from '../../config/svg/MyGoalSvg';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

export default function MainHead(props) {
	const [open, setOpen] = React.useState(false);
	const anchorRef = React.useRef(null);

	const handleToggle = () => {
		setOpen((prevOpen) => !prevOpen);
	};

	const handleClose = (event) => {
		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}

		setOpen(false);
	};

	const { peopleViewResult } = props;
	const { objectiveCount, peopleFollow } = peopleViewResult;

	return (
		<div className='people-head'>
			<div className='people-head-info'>
				<div className='people-head-title'>
					<Typography variant='h2'>My People View</Typography>
					<List>
						<ListItem>
							<ListItemText>
								<Typography>
									Objectives <span>{objectiveCount || 0} </span>
								</Typography>
							</ListItemText>
						</ListItem>
						<ListItem>
							<ListItemText>
								<Typography>
									People | Follow <span>{peopleFollow || 0}</span>
								</Typography>
							</ListItemText>
						</ListItem>
					</List>
				</div>
				<ButtonGroup ref={anchorRef} aria-label='split button'>
					<Button className='connections-btn' onClick={handleToggle}>
						My Connections
						<ExpandMoreIcon />
					</Button>
				</ButtonGroup>
			</div>
			<div className='actions-btn'>
				<Button className='download-btn'>
					<DownloadIcon />
				</Button>
				<Button className='lock-btn'>
					<LockIcon />
				</Button>
			</div>
		</div>
	);
}
