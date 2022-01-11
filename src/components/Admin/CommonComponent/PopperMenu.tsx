import React from 'react';
import { Paper, Popper, Grow, ClickAwayListener, List, Box } from '@material-ui/core';

export const PopperMenu: React.FC<any> = (props) => {
	const { open, anchorEl, handleClose, children, connectorIcon = false } = props;

	return (
		<Popper
			className={`popper-menu ${connectorIcon ? '' : 'popper-menu-type1'}`}
			open={open}
			anchorEl={anchorEl}
			placement={'bottom-end'}
			transition
		>
			{({ TransitionProps }) => (
				<Grow {...TransitionProps}>
					<Paper>
						<ClickAwayListener onClickAway={() => handleClose()}>
							<Box>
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
	);
};
