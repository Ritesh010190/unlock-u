import React, { Fragment } from 'react';
import { Box, ClickAwayListener } from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import { OKRButton } from '../../../Common/OKRButton';

export const OkrDescriptionPopover: React.FC<any> = (props) => {
	const [open, setOpen] = React.useState(false);
	const handleClick = () => {
		setOpen((prev) => !prev);
	};

	const handleClickAway = () => {
		setOpen(false);
	};

	return (
		<Fragment>
			<ClickAwayListener onClickAway={handleClickAway}>
				<div className='okr-description-popup'>
					<OKRButton className='description-arrow' icon={<BackArrow />} handleClick={handleClick}></OKRButton>
					{open ? <textarea className='drop-down'>Click me, I will stay visible until you click outside.</textarea> : null}
				</div>
			</ClickAwayListener>
		</Fragment>
	);
};
