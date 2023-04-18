import React from 'react';
import { Box, Typography, Link } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { BottomArrowIcon, CalendarIcon } from '../../../../config/svg/CommonSvgIcon';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';
import List from '@material-ui/core/List/List';
import ListItem from '@material-ui/core/ListItem/ListItem';
import ListItemText from '@material-ui/core/ListItemText/ListItemText';

export const SODropdown: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};

	return (
		<Box className={`okr-team-dropdown dropdown-list-item ${open ? 'active' : ''} `}>
			<OKRButton
				className={'dropdown-button placeholder-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={'--Select--'}
				title={'Full text'}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<List component='div' disablePadding>
								<ListItem
									component='div'
									key={`key-current-`}
									id={`time-frame-current-`}
									className={'active'}
									onClick={(event) => {
										handleClickAway();
									}}
								>
									<ListItemText>So Name 1</ListItemText>
								</ListItem>
								<ListItem
									component='div'
									key={`key-current-`}
									id={`time-frame-current-`}
									className={''}
									onClick={(event) => {
										handleClickAway();
									}}
								>
									<ListItemText>So Name 2</ListItemText>
								</ListItem>
								<ListItem
									component='div'
									key={`key-current-`}
									id={`time-frame-current-`}
									className={''}
									onClick={(event) => {
										handleClickAway();
									}}
								>
									<ListItemText>So Name 3</ListItemText>
								</ListItem>
							</List>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
