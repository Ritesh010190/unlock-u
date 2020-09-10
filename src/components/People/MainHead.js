import React, { Fragment } from 'react';
import { Typography, List, ListItem, ListItemText, ButtonGroup, Button } from '@material-ui/core';
import { DownloadIcon, LockIconPurple } from '../../config/svg/MyGoalSvg';
import { isModulePermission } from '../../config/utils';

export default function MainHead(props) {
	const { peopleViewResult } = props;
	const { objectiveCount, isLock } = peopleViewResult || { objectiveCount: 0, isLock: true };

	return (
		<div className='global-header'>
			{peopleViewResult && (
				<Fragment>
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
								{/* <ListItem>
									<ListItemText>
										<Typography>
											People <span>0</span>
										</Typography>
									</ListItemText>
								</ListItem> */}
							</List>
						</div>
						<ButtonGroup aria-label='split button'>
							{isModulePermission(3, 'People', 'My Connection view') && (
								<Button className='connections-btn' disabled>
									My Connections
								</Button>
							)}
						</ButtonGroup>
					</div>
					<div className='global-head-action'>
						<Button className='download-btn'>
							<DownloadIcon />
						</Button>

						{isLock && (
							<Button className='lock-btn' disabled>
								<LockIconPurple />
							</Button>
						)}
					</div>
				</Fragment>
			)}
		</div>
	);
}
