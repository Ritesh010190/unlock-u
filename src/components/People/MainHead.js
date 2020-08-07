import React from 'react';
import {
	Typography,
	List,
	ListItem,
	ListItemText,
	ButtonGroup,
	Button,
} from '@material-ui/core';
import { DownloadIcon, LockIcon, ExpandMore } from '../../config/svg/MyGoalSvg';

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
		<div className='global-header'>
			<div className='global-head-info'>
				<div className='global-head-title'>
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
									People <span>0</span>
								</Typography>
							</ListItemText>
						</ListItem>
					</List>
				</div>
				<ButtonGroup ref={anchorRef} aria-label='split button'>
					<Button className='connections-btn' onClick={handleToggle}>
						My Connections
						<ExpandMore />
					</Button>
				</ButtonGroup>
			</div>
			<div className='global-head-action'>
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
