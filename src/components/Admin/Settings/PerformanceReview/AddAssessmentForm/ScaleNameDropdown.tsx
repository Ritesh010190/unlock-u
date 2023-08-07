import React, { useState, useEffect } from 'react';
import { Box, Typography, Link, ListItem, ListItemText, List } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../../Common/OKRButton';
import { BottomArrowIcon, RadioTypeIcon, StarTypeIcon, SliderIcon } from '../../../../../config/svg/CommonSvgIcon';
import ClickAwayListener from '@material-ui/core/ClickAwayListener';

export const ScaleNameDropdown: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [open, setOpen] = useState<Boolean>(false);

	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};

	return (
		<Box className={`okr-team-dropdown scale-type-dropdown  ${open ? 'active' : ''} `}>
			<OKRButton
				className={'dropdown-button'}
				icon={<BottomArrowIcon />}
				handleClick={handleClick}
				text={t('Disagree - Agree (1-5)')}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='team-dropdown'>
						<Box className='team-dropdown-inner'>
							<Box className='dropdown-multi-list-sub-panel'>
								<List component='div' disablePadding>
									<ListItem component='div' className={'active'}>
										<ListItemText>Disagree - Agree (1-5)</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemText>Yes/No (1-2)</ListItemText>
									</ListItem>
									<ListItem component='div'>
										<ListItemText>Never - Always (1-5)</ListItemText>
									</ListItem>
								</List>
							</Box>
						</Box>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
