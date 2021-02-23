import React, { Fragment, useEffect } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { SortIcon } from '../../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import './style.scss';

export const OkrListingHead: React.FC<any> = (props) => {
	const {
		sortingColumn,
		sortOrder,
		sortGoalList,
		showArchiveList,
		expandCollapseAll,
		isExpandAll,
		showAddGoal,
	} = props;
	const scrollListHeader = (e: any) => {
		let objelements = document.getElementById('obj-header');
		let listobjelement = document.getElementById('list-header');
		let listtopPos = listobjelement?.offsetTop;
		listtopPos = listtopPos ? listtopPos - 148 : 0;
		if (window.pageYOffset > listtopPos) {
			listobjelement?.classList.add('sticky-list-head');
			//objelements?.classList.add('list-head-active');
		} else {
			listobjelement?.classList.remove('sticky-list-head');
			//objelements?.classList.remove('list-head-active');
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', scrollListHeader);
	});
	return (
		<Fragment>
			<Box className={`okr-listing-top-wrap ${props.showAddGoal ? 'create-form-display' : ''}`} id='list-header'>
				<Box className='okr-listing-header'>
					<List component='ul'>
						<ListItem className='okr-col1'>
							<Box className='expand-all'>
								<Box
									className={isExpandAll ? 'expand-all-inner collapse-active' : 'expand-all-inner'}
									onClick={() => {
										showArchiveList ? expandCollapseAll(2) : expandCollapseAll(1);
									}}
								>
									{!isExpandAll ? (
										<Fragment>
											<RightArrowIcon />
											<Typography variant='body2' className='expand-txt'>
												Expand All
											</Typography>
										</Fragment>
									) : (
										<Fragment>
											<RightArrowIcon />
											<Typography variant='body2' className='expand-txt'>
												Collapse All
											</Typography>
										</Fragment>
									)}
								</Box>

								<Typography className='goals-txt' variant='body2'>
									Objective(s)
								</Typography>
							</Box>
						</ListItem>
						<ListItem className='okr-col2'>
							<Typography
								variant='body2'
								className={
									sortingColumn === 'noOfContributor'
										? `sorting-txt sortTitle ${sortOrder}`
										: 'sorting-txt sortTitle asc'
								}
								onClick={(e) => sortGoalList(e, 'noOfContributor')}
							>
								<span className='sortable-label'>Contributor(s)</span>
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col3'>
							<Typography
								variant='body2'
								className={
									sortingColumn === 'dueDate' ? `sorting-txt sortTitle ${sortOrder}` : 'sorting-txt sortTitle asc'
								}
								onClick={(e) => sortGoalList(e, 'dueDate')}
							>
								<span className='sortable-label'>Due date</span>
								<SortIcon />
							</Typography>
						</ListItem>
						<ListItem className='okr-col4'>
							<Typography
								variant='body2'
								className={
									sortingColumn === 'score' ? `sorting-txt sortTitle ${sortOrder}` : 'sorting-txt sortTitle asc'
								}
								onClick={(e) => sortGoalList(e, 'score')}
							>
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
