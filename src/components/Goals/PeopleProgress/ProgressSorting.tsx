import React, { useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, ListItemIcon, ListItemText } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { DownArrowIcon, SortingUpArrow, SortingDownArrow, UpArrowIcon } from '../../../config/svg/ArrowSvg';
import { SortingButtonIcon } from '../../../config/svg/CommonSvgIcon';

export const ProgressSorting: React.FC<any> = (props: any) => {
	const { filterDetails, handleSortingFilterClick } = props;
	const { t } = useTranslation();
	const [openSorting, setOpenSorting] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpenSorting((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpenSorting(false);
	};

	return (
		<Box className={`okr-team-dropdown sorting-dropdown ${openSorting ? 'active' : ''} `}>
			<OKRButton
				className={`task-sorting-btn ${openSorting ? 'active' : ''}`}
				icon={<SortingButtonIcon />}
				text={
					<span className='filter-txt'>
						{t('sortingLabel')}
						{openSorting ? <UpArrowIcon /> : <DownArrowIcon />}
					</span>
				}
				handleClick={handleClick}
				id='task-sorting-btn'
			/>
			{openSorting && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='task-sorting-list'>
						<Box className='task-sorting-list-inner'>
							<List component='div' disablePadding>
								<ListItem
									component='div'
									className={`sorting-due-on ${filterDetails?.sortingText === 'progress' ? 'active' : ''}`}
									onClick={(e) => {
										handleClickAway();
										handleSortingFilterClick(
											'progress',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 'desc' : 'asc',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 1 : 2,
										);
									}}
								>
									<ListItemText primary={t('Progress')} />
									<ListItemIcon>
										{filterDetails?.sortingText === '' || filterDetails?.sortingText === 'progress' ? (
											<>
												{filterDetails?.order === 'asc' || filterDetails?.order === '' ? (
													<SortingUpArrow />
												) : (
													<SortingDownArrow />
												)}
											</>
										) : (
											<SortingUpArrow />
										)}
									</ListItemIcon>
								</ListItem>
								<ListItem
									component='div'
									className={`sorting-created-on ${filterDetails?.sortingText === 'lastProgressDate' ? 'active' : ''}`}
									onClick={(e) => {
										handleClickAway();
										handleSortingFilterClick(
											'lastProgressDate',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 'desc' : 'asc',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 3 : 4,
										);
									}}
								>
									<ListItemText primary={t('lastProgressDate')} />
									<ListItemIcon>
										{filterDetails?.sortingText === '' || filterDetails?.sortingText === 'lastProgressDate' ? (
											<>
												{filterDetails?.order === 'asc' || filterDetails?.order === '' ? (
													<SortingUpArrow />
												) : (
													<SortingDownArrow />
												)}
											</>
										) : (
											<SortingUpArrow />
										)}
									</ListItemIcon>
								</ListItem>
								<ListItem
									component='div'
									className={`sorting-created-on ${filterDetails?.sortingText === 'lastProgressDate2' ? 'active' : ''}`}
									onClick={(e) => {
										handleClickAway();
										handleSortingFilterClick(
											'lastProgressDate2',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 'desc' : 'asc',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 5 : 6,
										);
									}}
								>
									<ListItemText primary={t('aToZLevel')} />
									<ListItemIcon>
										{filterDetails?.sortingText === '' || filterDetails?.sortingText === 'lastProgressDate2' ? (
											<>
												{filterDetails?.order === 'asc' || filterDetails?.order === '' ? (
													<SortingUpArrow />
												) : (
													<SortingDownArrow />
												)}
											</>
										) : (
											<SortingUpArrow />
										)}
									</ListItemIcon>
								</ListItem>
								{/*<ListItem
									component='div'
									className={`sorting-created-on ${
										filterDetails?.sortingText === 'lastProgressDate2' ? 'active' : ''
									}`}
									onClick={(e) => {
										handleClickAway();
										handleSortingFilterClick(
											'lastProgressDate2',
											filterDetails?.order === 'asc' || filterDetails?.order === '' ? 'desc' : 'asc',
											4
										);
									}}
								>
									<ListItemText primary={t('zToALevel')} />
									<ListItemIcon>
										{filterDetails?.sortingText === 'lastProgressDate2' && (filterDetails?.order === 'asc' || filterDetails?.order === '') ? (
											<SortingUpArrow />
										) : (
											<SortingDownArrow />
										)}
									</ListItemIcon>
								</ListItem>*/}
							</List>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
