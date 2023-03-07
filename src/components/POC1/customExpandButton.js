import React from 'react';
import plusIcon from './d3OrgChart/assets/plusIcon.svg';
import minusIcon from './d3OrgChart/assets/minusIcon.svg';

const styles = {
	expandBtn: {
		width: '30px',
		height: '30px',
		margin: 'auto',
		color: '#227c9d',
		backgroundColor: '#fef9ef',
		display: 'flex',
		justifyContent: 'center',
		alignItems: 'center',
		border: '2px solid #d3d3d3',
		borderRadius: '50%',
		cursor: 'pointer',
	},
	flex: {
		display: 'flex',
	},
};

const CustomExpandButton = (node) => {
	return (
		<>
			{node && (
				<div style={styles.expandBtn}>
					<span style={styles.flex}>{node.children ? <plusIcon /> : <minusIcon />}</span>
				</div>
			)}
		</>
	);
};

export default CustomExpandButton;
