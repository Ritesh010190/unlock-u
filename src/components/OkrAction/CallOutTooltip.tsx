import React, { useEffect } from 'react';
import { Box, ClickAwayListener, Grow, Popper, Typography } from '@material-ui/core';
import { CancelIcon } from '../../config/svg/Action';
import { OKRButton } from '../Common/OKRButton';
import { WavingHandIcon } from '../../config/svg/CommonSvg';

export const CallOutTooltip: React.FC<any> = (props) => {
	const {
		open,
		timer,
		iconForText,
		handlePrev,
		handleNext,
		showPrevious = false,
		showNext = false,
		showDone = false,
	} = props;
	const handleClose = () => {
		props.setAnchorEl(null);
		props.setCallOut({ open: false, text: '' });
	};
	// useEffect(() => {
	// 	if (open) {
	// 		setTimeout(() => {
	// 			props.setAnchorEl(null);
	// 			props.setCallOut({ open: false, text: '', timer: 0 });
	// 		}, timer);
	// 	}
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [open, timer]);
	const modifiers = iconForText
		? {
				applyStyle: {
					enabled: true,
					gpuAcceleration: false,
				},
		  }
		: {};
	return (
		<Popper
			className={iconForText ? props.classname : `callout-tooltip  ${props.classname}`}
			open={open}
			anchorEl={props.anchorEl}
			placement={props.placement ? props.placement : 'bottom-start'}
			modifiers={modifiers}
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<ClickAwayListener onClickAway={handleClose}>
						<>
							<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={handleClose} />
							<Typography variant='body1'>
								{iconForText && <WavingHandIcon />}
								{props.text}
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
								{showDone && <OKRButton className='done-btn' text={`Done`} handleClick={handleClose} />}
							</Box>
						</>
					</ClickAwayListener>
				</Grow>
			)}
		</Popper>
	);
};
