import React, { Fragment } from 'react';
import { Box, ClickAwayListener, Popper } from '@material-ui/core';
import { BackArrow } from '../../../../config/svg/GlobalSvg';
import { OKRButton } from '../../../Common/OKRButton';

export const OkrDescriptionPopover: React.FC<any> = (props) => {
	const { description } = props;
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
			<Box className='okr-description'>
				<OKRButton className='description-arrow' icon={<BackArrow />} handleClick={handleClick}></OKRButton>
				<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
					<ClickAwayListener onClickAway={handleClose}>
						<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: description }}></Box>
					</ClickAwayListener>
				</Popper>
			</Box>
		</Fragment>
	);
};
