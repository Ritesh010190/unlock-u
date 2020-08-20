import React from 'react';
import { ListItemText, ListItem, List, Typography } from '@material-ui/core';

export default function AlignmentHead({ alignResult }) {
	return (
		<div className='global-head-info'>
			{alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0 && (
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
			)}
		</div>
	);
}
