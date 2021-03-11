import React, { Fragment } from 'react';
import { Box, ClickAwayListener, Popper } from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import { OKRButton } from '../../../Common/OKRButton';

export const OkrDescriptionPopover: React.FC<any> = (props) => {
	const [anchorEl, setAnchorEl] = React.useState(null);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
	};

	const open = Boolean(anchorEl);
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Fragment>
			<div className='okr-description'>
				<OKRButton className='description-arrow' icon={<BackArrow />} handleClick={handleClick}></OKRButton>
				<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
					<ClickAwayListener onClickAway={handleClose}>
						<div className='textarea-expand'>
							Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
							industry's standard dummy text ever since the 1500s
							<a href='#'>test</a>
						</div>
					</ClickAwayListener>
				</Popper>
			</div>
		</Fragment>
	);
};
