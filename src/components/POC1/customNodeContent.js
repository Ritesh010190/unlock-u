import React from 'react';

const styles = {
	nodeContainer: {
		minHeight: '150px',
		backgroundColor: '#ffffff',
		color: '#227c9d',
		display: 'flex',
		justifyContent: 'center',
		borderRadius: '1rem',
	},
	nodeDetails: {
		width: '100%',
		padding: '1rem',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
	},
	nodeContent: {
		display: 'flex',
		alignItems: 'center',
	},
	nodeTeam: {
		width: '100%',
		textAlign: 'center',
	},
	nodeTeamName: {
		marginBottom: '0.5rem',
		color: '#000000',
		fontSize: '1.5rem',
	},
	nodeTeamMemberImg: {
		width: '50px',
		height: '50px',
		borderRadius: '50%',
		margin: '0.2rem',
	},
	nodeImg: {
		width: '90px',
		height: '90px',
		borderRadius: '1rem',
	},
	nodeInfo: {
		marginLeft: '1.5rem',
		color: '#000000',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'space-evenly',
	},
	nodeName: {
		paddingBottom: '0.3rem',
		fontSize: '1.5rem',
		fontWeight: 'bold',
	},
	nodeRole: {
		paddingBottom: '0.5rem',
		fontSize: '1.2rem',
	},
	nodeDepartment: {
		padding: '0.5rem',
		textAlign: 'center',
		display: 'flex',
		alignItems: 'center',
		backgroundColor: '#ffcb77',
		borderRadius: '1rem',
		color: '#227c9d',
	},
	icon: {
		marginRight: '0.5rem',
	},
};
const nodeWidth = 280;
const nodeHeight = 150;
const CustomNodeContent = (props) => {
	console.log(props, 'asdads');
	return (
		<foreignObject
			id={`org-foreignObject-card_${props.data.id}`}
			class={`org-chart-card_${props.data.id}`}
			width={nodeWidth}
			height={nodeHeight}
		>
			<div
				style={styles.nodeContainer}
				onClick={(event) => {
					props.loadOkr(props.data.id);
				}}
			>
				<div style={styles.nodeDetails}>
					{props.data.team === '' ? (
						<div style={styles.nodeContent}>
							<img style={styles.nodeImg} src={props.data.imageUrl} alt='Profile' />
							<div style={styles.nodeInfo}>
								<div style={styles.nodeName}>{props.data.name}</div>
								<div style={styles.nodeRole}>{props.data.positionName}</div>
								{props.data.department && (
									<div style={styles.nodeDepartment}>
										<div>{props.data.department}</div>
									</div>
								)}
							</div>
						</div>
					) : (
						<div style={styles.nodeTeam}>
							<div style={styles.nodeTeamName}>{props.data.team}</div>
						</div>
					)}

					{(props.data.type === 2 || props.data.type === 'onlyKr') &&
						props.data.krList &&
						props.data.krList.map((krData) => {
							return (
								<div
									variant='h5'
									onClick={(e) => {
										e.preventDefault();
										e.stopPropagation();
										props.loadKRList(props.data.id, krData);
									}}
									className={`team-count`}
								>
									{krData.name}
								</div>
							);
						})}
				</div>
			</div>
		</foreignObject>
	);
};

export default CustomNodeContent;
