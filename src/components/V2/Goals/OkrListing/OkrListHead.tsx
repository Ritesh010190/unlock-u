import React, { Fragment } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { GoalOkrFilter } from '../OkrFilter';
import { SortIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import './style.scss';

export const OkrListingHead: React.FC<any> = (props) => {
	return (
		<Fragment>
			<div className='dashboard-my-obj'>
				<div className='my-obj-title'>
					<Typography variant='h3' className='home-title'>
						My Objectives
					</Typography>
					<Box className='goal-okr-filter'>
						<GoalOkrFilter {...props} />
					</Box>
				</div>
			</div>
			<Box className='okr-listing-top-wrap'>
				<Box className='okr-listing-header'>
					<List component='ul'>
						<ListItem className='okr-col1'>
							<Box className='expand-all'>
								<Box className='expand-all-inner'>
									<RightArrowIcon />
									<Typography variant='body2' className='expand-txt'>
										Expand All
									</Typography>
								</Box>

								<Typography className='goals-txt' variant='body2'>
									Objective(s)
								</Typography>
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							<Typography variant='body2' className='sorting-txt sortTitle'>
								<span className='sortable-label'>Contributor(s)</span>
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col3'>
							<Typography variant='body2' className='sorting-txt sortTitle'>
								<span className='sortable-label'>Due date</span>
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col4'>
							<Typography variant='body2' className='sorting-txt sortTitle'>
								<span className='sortable-label'>Progress</span>
								<SortIcon />
							</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		</Fragment>
	);
};
