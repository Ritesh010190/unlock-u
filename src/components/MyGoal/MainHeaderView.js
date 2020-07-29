import React, { Fragment } from 'react';
import { ListItemText, ListItem, List, Link, Typography } from '@material-ui/core';
import { DownArrowIcon, ArrowIcon } from '../../config/svg/MyGoalSvg';
import OkrFilter from './OkrFilter';

export default function MainHeaderView(props) {
	const { listOkrResult } = props;
	return (
		<div className='goal-head-info'>
			<Fragment>
				<div className='goal-head-title'>
					<Typography variant='h2'>My Goals</Typography>
					<List className=''>
						<ListItem>
							<ListItemText>
								<Typography>
									Objectives <span>{listOkrResult.okrCount}</span>
								</Typography>
							</ListItemText>
						</ListItem>
						<ListItem>
							<ListItemText>
								<Typography>
									Key Results <span>{listOkrResult.keyCount}</span>
								</Typography>
							</ListItemText>
						</ListItem>
					</List>
				</div>
				<div className='goal-head-link'>
					<Link onClick={props.expandAllObjective}>
						{props.expandAll ? <ArrowIcon /> : <DownArrowIcon />} Expand All
					</Link>
					<OkrFilter
						{...props}
						clearAllFilter={props.clearAllFilter}
						uncheckFilterCondition={props.uncheckFilterCondition}
						filterCondition={props.filterCondition}
						filterList={props.filterList}
					/>
				</div>
			</Fragment>
		</div>
	);
}
