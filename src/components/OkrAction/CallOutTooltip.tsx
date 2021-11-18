import React from 'react';
import { Box, ClickAwayListener, Grow, Popper, Typography } from '@material-ui/core';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';
import { WavingHandIcon } from '../../config/svg/CommonSvg';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';

export const CallOutTooltip: React.FC<any> = (props) => {
	const {
		open,
		iconForText,
		handlePrev,
		handleNext,
		showPrevious = false,
		showNext = false,
		showDone = false,
		//tooltipIcon = '',
	} = props;
	const handleClose = () => {
		props.setAnchorEl(null);
		props.setCallOut({ open: false, text: '' });
		removeLocalStorageItem('showCallouts');
	};
	const clickAwayhandleClose = () => {
		if (!getLocalStorageItem('showCallouts')) {
			props.setAnchorEl(null);
			props.setCallOut({ open: false, text: '' });
		}
	};
	const handleDoneClose = () => {
		props.setAnchorEl(null);
		props.setCallOut({ open: false, text: '' });
	};
	const modifiers = iconForText
		? {
				applyStyle: {
					enabled: true,
					gpuAcceleration: false,
				},
		  }
		: {};
	return (
		<ClickAwayListener onClickAway={clickAwayhandleClose}>
			<Popper
				className={iconForText ? props.classname : `callout-tooltip  ${props.classname}`}
				open={open}
				anchorEl={props.anchorEl}
				placement={props.placement ? props.placement : 'bottom-start'}
				modifiers={modifiers}
			>
				{({ TransitionProps }) => (
					<Grow {...TransitionProps}>
						<>
							<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleClose} />
							{props.tooltipIcon && (
								<Typography variant='body1' className='tooltip-icon'>
									{props.tooltipIcon}
								</Typography>
							)}
							<Typography variant='body1'>
								{iconForText && <WavingHandIcon />}
								<span dangerouslySetInnerHTML={{ __html: props.text }}></span>
							</Typography>
							<Box
								className={`callout-btn ${
									(showNext && showPrevious) || (showDone && showPrevious)
										? ' '
										: showNext || showDone
										? 'callout-btn-onlysingle'
										: ' '
								}`}
							>
								{showPrevious && <OKRButton className='prev-btn' text={`Prev`} handleClick={handlePrev} />}
								{showNext && <OKRButton className='next-btn' text={`Next`} handleClick={handleNext} />}
								{showDone && <OKRButton className='done-btn' text={`Done`} handleClick={handleDoneClose} />}
							</Box>
						</>
					</Grow>
				)}
			</Popper>
		</ClickAwayListener>
	);
};
