import React, { Fragment, useState } from 'react';
import {
	Popover,
	Typography,
	makeStyles,
	Divider,
	Box,
	Link,
	List,
	ListItem,
	ListItemAvatar,
	ListItemSecondaryAction,
	ListItemText,
	Avatar,
} from '@material-ui/core';
import { getUserName, getFullName } from '../../../config/utils';
import OkrProgress from '../../MyGoal/OkrProgress';
import { LeftArrowIcon, RightArrowIcon } from '../../../config/svg/TenureSvg';
import { USER_VIEW } from '../../../config/app-url';
import { setLocalStorageItem } from '../../../services/StorageService';
import { useHistory } from 'react-router-dom';
import './styles.scss';

const useStyles = makeStyles((theme) => ({}));

const KRContributors = (props) => {
	const {
		contributorList,
		anchorEl,
		onContributorNameClick,
		handleClose,
		dueDate,
		score,
		isProgress,
		objectiveName,
		keyDescription,
		isWeekly,
		objectivesCount,
		selectedObjective,
		setSelectedObjective,
	} = props;
	const classes = useStyles();
	const history = useHistory();

	const onContributorClick = (event, contributorDetails) => {
		event.preventDefault();
		onContributorNameClick && onContributorNameClick(event, contributorDetails);
		changeRoute(event, contributorDetails);
	};
	const changeRoute = (e, option) => {
		e.preventDefault();
		e.stopPropagation();
		setLocalStorageItem('currentUser', JSON.stringify(option));
		props.resetOkr();
		props.updatePrevRoute(props.currentRoute);
		history.push(USER_VIEW);
		props.updateRoute(USER_VIEW);
	};

	return (
		<Fragment>
			<Popover
				className='chart-contributors-list'
				open={Boolean(anchorEl)}
				anchorEl={anchorEl}
				onClose={handleClose}
				anchorOrigin={{
					vertical: 'bottom',
					horizontal: 'center',
				}}
				transformOrigin={{
					vertical: 'top',
					horizontal: 'left',
				}}
				anchorReference='anchorPosition'
				anchorPosition={{
					top: anchorEl ? anchorEl.clientY : 0,
					left: anchorEl ? anchorEl.clientX : 0,
				}}
			>
				<Box>
					{objectivesCount > 1 && selectedObjective >= 0 ? (
						<div className='contributor-pagination-wrapper'>
							<div className='contributor-pagination-arrow-wrapper'>
								{selectedObjective > 0 && (
									<div
										className='contributor-pagination-arrow'
										onClick={() => setSelectedObjective(selectedObjective  - 1)}
									>
										<LeftArrowIcon />
									</div>
								)}
							</div>
							<Typography variant='subtitle2'>{`${selectedObjective + 1}/${objectivesCount} objective`}</Typography>
							<div className='contributor-pagination-arrow-wrapper'>
								{selectedObjective < objectivesCount - 1 && (
									<div
										className='contributor-pagination-arrow'
										onClick={() => setSelectedObjective(selectedObjective + 1)}
									>
										<RightArrowIcon />
									</div>
								)}
							</div>
						</div>
					) : (
						''
					)}
					<Box>
						<Typography color='secondary' className='objective-name' variant='body2'>
							{objectiveName || ''}
						</Typography>
						<Typography color='primary' variant='body1'>
							{keyDescription || ''}
						</Typography>
					</Box>
					{isProgress ? <OkrProgress type='okr' id={'19293'} okr={{}} value={score} dueDate={dueDate} /> : ''}

					{contributorList && contributorList.length > 0 && (
						<List>
							{contributorList.map((item) => (
								<ListItem key={item.id}>
									<ListItemAvatar>
										<Avatar
											alignItems='flex-start'
											aria-label='user-image'
											src={item.imagePath || ''}
											className={item.imagePath ? 'user-img' : ''}
										>
											{getUserName(item)}
										</Avatar>
									</ListItemAvatar>
									<ListItemText
										primary={
											!item.owner ? (
												<Link href='#' onClick={(event) => onContributorClick(event, item)}>
													{getFullName(item)}
												</Link>
											) : (
												<Typography color='primary' variant='body1'>
													<Box fontWeight='fontWeightBold'>{getFullName(item)}</Box>
												</Typography>
											)
										}
									/>
									<ListItemSecondaryAction>{isWeekly ? `${item.score}%` : item.krUpdates}</ListItemSecondaryAction>
								</ListItem>
							))}
						</List>
					)}
				</Box>
			</Popover>
		</Fragment>
	);
};

export default KRContributors;
