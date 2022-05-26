import React, { useEffect, useState } from 'react';
import { Paper, Popper, Grow, ClickAwayListener, List, Box } from '@material-ui/core';
import { OKRButton } from '../../Common/OKRButton';
import { KababIcon } from '../../../config/svg/CommonSvgIcon';

export const PopperMenu: React.FC<any> = (props) => {
	const {
		t,
		anchorEl,
		handleClose,
		open,
		children,
		connectorIcon = false,
		className,
		includeKebabMenu,
		popperPlacement,
		popperClassName,
	} = props;

	const [anchorKebabEl, setAnchorKebabEl] = useState(null);
	const [openKebabMenu, setOpenKebabMenu] = useState<boolean>(false);

	const handleClick = (event: any) => {
		setAnchorKebabEl(anchorKebabEl ? null : event.currentTarget);
		setOpenKebabMenu(true);
	};

	const handleKebabMenuClose = () => {
		setAnchorKebabEl(null);
		setOpenKebabMenu(false);
	};

	useEffect(() => {
		if (props.menuClicked) {
			handleKebabMenuClose();
			props.setPopperMenuClicked(false);
		}
	}, [props.menuClicked]);

	return (
		<>
			{includeKebabMenu && (
				<OKRButton title={t('moreOptions')} className={className} handleClick={handleClick} icon={<KababIcon />} />
			)}
			<Popper
				className={popperClassName || `popper-menu ${connectorIcon ? '' : 'popper-menu-type1'}`}
				open={includeKebabMenu ? openKebabMenu : open}
				anchorEl={includeKebabMenu ? anchorKebabEl : anchorEl}
				placement={popperPlacement || 'bottom-end'}
				transition
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<Paper>
							<ClickAwayListener
								onClickAway={() => {
									includeKebabMenu ? handleKebabMenuClose() : handleClose();
								}}
							>
								<Box className='popper-menu-inner'>
									{connectorIcon && <Box className='connnector-icon'></Box>}
									<List>
										{/* Need to render children */}
										{children}
									</List>
								</Box>
							</ClickAwayListener>
						</Paper>
					</Grow>
				)}
			</Popper>
		</>
	);
};
