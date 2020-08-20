import React from 'react';
import PropTypes from 'prop-types';
import { IconButton, Drawer as PopUp, Paper, Tab, Tabs } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import './styles.scss';

const Drawer = ({ anchor, open, setDrawerOpen, tabLabels, children, value, setValue }) => (
	<PopUp open={open} className='okr-drawer' anchor={anchor} onClose={() => setDrawerOpen(false)}>
		<Paper>
			<Tabs
				value={value}
				onChange={(e, value) => setValue(value)}
				TabIndicatorProps={{ style: { background: '#39A3FA' } }}
				textColor='primary'
				className='drawer-tabs'
				centered
			>
				{tabLabels.map((label) => (
					<Tab label={label} />
				))}
			</Tabs>
		</Paper>
		<IconButton className='drawer-close-button' onClick={() => setDrawerOpen(false)}>
			<RightArrowIcon />
		</IconButton>
		<Paper className='drawer-content'>{children}</Paper>
	</PopUp>
);

Drawer.defaultProps = {
	anchor: 'right',
};

Drawer.propTypes = {
	anchor: PropTypes.string,
	open: PropTypes.bool.isRequired,
	setProfileOpen: PropTypes.func.isRequired,
	tabLabels: PropTypes.arrayOf(PropTypes.string).isRequired,
	children: PropTypes.node.isRequired,
	value: PropTypes.number.isRequired,
	setValue: PropTypes.func.isRequired,
};

export default Drawer;
