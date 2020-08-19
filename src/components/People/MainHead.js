import React from 'react';
import { Typography, List, ListItem, ListItemText, ButtonGroup, Button } from '@material-ui/core';
import Pdf from 'react-to-pdf';
import { DownloadIcon, LockIcon } from '../../config/svg/MyGoalSvg';
import { isModulePermission } from '../../config/utils';

export default function MainHead(props) {
	const { peopleViewResult, chartRef } = props;
	const { objectiveCount, isLock } = peopleViewResult || { objectiveCount: 0, isLock: true };

	const options = {
		orientation: 'landscape',
		unit: 'in',
	};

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
				<ButtonGroup aria-label='split button'>
					{isModulePermission(3, 'People', 'My Connection view') && (
						<Button className='connections-btn' disabled>
							My Connections
						</Button>
					)}
				</ButtonGroup>
			</div>
			<div className='global-head-action'>
				<Pdf targetRef={chartRef} filename='people.pdf' options={options} x={0.5} y={0.5}>
					{({ toPdf }) => (
						<Button className='download-btn' onClick={toPdf}>
							<DownloadIcon />
						</Button>
					)}
				</Pdf>

				{isLock && (
					<Button className='lock-btn' disabled>
						<LockIcon />
					</Button>
				)}
			</div>
		</div>
	);
}
