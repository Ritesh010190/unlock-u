import React from 'react';
import { Box, Chip, ClickAwayListener, List, ListItem, ListItemText, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../config/enums';

export const TaskGroupBy: React.FC<any> = (props: any) => {
	const { filterDetails, handleGroupByFilterClick } = props;
	const { t } = useTranslation();

	const [open, setOpen] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<Box className={`okr-team-dropdown group-by-dropdown ${open ? 'active' : ''} `}>
			<Typography variant='h5' className='font-weight-normal'>
				{t('groupBySources')}:
			</Typography>
			<OKRButton
				className={'dropdown-button placeholder-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={'None'}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='group-by-dropdown-list'>
						<Box className='group-by-dropdown-list-inner'>
							<List component='div' disablePadding>
								<ListItem
									className={filterDetails?.taskGroupByType === Enums.ZERO ? 'active' : ''}
									component='div'
									onClick={(e) => handleGroupByFilterClick(Enums.ZERO)}
								>
									<ListItemText>None</ListItemText>
								</ListItem>
								<ListItem
									className={filterDetails?.taskGroupByType === Enums.ONE ? 'active' : ''}
									component='div'
									onClick={(e) => handleGroupByFilterClick(Enums.ONE)}
								>
									<ListItemText>Delegate</ListItemText>
								</ListItem>
								{/* 
									Not in Scope
								<ListItem component='div'>
									<ListItemText>Key Results</ListItemText>
								</ListItem> 
								*/}
								<ListItem
									className={filterDetails?.taskGroupByType === Enums.TWO ? 'active' : ''}
									component='div'
									onClick={(e) => handleGroupByFilterClick(Enums.TWO)}
								>
									<ListItemText>Priority</ListItemText>
								</ListItem>
								<ListItem
									className={filterDetails?.taskGroupByType === Enums.THREE ? 'active' : ''}
									component='div'
									onClick={(e) => handleGroupByFilterClick(Enums.THREE)}
								>
									<ListItemText>Source</ListItemText>
								</ListItem>
								<ListItem
									className={filterDetails?.taskGroupByType === Enums.FOUR ? 'active' : ''}
									component='div'
									onClick={(e) => handleGroupByFilterClick(Enums.FOUR)}
								>
									<ListItemText>Week</ListItemText>
								</ListItem>
							</List>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
