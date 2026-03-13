import React, { useState } from 'react';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../common/GoalsButton';
import { DownArrowIcon, SortingUpArrow, SortingDownArrow, UpArrowIcon } from '../../../config/svg/ArrowSvg';
import { SortingButtonIcon } from '../../../config/svg/CommonSvgIcon';
import { useSelector } from 'react-redux';
import { useClickAway } from '../hooks/useClickAway';

export const ProgressSorting: React.FC<any> = (props: any) => {
	const { handleSortingFilterClick } = props;
	const { peopleProgressFilters } = useSelector((state: any) => state?.okrReducer);

	const { t } = useTranslation();
	const [openSorting, setOpenSorting] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpenSorting((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpenSorting(false);
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(handleClickAway);

	return (
		<div className={`okr-team-dropdown sorting-dropdown ${openSorting ? 'active' : ''} `}>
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
				<div ref={clickAwayRef} className='task-sorting-list'>
					<div className='task-sorting-list-inner'>
						<div style={{ padding: 0 }}>
							<div
								className={`sorting-due-on ${
									peopleProgressFilters?.filterDetails?.sortingText === 'progress' ? 'active' : ''
								}`}
								onClick={(e) => {
									handleClickAway();
									handleSortingFilterClick(
										'progress',
										peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === ''
											? 'desc'
											: 'asc',
										peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === ''
											? 1
											: 2
									);
								}}
							>
								<span>{t('Progress')}</span>
								<span className='list-item-icon'>
									{peopleProgressFilters?.filterDetails?.sortingText === '' ||
									peopleProgressFilters?.filterDetails?.sortingText === 'progress' ? (
										<>
											{peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === '' ? (
												<SortingDownArrow />
											) : (
												<SortingUpArrow />
											)}
										</>
									) : (
										<SortingDownArrow />
									)}
								</span>
							</div>
							<div
								className={`sorting-created-on ${
									peopleProgressFilters?.filterDetails?.sortingText === 'lastProgressDate' ? 'active' : ''
								}`}
								onClick={(e) => {
									handleClickAway();
									handleSortingFilterClick(
										'lastProgressDate',
										peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === ''
											? 'desc'
											: 'asc',
										peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === ''
											? 3
											: 4
									);
								}}
							>
								<span>{t('lastProgressDate')}</span>
								<span className='list-item-icon'>
									{peopleProgressFilters?.filterDetails?.sortingText === '' ||
									peopleProgressFilters?.filterDetails?.sortingText === 'lastProgressDate' ? (
										<>
											{peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === '' ? (
												<SortingDownArrow />
											) : (
												<SortingUpArrow />
											)}
										</>
									) : (
										<SortingDownArrow />
									)}
								</span>
							</div>
							<div
								className={`sorting-created-on ${
									peopleProgressFilters?.filterDetails?.sortingText === 'aToZ' ? 'active' : ''
								}`}
								onClick={(e) => {
									handleClickAway();
									handleSortingFilterClick(
										'aToZ',
										peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === ''
											? 'desc'
											: 'asc',
										peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === ''
											? 5
											: 6
									);
								}}
							>
								<span>{t('aToZLevel')}</span>
								<span className='list-item-icon'>
									{peopleProgressFilters?.filterDetails?.sortingText === '' ||
									peopleProgressFilters?.filterDetails?.sortingText === 'aToZ' ? (
										<>
											{peopleProgressFilters?.filterDetails?.order === 'asc' ||
											peopleProgressFilters?.filterDetails?.order === '' ? (
												<SortingDownArrow />
											) : (
												<SortingUpArrow />
											)}
										</>
									) : (
										<SortingDownArrow />
									)}
								</span>
							</div>
							{/*<div
								className={`sorting-created-on ${
									peopleProgressFilters?.filterDetails?.sortingText === 'lastProgressDate2' ? 'active' : ''
								}`}
								onClick={(e) => {
									handleClickAway();
									handleSortingFilterClick(
										'lastProgressDate2',
										peopleProgressFilters?.filterDetails?.order === 'asc' || peopleProgressFilters?.filterDetails?.order === '' ? 'desc' : 'asc',
										4
									);
								}}
							>
								<span>{t('zToALevel')}</span>
								<span className='list-item-icon'>
									{peopleProgressFilters?.filterDetails?.sortingText === 'lastProgressDate2' && (peopleProgressFilters?.filterDetails?.order === 'asc' || peopleProgressFilters?.filterDetails?.order === '') ? (
										<SortingUpArrow />
									) : (
										<SortingDownArrow />
									)}
								</span>
							</div>*/}
						</div>
					</div>
				</div>
			)}
		</div>
	);
};
