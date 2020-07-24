import React, { Fragment, useRef, useState, useEffect } from 'react';
import {
	Button,
	Typography,
	ListItemAvatar,
	ListItemText,
	ListItem,
	List,
	ClickAwayListener,
} from '@material-ui/core';
import {
	DownloadIcon,
	AddIcon,
	CreateObjective,
	AlignObjectives,
	ImportPreviousObjective,
	LockIcon,
} from '../../config/svg/MyGoalSvg';
import { setLocalStorageItem } from '../../services/StorageService';

const OkrItemLists = (props) => {
	return (
		<ClickAwayListener >
			<List>
				<ListItem >
					<ListItemAvatar>
						<AlignObjectives />
					</ListItemAvatar>
					<ListItemText
						primary='Align to Objectives'
						secondary={
							<Fragment>
								<Typography component='span' variant='body2' color='textPrimary'>
									Align to Objectives
								</Typography>
							</Fragment>
						}
					/>
				</ListItem>
				<ListItem >
					<ListItemAvatar>
						<CreateObjective />
					</ListItemAvatar>
					<ListItemText
						primary='Create New Objective'
						secondary={
							<Fragment>
								<Typography component='span' variant='body2' color='textPrimary'>
									Create New Objective
								</Typography>
							</Fragment>
						}
					/>
				</ListItem>
				<ListItem >
					<ListItemAvatar>
						<ImportPreviousObjective />
					</ListItemAvatar>
					<ListItemText
						primary='Import Previous Objectives'
						secondary={
							<Fragment>
								<Typography component='span' variant='body2' color='textPrimary'>
									Import Previous Objectives
								</Typography>
							</Fragment>
						}
					/>
				</ListItem>
			</List>
		</ClickAwayListener>
	);
};

export default function MyOrgHead(props) {
	const anchorRef = useRef(null);
	


	return (
		<Fragment>
			
				<div className='no-goal-head'>
					
					<div className='goal-head-info'>
						<Fragment>
							<div className='goal-head-title'>
								<Typography variant='h2'>My Goals</Typography>
								<List className=''>
									<ListItem>
										<ListItemText>
											<Typography>
												Objectives
											</Typography>
										</ListItemText>
									</ListItem>
									<ListItem>
										<ListItemText>
											<Typography>
												Key Results
											</Typography>
										</ListItemText>
									</ListItem>
								</List>
							</div>
							<div className='goal-head-link'>
								
							</div>
						</Fragment>
					</div>
					
					<div className='goal-head-action'>
						
						<Button className='download-btn'>
							<LockIcon />
						</Button>
						
						<Button className='download-btn' color='primary'>
							<DownloadIcon />
						</Button>
						
					</div>
				</div>
			
		</Fragment>
	);
}
