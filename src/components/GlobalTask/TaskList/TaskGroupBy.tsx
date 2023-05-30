import React from 'react';
import { Box, Chip, ClickAwayListener, List, ListItem, ListItemText, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';

export const TaskGroupBy: React.FC<any> = (props: any) => {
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
								<ListItem className='active' component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>None</ListItemText>
								</ListItem>
								<ListItem component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>Delegate</ListItemText>
								</ListItem>
								<ListItem component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>Key Results</ListItemText>
								</ListItem>
								<ListItem component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>Priority</ListItemText>
								</ListItem>
								<ListItem component='div' key={`key-current-`} id={`time-frame-current-`}>
									<ListItemText>Source</ListItemText>
								</ListItem>
								<ListItem component='div' key={`key-current-`} id={`time-frame-current-`}>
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
