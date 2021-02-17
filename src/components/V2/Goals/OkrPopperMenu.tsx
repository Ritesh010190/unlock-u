import React, { Fragment, useRef, useState } from 'react';
import { ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper } from '@material-ui/core';
import { KebabIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';

export const OkrPopperMenu: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const anchorRef = useRef<any>(null);
	const [openMenu, setOpenMenu] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

	const handleToggle = (e: any) => {
		e.preventDefault();
		e.stopPropagation();
		setAnchorEl(anchorEl ? null : e.currentTarget);
		setOpenMenu(anchorEl ? false : true);
	};
	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setAnchorEl(null);
		setOpenMenu(false);
	};
	return (
		<Fragment>
			<OKRButton className='card-menu-icon' icon={<KebabIcon />} handleClick={handleToggle} />
			<Popper className='popper-menu-list' open={openMenu} anchorEl={anchorEl} placement='bottom-end' transition>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener onClickAway={handleClose}>
								<MenuList id='menu-list-grow'>
									<MenuItem>{t('editObjective')}</MenuItem>
									<MenuItem>{t('editKeyResult')}</MenuItem>
									<MenuItem>{t('assignTo')}</MenuItem>
									<MenuItem>{t('assignTo')}</MenuItem>
								</MenuList>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</Fragment>
	);
};
