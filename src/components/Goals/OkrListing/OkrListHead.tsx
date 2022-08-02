import React, { Fragment, useEffect } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { CollapseAllIcon, ExpandAllIcon, SortIcon } from '../../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import './style.scss';
import { NewFilterIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';

export const OkrListingHead: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const {
		showArchiveList,
		isExpandAll,
		expandCollapseAll,
		showAddGoal,
		isFutureCycle,
		myArchiveGoalList,
		getFilter,
		myGoalList,
	} = props;
	// const {
	// 	sortingColumn,
	// 	sortOrder,
	// 	sortGoalList,
	// 	showArchiveList,
	// 	expandCollapseAll,
	// 	isExpandAll,
	// 	showAddGoal,
	// } = props;
	// const scrollListHeader = (e: any) => {
	// 	let listobjelement = document.getElementById('list-header');
	// 	let listtopPos = listobjelement?.offsetTop;
	// 	listtopPos = listtopPos ? listtopPos - 148 : 0;
	// 	if (window.pageYOffset > listtopPos) {
	// 		listobjelement?.classList.add('sticky-list-head');
	// 	} else {
	// 		listobjelement?.classList.remove('sticky-list-head');
	// 	}
	// };
	// useEffect(() => {
	// 	window.addEventListener('scroll', scrollListHeader);
	// });
	return (
		// <Box
		// 	className={`okr-listing-top-wrap pad-container ${props.showAddGoal ? 'create-form-display' : ''}`}
		// 	id='list-header'
		// >
		// 	<Box className='okr-list-panel-head'>
		// 		<List component='ul'>
		// 			<ListItem className='okr-col1'>
		// 				<Box className='expand-all'>
		// 					<Box
		// 						className={isExpandAll ? 'expand-all-inner collapse-active' : 'expand-all-inner'}
		// 						onClick={() => {
		// 							showArchiveList ? expandCollapseAll(2) : expandCollapseAll(1);
		// 						}}
		// 					>
		// 						{!isExpandAll ? (
		// 							<Fragment>
		// 								<RightArrowIcon />
		// 								<Typography variant='body2' className='expand-txt'>
		// 									{t('expendAllLabel')}
		// 								</Typography>
		// 							</Fragment>
		// 						) : (
		// 							<Fragment>
		// 								<RightArrowIcon />
		// 								<Typography variant='body2' className='expand-txt'>
		// 									{t('collapseAllLabel')}
		// 								</Typography>
		// 							</Fragment>
		// 						)}
		// 					</Box>
		// 					<Typography variant='body2' className='sort-title sort-obj-title' id='sort-obj-title'>
		// 						<span className='sortable-label'>
		// 							<span className='txt-wrap'>{t('objectives')}</span>
		// 						</span>
		// 					</Typography>
		// 				</Box>
		// 			</ListItem>
		// 			<ListItem className='okr-col2'>
		// 				<Typography
		// 					variant='body2'
		// 					className={sortingColumn === 'noOfContributor' ? `sort-title ${sortOrder}` : 'sort-title asc'}
		// 					onClick={(e) => sortGoalList(e, 'noOfContributor')}
		// 					id='sort-contributor-title'
		// 				>
		// 					<span className='sortable-label'>
		// 						<span className='txt-wrap'>{t('contributorsLabel')}</span> <SortingIcon />
		// 					</span>
		// 				</Typography>
		// 			</ListItem>
		// 			<ListItem className='okr-col3'>
		// 				<Typography
		// 					variant='body2'
		// 					className={sortingColumn === 'dueDate' ? `sort-title ${sortOrder}` : 'sort-title asc'}
		// 					onClick={(e) => sortGoalList(e, 'dueDate')}
		// 					id='due-date-title'
		// 				>
		// 					<span className='sortable-label'>
		// 						<span className='txt-wrap'>{t('timeLine')}</span> <SortingIcon />
		// 					</span>
		// 				</Typography>
		// 			</ListItem>
		// 			<ListItem className='okr-col4'>
		// 				<Typography
		// 					variant='body2'
		// 					className={sortingColumn === 'score' ? `sort-title ${sortOrder}` : 'sort-title asc'}
		// 					onClick={(e) => sortGoalList(e, 'score')}
		// 					id='progress-title'
		// 				>
		// 					<span className='sortable-label'>
		// 						<span className='txt-wrap'>{t('progress')}</span> <SortingIcon />
		// 					</span>
		// 				</Typography>
		// 			</ListItem>
		// 		</List>
		// 	</Box>
		// </Box>
		<Box className='okr-listing-head pad-container'>
			<Box className='okr-listing-head-left'>
				<Box className='expand-all'>
					{/* <OKRButton
						handleClick={() => {
							showArchiveList ? expandCollapseAll(2) : expandCollapseAll(1);
						}}
						icon={!isExpandAll ? <ExpandAllIcon /> : <CollapseAllIcon />}
						title={!isExpandAll ? t('expendAllLabel') : t('collapseAllLabel')}
					/> */}
					{myGoalList.length > 0 && (
						<OKRButton
							className={isExpandAll ? 'expand-all-inner collapse-active' : 'expand-all-inner'}
							handleClick={() => {
								showArchiveList ? expandCollapseAll(2) : expandCollapseAll(1);
							}}
							title={
								<Typography variant='body2' className='expand-txt'>
									{t('expandAndCollapseLabel')}
								</Typography>
							}
							text={<RightArrowIcon />}
						/>
					)}
					<Typography className='sort-obj-title' variant='h2'>
						{t('OkrLevel')}
					</Typography>
				</Box>
			</Box>
			<Box className='okr-listing-head-right'>
				{!showAddGoal && isFutureCycle !== true && (
					<Box className='goal-okr-filter alignment-map-filter'>
						{showArchiveList && myArchiveGoalList.length > 0 ? getFilter() : !showArchiveList && getFilter()}
					</Box>
				)}
			</Box>
		</Box>
	);
};
