import React, { Fragment, useRef, useState } from 'react';
import { ClickAwayListener, Grow, MenuItem, MenuList, Paper, Popper } from '@material-ui/core';
import { KebabIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';

export const OkrPopperMenu: React.FC<any> = (props) => {
	const [openMenu, setOpenMenu] = useState<Boolean>(false);
	const anchorRef = useRef<any>(null);
	const handleClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();

		if (anchorRef.current && anchorRef.current.contains(event.target)) {
			return;
		}
		setOpenMenu(false);
	};
	return (
		<Fragment>
			<OKRButton className='card-menu-icon' icon={<KebabIcon />} />
			<Popper
				className='popper-menu-list'
				open={openMenu}
				anchorEl={anchorRef.current}
				placement='bottom-end'
				transition
			>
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
