import React from 'react';
import { Typography, Avatar, List, ListItem, ListItemAvatar, ListItemText,Popover } from '@material-ui/core';
import { getUserName, createUUID } from '../../config/utils';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
	popover: {
	  pointerEvents: 'none',
	},
	paper: {
	  padding: theme.spacing(1),
	},
  }));

const ContributorsList = (props) => {
	const { okr, contributors,anchorEl,handlePopoverClose,open} = props;
	const { firstName, lastName, imagePath } = okr;
	const classes = useStyles();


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
		<Popover
        id="mouse-over-popover"
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        onClose={handlePopoverClose}
		disableRestoreFocus
		className={classes.popover}
        classes={{
          paper: classes.paper,
        }}
      >
		<div className='contributor-details'>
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
						<ListItemText primary={`${firstName} ${lastName}`} secondary={okr.designation ? okr.designation : ''} />
					</ListItem>
				</List>
			</div>
			{contributors?.length > 0 && (
				<div className='contributor-child' id='custom-scroll'>
					<Typography variant='body2'>Contributor(s)</Typography>
					<List>{renderContributors}</List>
				</div>
			)}
		</div>
		</Popover>
	);
};

export default ContributorsList;
