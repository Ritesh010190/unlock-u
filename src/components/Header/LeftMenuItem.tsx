import React from 'react';
import { Box, ClickAwayListener } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';

export const LeftMenuItem: React.FC<any> = (props: any) => {
	const { btnIcon, btnTooltip, children, btnId, btnText, isActive } = props;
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
				<Box className='menu-links' onClick={(e) => handleClick(e)}>
					<OKRButton
						icon={btnIcon}
						title={btnTooltip}
						tooltipPlacement={'right'}
						className={open || isActive ? 'active' : ''}
						id={btnId ? btnId : ''}
						text={btnText ? btnText : ''}
					/>
					{open && children ? <Box className='left-sub-menu-dropdown'>{children}</Box> : null}
				</Box>
			</ClickAwayListener>
		</Box>
	);
};
