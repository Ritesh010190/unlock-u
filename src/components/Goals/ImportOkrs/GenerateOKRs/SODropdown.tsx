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
	const { soDetails, setSoItem, selectedSo } = props;
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	const selectSoItem = (item: any) => {
		setSoItem(item);
		handleClick();
	}
	return (
		<Box className={`okr-team-dropdown dropdown-list-item ${open ? 'active' : ''} `}>
			<OKRButton
				className={'dropdown-button placeholder-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={selectedSo && selectedSo.soName ? selectedSo.soName : '--Select--'}
				title={'Full text'}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<List component='div' disablePadding>
								{soDetails.map((item: any) => {
									return (
										<ListItem
											component='div'
											key={`key-current-`}
											id={`time-frame-current-`}
											className={item.soDetailsId === selectedSo?.soDetailsId ? 'active' : ''}
											onClick={(event) => {
												selectSoItem(item);
											}}
										>
											<ListItemText>{item.soName}</ListItemText>
										</ListItem>
									);
								})}
							</List>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
