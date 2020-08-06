import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { KebabIcon } from '../../config/svg/globalSvg';
import { AddIcon } from '../../config/svg/MyGoalSvg';
import { lightBlue, orange } from '@material-ui/core/colors';
import {
	makeStyles,
	withStyles,
	Typography,
	Card,
	CardContent,
	CardActions,
	Button,
	CardHeader,
	IconButton,
	Box,
	Avatar,
} from '@material-ui/core';
import LinearProgress from '@material-ui/core/LinearProgress';
import AvatarGroup from '@material-ui/lab/AvatarGroup';

import './my-node.css';

const propTypes = {
	nodeData: PropTypes.object.isRequired,
};

const useStyles = makeStyles((theme) => ({
	root: {
		//padding: theme.spacing(2),
		width: 280,
	},
	cardHeader: {
		padding: theme.spacing(0),
		textAlign: 'left',
	},
	paper: {
		padding: theme.spacing(0.75, 2), //'6px 16px',
	},
	secondaryTail: {
		backgroundColor: theme.palette.secondary.main,
	},
	avatarSize: {
		height: theme.spacing(5),
		width: theme.spacing(5),
	},
	avatarSizeIcon: {
		height: theme.spacing(4),
		width: theme.spacing(4),
	},
	addIcon: {
		marginLeft: theme.spacing(0.5),
		backgroundColor: lightBlue['100'],
	},
}));

const BorderLinearProgress = withStyles((theme) => ({
	root: {
		height: theme.spacing(0.8),
		borderRadius: theme.spacing(0.5),
	},
	colorPrimary: {
		backgroundColor: theme.palette.grey[theme.palette.type === 'light' ? 200 : 700],
	},
	bar: {
		borderRadius: 5,
		backgroundColor: orange['300'],
	},
}))(LinearProgress);

const MyNode = ({ nodeData }) => {
	const selectNode = () => {
		//alert("Hi All. I'm " + nodeData.name + ". I'm a " + nodeData.title + ".");
	};
	const classes = useStyles();
	const [checked, setChecked] = useState(false);

	const handleChange = () => {
		setChecked((prev) => !prev);
	};

	//<div className="position">{nodeData.title}</div>
	//   <div className="fullname">{nodeData.name}</div>
	//  // <Avatar className={classes.avatarSize}>N</Avatar>
	// <Avatar className={classes.avatarSize}>N</Avatar>
	return (
		<div onClick={selectNode}>
			<Card className={classes.root}>
				<CardHeader
					className={classes.cardHeader}
					action={<KebabIcon />}
					title='Organizational'
					titleTypographyProps={{ variant: 'caption', textAlign: 'left' }}
				/>
				<CardContent className={classes.cardHeader}>
					<Typography color='textSecondary' variant='body2' gutterBottom>
						WIN Team: Ensure brand promises are woven into as measurable loreum lipsum sit ament ut ater put...
					</Typography>
					<Box display='flex' alignItems='center'>
						<Avatar
							alt='Remy Sharp'
							className={classes.avatarSize}
							src='https://material-ui.com/static/images/avatar/1.jpg'
						/>
						<AvatarGroup max={3}>
							<Avatar
								className={classes.avatarSizeIcon}
								alt='Travis Howard'
								src='https://material-ui.com/static/images/avatar/2.jpg'
							/>
							<Avatar
								className={classes.avatarSizeIcon}
								alt='Cindy Baker'
								src='https://material-ui.com/static/images/avatar/3.jpg'
							/>
							<Avatar
								className={classes.avatarSizeIcon}
								alt='Agnes Walker'
								src='https://material-ui.com/static/images/avatar/4.jpg'
							/>
							<Avatar
								className={classes.avatarSizeIcon}
								alt='Trevor Henderson'
								src='https://material-ui.com/static/images/avatar/5.jpg'
							/>
						</AvatarGroup>

						<IconButton size='small' className={classes.addIcon}>
							<AddIcon />
						</IconButton>
					</Box>
					<Box pt={1}>
						<Typography variant='body2'>50%</Typography>
						<BorderLinearProgress variant='determinate' value={50} />
					</Box>
				</CardContent>
				<CardActions>
					<Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
						{`2 Keys Result(s)`}
						<svg width='7' height='12' viewBox='0 0 7 12' fill='none' xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M2.04048 1.12627C1.64996 0.735743 1.01679 0.735743 0.626267 1.12627C0.235743 1.51679 0.235743 2.14996 0.626267 2.54048L2.04048 1.12627ZM5.50004 6.00004L6.20715 6.70715C6.39469 6.51961 6.50004 6.26526 6.50004 6.00004C6.50004 5.73483 6.39469 5.48047 6.20715 5.29294L5.50004 6.00004ZM0.626267 9.4596C0.235743 9.85013 0.235743 10.4833 0.626267 10.8738C1.01679 11.2643 1.64996 11.2643 2.04048 10.8738L0.626267 9.4596ZM0.626267 2.54048L4.79294 6.70715L6.20715 5.29294L2.04048 1.12627L0.626267 2.54048ZM4.79294 5.29294L0.626267 9.4596L2.04048 10.8738L6.20715 6.70715L4.79294 5.29294Z'
								fill='#39A3FA'
							/>
						</svg>
					</Button>
				</CardActions>
			</Card>
		</div>
	);
};

MyNode.propTypes = propTypes;

export default MyNode;
