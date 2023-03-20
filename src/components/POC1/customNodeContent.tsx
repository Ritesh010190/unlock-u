import React from 'react';
import { Typography, Avatar, Tooltip, Box, Chip } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ProgressBar } from '../Common/ProgressBar';
import { confidenceIcon, getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';
import { KrConfidence } from '../Common/KrConfidence';
import { OKRButton } from '../Common/OKRButton';
import { AlignOKRIcon } from '../../config/svg/CommonSvg';

const nodeWidth = 340;
const nodeHeight = 150;
const CustomNodeContent = (props: any) => {
	const { t } = useTranslation();

	return (
		<foreignObject
			id={`org-foreignObject-card_${props.data.id}`}
			className={`alignment-card-wrap_${props.data.id}`}
			width={nodeWidth}
			height={nodeHeight}
		>
			<Box
				//style={styles.nodeContainer}
				onClick={(event) => {
					props.loadOkr(props.data.id);
				}}
				className={'alignment-okr-card'}
			>
				{props.data.type === 4 && (
					<Box className='alignment-info'>
						<Box className='kr-align-status'>
							<Typography variant='subtitle2'>{props.data.assigned && <>{props.data.assigned} Assigned</>}</Typography>
							<Typography variant='subtitle2'>{props.data.aligned && <>{props.data.aligned} Aligned</>}</Typography>
						</Box>
						<Box className='kr-info'>
							<Tooltip arrow title={'Kr name'}>
								<Typography variant='subtitle2'>{'Kr Title'}</Typography>
							</Tooltip>
						</Box>
					</Box>
				)}
				{((props.data.type === 2 && props.data.teams) || (props.data.type !== 3 && props.data.type !== 4)) && (
					<Box
						//style={styles.nodeDetails}
						className='card-top'
					>
						<Box className='okr-title'>
							{props.data.type !== 3 && props.data.type !== 4 && (
								<Tooltip arrow title={props.data?.teamName?.length > 80 ? props.data?.teamName : ''}>
									<Typography variant='h5'>
										{props.data?.teamName?.length > 80
											? `${props.data?.teamName.substring(0, 80)}...`
											: `${props.data?.teamName}`}
									</Typography>
								</Tooltip>
							)}
						</Box>

						{props.data.type === 2 && props.data.teams && (
							<Box className='teams-avatars teams-chips'>
								{props.data.type === 2 &&
									props.data.teams &&
									props.data.teams.map((teamsData: any) => {
										return (
											<>
												<Chip
													avatar={
														<>
															<svg
																width='11'
																height='11'
																viewBox='0 0 11 11'
																fill='none'
																xmlns='http://www.w3.org/2000/svg'
																className='icon-svg'
															>
																<path
																	d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																	fill={getRandomColor(teamsData.colorCode)}
																	stroke={getRandomColor(teamsData.colorCode)}
																	strokeWidth='0.5'
																/>
																<path
																	d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																	fill={getRandomColor(teamsData.colorCode)}
																	stroke={getRandomColor(teamsData.colorCode)}
																	strokeWidth='0.5'
																/>
																<path
																	d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																	fill={getRandomColor(teamsData.colorCode)}
																	stroke={getRandomColor(teamsData.colorCode)}
																	strokeWidth='0.5'
																/>
															</svg>
															{teamsData.imagePath ? (
																<Avatar src={teamsData.imagePath} className='team-avatar-smaller' />
															) : (
																<Avatar
																	style={{
																		backgroundColor: getRandomBackgroundColor(teamsData.backGroundColorCode),
																		color: getRandomColor(teamsData.colorCode),
																	}}
																	className='team-avatar-smaller'
																>
																	{getUserName({ fullName: teamsData.name, firstName: '', lastName: '' })}
																</Avatar>
															)}
														</>
													}
													style={{
														backgroundColor: getRandomBackgroundColor(teamsData.backGroundColorCode),
														color: getRandomColor(teamsData.colorCode),
													}}
												/>
											</>
										);
									})}
							</Box>
						)}
						{props.data.type !== 3 && props.data.type !== 4 && (
							<Box className='alignment-card-progress'>
								<ProgressBar score={props.data.progress} t={t} />
							</Box>
						)}
					</Box>
				)}
				<Box className='card-bottom'>
					<Box className='kr-list'>
						{(props.data.type === 2 || props.data.type === 3 || props.data.type === 4) &&
							props.data.krList &&
							props.data.krList.map((krData: any) => {
								return (
									<Box className='kr-list-item' style={{ display: 'flex' }}>
										<Box className='kr-col1'>
											<Tooltip arrow title={'Aligned'}>
												<Typography component={'span'} className={'align-icon'}>
													<AlignOKRIcon />
												</Typography>
											</Tooltip>
											{props.data.type === 2 ? (
												<Tooltip arrow title={krData.name?.length > 26 ? krData.name : ''}>
													<Typography
														variant='body2'
														onClick={(e) => {
															e.preventDefault();
															e.stopPropagation();
															props.loadKRList(props.data.id, krData);
														}}
													>
														{krData.name?.length > 26 ? `${krData.name.substring(0, 26)}...` : `${krData.name}`}
													</Typography>
												</Tooltip>
											) : (
												<Box className='user-info'>
													<Box className='user-img'>
														<Avatar className='avatar-default' key={`user-icon`} src={''}>
															SG
														</Avatar>
													</Box>
													<Box className='user-info-details'>
														<Tooltip arrow title={krData.name?.length > 20 ? krData.name : ''}>
															<Typography
																variant='body2'
																onClick={(e) => {
																	e.preventDefault();
																	e.stopPropagation();
																	props.loadKRList(props.data.id, krData);
																}}
															>
																{krData.name?.length > 20 ? `${krData.name.substring(0, 20)}...` : `${krData.name}`}
															</Typography>
														</Tooltip>
													</Box>
												</Box>
											)}
										</Box>
										<Box className='kr-col2'>
											{props.data.type === 2 ? (
												<Box className='teams-avatars teams-chips'>
													{props.data.teams && props.data.teams.length > 0 && (
														<>
															<Chip
																avatar={
																	<>
																		{/* <svg
																			width='11'
																			height='11'
																			viewBox='0 0 11 11'
																			fill='none'
																			xmlns='http://www.w3.org/2000/svg'
																			className='icon-svg'
																		>
																			<path
																				d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																				fill={getRandomColor(props.data.teams[0].colorCode)}
																				stroke={getRandomColor(props.data.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																			<path
																				d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																				fill={getRandomColor(props.data.teams[0].colorCode)}
																				stroke={getRandomColor(props.data.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																			<path
																				d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																				fill={getRandomColor(props.data.teams[0].colorCode)}
																				stroke={getRandomColor(props.data.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																		</svg> */}
																		{props.data.teams[0].imagePath ? (
																			<Avatar src={props.data.teams[0].imagePath} className='team-avatar-smaller' />
																		) : (
																			<Avatar
																				style={{
																					backgroundColor: getRandomBackgroundColor(
																						props.data.teams[0].backGroundColorCode
																					),
																					color: getRandomColor(props.data.teams[0].colorCode),
																				}}
																				className='team-avatar-smaller'
																			>
																				{getUserName({
																					fullName: props.data.teams[0].name,
																					firstName: '',
																					lastName: '',
																				})}
																			</Avatar>
																		)}
																	</>
																}
																style={{
																	backgroundColor: getRandomBackgroundColor(props.data.teams[0].backGroundColorCode),
																	color: getRandomColor(props.data.teams[0].colorCode),
																}}
															/>
															<Chip
																avatar={
																	<>
																		<svg
																			width='11'
																			height='11'
																			viewBox='0 0 11 11'
																			fill='none'
																			xmlns='http://www.w3.org/2000/svg'
																			className='icon-svg'
																		>
																			<path
																				d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																				fill={getRandomColor(props.data.teams[0].colorCode)}
																				stroke={getRandomColor(props.data.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																			<path
																				d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																				fill={getRandomColor(props.data.teams[0].colorCode)}
																				stroke={getRandomColor(props.data.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																			<path
																				d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																				fill={getRandomColor(props.data.teams[0].colorCode)}
																				stroke={getRandomColor(props.data.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																		</svg>
																		{props.data.teams[0].imagePath ? (
																			<Avatar src={props.data.teams[0].imagePath} className='team-avatar-smaller' />
																		) : (
																			<Avatar
																				style={{
																					backgroundColor: getRandomBackgroundColor(
																						props.data.teams[0].backGroundColorCode
																					),
																					color: getRandomColor(props.data.teams[0].colorCode),
																				}}
																				className='team-avatar-smaller'
																			>
																				{getUserName({
																					fullName: props.data.teams[0].name,
																					firstName: '',
																					lastName: '',
																				})}
																			</Avatar>
																		)}
																	</>
																}
																style={{
																	backgroundColor: getRandomBackgroundColor(props.data.teams[0].backGroundColorCode),
																	color: getRandomColor(props.data.teams[0].colorCode),
																}}
															/>
														</>
													)}
													{/* {props.data.teams && props.data.teams.length > 1 && (
														<Typography variant='subtitle2' className={`blue-count-circle`}>
															{props.data.teams.length - 1}
														</Typography>
													)} */}
												</Box>
											) : (
												<Box className='teams-avatars teams-chips'>
													{krData.teams && krData.teams.length > 0 && (
														<>
															<Chip
																avatar={
																	<>
																		<svg
																			width='11'
																			height='11'
																			viewBox='0 0 11 11'
																			fill='none'
																			xmlns='http://www.w3.org/2000/svg'
																			className='icon-svg'
																		>
																			<path
																				d='M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z'
																				fill={getRandomColor(krData.teams[0].colorCode)}
																				stroke={getRandomColor(krData.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																			<path
																				d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																				fill={getRandomColor(krData.teams[0].colorCode)}
																				stroke={getRandomColor(krData.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																			<path
																				d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																				fill={getRandomColor(krData.teams[0].colorCode)}
																				stroke={getRandomColor(krData.teams[0].colorCode)}
																				strokeWidth='0.5'
																			/>
																		</svg>
																		{krData.teams[0].imagePath ? (
																			<Avatar src={krData.teams[0].imagePath} className='team-avatar-smaller' />
																		) : (
																			<Avatar
																				style={{
																					backgroundColor: getRandomBackgroundColor(
																						krData.teams[0].backGroundColorCode
																					),
																					color: getRandomColor(krData.teams[0].colorCode),
																				}}
																				className='team-avatar-smaller'
																			>
																				{getUserName({ fullName: krData.teams[0].name, firstName: '', lastName: '' })}
																			</Avatar>
																		)}
																	</>
																}
																style={{
																	backgroundColor: getRandomBackgroundColor(krData.teams[0].backGroundColorCode),
																	color: getRandomColor(krData.teams[0].colorCode),
																}}
															/>
														</>
													)}
													{krData.teams && krData.teams.length > 1 && (
														<Typography variant='subtitle2' className={`blue-count-circle`}>
															{krData.teams.length - 1}
														</Typography>
													)}
												</Box>
											)}
										</Box>
										<Box className='kr-col3'>
											{krData.confidenceValue && (
												<Box className='alignment-card-confidence'>{confidenceIcon(krData.confidenceValue || '')}</Box>
											)}

											<Box className='progress-value'>
												<Typography variant='body2'>{krData.progressValue || 0}%</Typography>
											</Box>
										</Box>
									</Box>
								);
							})}
					</Box>
				</Box>
			</Box>
		</foreignObject>
	);
};

export default CustomNodeContent;
