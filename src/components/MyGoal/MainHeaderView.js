import React, { Fragment } from 'react';
import { ListItemText, ListItem, List, Link, Typography } from '@material-ui/core';
import { DownArrowIcon, RightArrowIcon } from '../../config/svg/ArrowSvg';
import OkrFilter from './OkrFilter';

export default function MainHeaderView(props) {
	const { listOkrResult, isDashboard } = props;
	return (
		<div className='global-head-info'>
			<Fragment>
				{!isDashboard && (
					<div className='global-head-title'>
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
				)}
				<div className='global-head-link'>
					<Link className='expand-btn' onClick={props.expandAllObjective}>
						{props.expandAll ? (
							<Typography>
								<RightArrowIcon /> Expand All
							</Typography>
						) : (
							<Typography>
								<DownArrowIcon /> Collapse All
							</Typography>
						)}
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
