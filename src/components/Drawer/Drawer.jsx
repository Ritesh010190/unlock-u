import React from 'react';
import PropTypes from 'prop-types';
import { Drawer as PopUp, Paper, Tab, Tabs } from '@material-ui/core';
import './styles.scss';

const Drawer = ({ anchor, open, setProfileOpen, tabLabels, children, value, setValue }) => (
	<PopUp open={open} anchor={anchor} onClose={() => setProfileOpen(false)}>
		<Paper>
			<Tabs
				value={value}
				onChange={(e, value) => setValue(value)}
				TabIndicatorProps={{ style: { background: '#39A3FA' } }}
				textColor='primary'
				className='popup-tabs'
				centered
			>
				{tabLabels.map((label) => (
					<Tab label={label} />
				))}
			</Tabs>
		</Paper>
		<Paper className='popup-content'>{children}</Paper>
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
