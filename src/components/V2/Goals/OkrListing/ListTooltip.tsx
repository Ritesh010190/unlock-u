import React, { useRef, Fragment, useState, useEffect } from 'react';
import { Box, ClickAwayListener, Popper, Tooltip, Typography } from '@material-ui/core';

export const ListTooltip: React.FC<any> = (props) => {
	const { objName, description } = props;

	const [anchorEl, setAnchorEl] = React.useState(null);
	const open = Boolean(anchorEl);
	const divRef = useRef<any>(null);
	const [allowTooltip, setAllowTooltip] = useState(false);
	let arrowHtml: any = [];

	useEffect(() => {
		if (!allowTooltip && divRef.current.scrollHeight > divRef.current.offsetHeight) {
			setAllowTooltip(true);
		} else {
			//if (description) {
			arrowHtml.push(
				<span className='description-arrow' onClick={handleClick}>
					{'arrow'}
				</span>
			);
			//}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
	};
	const handleClose = () => {
		setAnchorEl(null);
	};

	return (
		<Fragment>
			{allowTooltip ? (
				<Fragment>
					<Tooltip title={objName} arrow>
						<Typography variant='h4' className='withTooltip' ref={divRef}>
							{objName}
						</Typography>
					</Tooltip>
					{description && (
						<Fragment>
							<Tooltip title={'Description'} arrow>
								<span onClick={handleClick} className='description-arrow description-arrow-tooltip'>
									arrow
								</span>
							</Tooltip>
							<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
								<ClickAwayListener onClickAway={handleClose}>
									<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: description }}></Box>
								</ClickAwayListener>
							</Popper>
						</Fragment>
					)}
				</Fragment>
			) : (
				<Fragment>
					<Typography variant='h4' className='withoutTooltip' ref={divRef}>
						<Fragment>
							{objName}
							{description && (
								<Tooltip title={'Description'} arrow>
									<span className='des-without-tooltip'>{arrowHtml}</span>
								</Tooltip>
							)}
						</Fragment>
					</Typography>
					{description && (
						<Popper className='okr-description-popup' open={open} anchorEl={anchorEl} placement='bottom-start'>
							<ClickAwayListener onClickAway={handleClose}>
								<Box className='textarea-expand' dangerouslySetInnerHTML={{ __html: description }}></Box>
							</ClickAwayListener>
						</Popper>
					)}
				</Fragment>
			)}
		</Fragment>
	);
};
