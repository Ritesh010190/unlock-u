import React from 'react';
import { Box, ClickAwayListener } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';

export const LeftMenuItem: React.FC<any> = (props: any) => {
	const { btnIcon, btnTooltip, children } = props;
	const [open, setOpen] = React.useState(false);

	const handleClick = (e: any) => {
		setOpen((prev) => !prev);
	};

	const handleClickAway = (e: any) => {
		setOpen(false);
	};

	return (
		<Box>
			<ClickAwayListener onClickAway={(e) => handleClickAway(e)}>
				<Box className='menu-links' id={'align'} onClick={(e) => handleClick(e)}>
					<OKRButton
						icon={btnIcon}
						title={btnTooltip}
						tooltipPlacement={'right'}
						className={open && children ? 'active' : ''}
					/>
					{open && children ? <Box className='left-sub-menu-dropdown'>{children}</Box> : null}
				</Box>
			</ClickAwayListener>
		</Box>
	);
};
