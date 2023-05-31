import React, { useState } from 'react';
import { Box, ClickAwayListener, List, ListItem, ListItemText } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { DownArrowIcon, UpArrowIcon } from '../../../config/svg/ArrowSvg';
import { SortingButtonIcon } from '../../../config/svg/CommonSvgIcon';

export const TaskSorting: React.FC<any> = (props: any) => {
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
								<ListItem className='active' component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>Due on</ListItemText>
								</ListItem>
								<ListItem component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>Created on</ListItemText>
								</ListItem>
							</List>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
