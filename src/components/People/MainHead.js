import React, { Fragment } from 'react';
import { Typography, List, ListItem, ListItemText, Button, Tooltip } from '@material-ui/core';
import { LockIconPurple } from '../../config/svg/MyGoalSvg';
import { DownloadIcon, LockIcon } from '../../config/svgnew/CommonSvg';
import { FitToScreenIcon } from '../../config/svgnew/ActionSvg';
import { scaleBasedOnWindow } from '../../config/utils';

export default function MainHead(props) {
	const { peopleViewResult } = props;
	const { objectiveCount, isLock } = peopleViewResult || { objectiveCount: 0, isLock: true };

	return (
		<div className='global-header'>
			{peopleViewResult && (
				<Fragment>
					<div className='global-head-info'>
						<div className='global-head-title'>
							<Typography variant='h2'>People</Typography>
							<List>
								<ListItem>
									<ListItemText>
										<Typography>
											Objectives <span>{objectiveCount || 0} </span>
										</Typography>
									</ListItemText>
								</ListItem>
							</List>
						</div>
						{/** <ButtonGroup aria-label='split button'>
							{isModulePermission(3, 'People', 'My Connection view') && (
								<Button className='connections-btn' disabled>
									My Connections
								</Button>
							)}
						</ButtonGroup> **/}
					</div>
					<div className='global-head-action'>
						<Button className='download-btn'>
							<DownloadIcon />
						</Button>
						<div className='fit-screen-action'>
							<Tooltip title={'Zoom to Fit'} arrow>
								<Button
									className='fit-to-screen-icon'
									onClick={() => scaleBasedOnWindow(document.querySelector('.orgchart'), 'people')}
								>
									<FitToScreenIcon />
								</Button>
							</Tooltip>
						</div>
						{isLock && (
							<Button className='lock-btn lockPurple' disabled>
								<LockIcon />
							</Button>
						)}
					</div>
				</Fragment>
			)}
		</div>
	);
}
