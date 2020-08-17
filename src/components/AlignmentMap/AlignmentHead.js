import React from 'react';
import { Typography, List, ListItem, ListItemText, Button, ButtonGroup } from '@material-ui/core';
import { AddIconWhite, DownloadIcon } from '../../config/svg/MyGoalSvg';

export default function AlignmentHead(props) {
	const { alignResult } = props;

	return (
		<div className='global-header'>
			<div className='global-head-info'>
				<div className='global-head-title'>
					<Typography variant='h2'>Alignment Map</Typography>
					<List className=''>
						<ListItem>
							<ListItemText>
								<Typography>
									Objectives <span>{alignResult && alignResult.okrCount}</span>
								</Typography>
							</ListItemText>
						</ListItem>
						<ListItem>
							<ListItemText>
								<Typography>
									Key Results <span>{alignResult && alignResult.keyCount}</span>
								</Typography>
							</ListItemText>
						</ListItem>
					</List>
				</div>
			</div>

			<div className='global-head-action'>
				<Button className='download-btn' color='primary'>
					<DownloadIcon />
				</Button>
				<Button color='primary' className='add-btn'>
					<AddIconWhite />
				</Button>
			</div>
		</div>
	);
}
