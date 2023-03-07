import React from 'react';
import { Typography, Avatar, Tooltip, Box } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ProgressBar } from '../Common/ProgressBar';
import { getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import { KrConfidence } from '../Common/KrConfidence';

const styles: any = {
	nodeContainer: {
		//minHeight: '150px',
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
const nodeWidth = 300;
const nodeHeight = 150;
const CustomNodeContent = (props: any) => {
	console.log(props, 'asdads');
	const { t } = useTranslation();

	return (
		<foreignObject
			id={`org-foreignObject-card_${props.data.id}`}
			className={`org-chart-card_${props.data.id}`}
			width={nodeWidth}
			height={nodeHeight}
		>
			<Box
				style={styles.nodeContainer}
				onClick={(event) => {
					props.loadOkr(props.data.id);
				}}
			>
				<div style={styles.nodeDetails}>
					{props.data.type === 4 && (
						<>
							{props.data.assigned && <>{props.data.assigned} Assigned</>}
							{props.data.aligned && <>{props.data.aligned} Aligned</>}
						</>
					)}
					{props.data.type !== 3 && props.data.type !== 4 && (
						<Tooltip arrow title={props.data?.teamName?.length > 25 ? props.data?.teamName : ''}>
							<Typography variant='h4' className='team-name'>
								{props.data?.teamName?.length > 25
									? `${props.data?.teamName.substring(0, 25)}...`
									: props.data?.teamName}
							</Typography>
						</Tooltip>
					)}
					<Box className='teams-avatars' style={{ display: 'flex' }}>
						{props.data.type === 2 &&
							props.data.teams &&
							props.data.teams.map((teamsData: any) => {
								return (
									<>
										{teamsData.imagePath ? (
											<Avatar src={teamsData.imagePath} />
										) : (
											<Avatar
												style={{
													backgroundColor: getRandomBackgroundColor(teamsData.backGroundColorCode),
													color: getRandomColor(teamsData.colorCode),
												}}
											>
												{getUserName({ fullName: teamsData.name, firstName: '', lastName: '' })}
											</Avatar>
										)}
									</>
								);
							})}
					</Box>
					{!props.data.type && (
						<>
							<ProgressBar score={props.data.progress} t={t} />
						</>
					)}
					<Box className='kr-list'>
						{(props.data.type === 2 || props.data.type === 3 || props.data.type === 4) &&
							props.data.krList &&
							props.data.krList.map((krData: any) => {
								return (
									<Box className='krlist-item' style={{ display: 'flex' }}>
										<Typography
											variant='h5'
											onClick={(e) => {
												e.preventDefault();
												e.stopPropagation();
												props.loadKRList(props.data.id, krData);
											}}
											className={`team-name`}
										>
											{krData.name}
										</Typography>
										<Typography variant='h5' className={`team-count`}>
											2
										</Typography>
										{props.data.teams && props.data.teams.length > 0 && (
											<Typography variant='h5' className={`team-circle`}>
												{props.data.teams[0].imagePath ? (
													<Avatar src={props.data.teams[0].imagePath} />
												) : (
													<Avatar
														style={{
															backgroundColor: getRandomBackgroundColor(props.data.teams[0].backGroundColorCode),
															color: getRandomColor(props.data.teams[0].colorCode),
														}}
													>
														{getUserName({ fullName: props.data.teams[0].name, firstName: '', lastName: '' })}
													</Avatar>
												)}
											</Typography>
										)}
										{props.data.teams && props.data.teams.length > 1 && (
											<Typography variant='h5' style={{
												backgroundColor: '#39A3FA',
												borderRadius: '15px',
												height: '20px',
												width: '20px',
												textAlign: 'center',
											}} className={`blue-count-circle`}>
												{props.data.teams.length - 1}
											</Typography>
										)}
										{krData.confidenceValue && (
											<Box className='drawer-input-field drawer-date-field helperText-bottom'>
												<KrConfidence
													{...props}
													confidenceValue={krData.confidenceValue}
													confidenceLabel={false}
													handleOpenWeeklyTrend={() => {}}
													handleConfidenceClick={() => {}}
													showWeekelyTrend={false}
													showOnlySelected={true}
												/>
											</Box>
										)}
										{krData.progressValue && (
											<Box className='progress-value'>
												{krData.progressValue}
											</Box>
										)}
									</Box>
								);
							})}
					</Box>
				</div>
			</Box>
		</foreignObject>
	);
};

export default CustomNodeContent;
