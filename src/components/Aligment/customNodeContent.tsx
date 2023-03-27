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
	const { virtualLink, toggleVirtualLink } = props;
	const { t } = useTranslation();

	const getTitleName = () => {
		let title = props.data.type === 5 ? props.data.linkedObjectiveName : props.data?.objectiveName;
		return (
			<Box className='okr-title'>
				{props.data.type !== 3 && props.data.type !== 4 && (
					<Tooltip arrow title={title?.length > 80 ? title : ''}>
						<Typography variant='h5'>{title?.length > 80 ? `${title.substring(0, 80)}...` : `${title}`}</Typography>
					</Tooltip>
				)}
			</Box>
		);
	};

	const getKrInfoHeading = () => {
		return props.data.type === 4 ? (
			<Box className='alignment-info'>
				<Box className='kr-align-status'>
					<Typography variant='subtitle2'>{<>{props.data.assignedCount} Assigned</>}</Typography>
					<Typography variant='subtitle2'>{<>{props.data.alignedCount} Aligned</>}</Typography>
				</Box>
				<Box className='kr-info'>
					<Tooltip arrow title={'Kr name'}>
						<Typography variant='subtitle2'>{'Kr Info'}</Typography>
					</Tooltip>
				</Box>
			</Box>
		) : (
			<></>
		);
	};

	const getVirtualIcon = () => {
		return props.data.type === 2 && virtualLink && props.data.virtualOKRs.length > 0 ? (
			<Box
				className='virtual-icon'
				onClick={(e) => {
					e.preventDefault();
					e.stopPropagation();
					props.toggleVirtualLink(props.data);
				}}
			>
				<svg width='30' height='30' viewBox='0 0 30 30' fill='none' xmlns='http://www.w3.org/2000/svg'>
					<path
						fill-rule='evenodd'
						clip-rule='evenodd'
						d='M12.3755 4.09714C11.9823 4.48022 11.6412 5.20564 11.6412 6.68744C11.6412 8.1686 11.9821 8.91892 12.3865 9.32091C12.7927 9.72474 13.552 10.0648 15.0442 10.0648C16.5356 10.0648 17.3306 9.72493 17.7647 9.30573C18.1881 8.89673 18.5417 8.14636 18.5417 6.68744C18.5417 5.22821 18.1882 4.50248 17.7757 4.11215C17.3459 3.70542 16.5505 3.37494 15.0442 3.37494C13.5367 3.37494 12.7773 3.70582 12.3755 4.09714ZM10.2823 1.94809C11.4896 0.772214 13.1816 0.374939 15.0442 0.374939C16.908 0.374939 18.6113 0.772615 19.8377 1.93308C21.0814 3.10995 21.5417 4.79047 21.5417 6.68744C21.5417 8.58471 21.0815 10.273 19.8488 11.4636C18.6266 12.644 16.923 13.0648 15.0442 13.0648C13.1664 13.0648 11.4742 12.6442 10.2714 11.4484C9.06674 10.2508 8.6412 8.56247 8.6412 6.68744C8.6412 4.81304 9.06663 3.13221 10.2823 1.94809ZM19.1119 19.4976L10.9765 19.4976C8.42992 19.4976 6.375 21.5525 6.375 24.0769V26.6249L23.7134 26.6249V24.0769C23.7134 21.5525 21.6585 19.4976 19.1119 19.4976ZM10.9765 16.4976L19.1119 16.4976C23.3049 16.4976 26.7134 19.8852 26.7134 24.0769V28.1249C26.7134 28.9534 26.0419 29.6249 25.2134 29.6249L4.875 29.6249C4.47718 29.6249 4.09564 29.4669 3.81434 29.1856C3.53304 28.9043 3.375 28.5228 3.375 28.1249V24.0769C3.375 19.8852 6.78358 16.4976 10.9765 16.4976Z'
						fill='#292929'
					/>
				</svg>
			</Box>
		) : (
			<></>
		);
	};

	const getKrOrcontributorList = () => {
		return (props.data.type === 2 || props.data.type === 3 || props.data.type === 4) && props.data.okrViewKeyResults ? (
			props.data.okrViewKeyResults.map((krData: any) => {
				return (
					<Box
						className={`kr-list-item ${props.data.type === 2 && krData.goalKeyId === props.activeKrId ? 'active' : ''}`}
						style={{ display: 'flex' }}
						onClick={(e) => {
							e.preventDefault();
							e.stopPropagation();
							props.loadKRList(props.data.id, krData, props.data);
						}}
					>
						<Box className='kr-col1'>
							<Tooltip arrow title={'Aligned'}>
								<Typography component={'span'} className={'align-icon'}>
									{props.data.isAligned && <AlignOKRIcon />}
								</Typography>
							</Tooltip>
							{props.data.type === 2 ? (
								<Tooltip arrow title={krData.keyDescription?.length > 26 ? krData.keyDescription : ''}>
									<Typography variant='body2'>
										{krData.keyDescription?.length > 26
											? `${krData.keyDescription.substring(0, 26)}...`
											: `${krData.keyDescription}`}
									</Typography>
								</Tooltip>
							) : (
								<Box className='user-info'>
									<Box className='user-img'>
										{krData.ownerImagePath ? (
											<Avatar src={krData.ownerImagePath} className='team-avatar-smaller' />
										) : (
											<Avatar
												style={{
													backgroundColor: getRandomBackgroundColor(krData.backGroundColorCode),
													color: getRandomColor(krData.colorCode),
												}}
												className='team-avatar-smaller'
											>
												{getUserName({
													fullName: krData.ownerName,
													firstName: '',
													lastName: '',
												})}
											</Avatar>
										)}
									</Box>
									<Box className='user-info-details'>
										<Tooltip arrow title={krData.keyDescription?.length > 20 ? krData.keyDescription : ''}>
											<Typography
												variant='body2'
												onClick={(e) => {
													e.preventDefault();
													e.stopPropagation();
													props.loadKRList(props.data.id, krData, props.data);
												}}
											>
												{krData.keyDescription?.length > 20
													? `${krData.keyDescription.substring(0, 20)}...`
													: `${krData.keyDescription}`}
											</Typography>
										</Tooltip>
									</Box>
								</Box>
							)}
						</Box>
						<Box className='kr-col2'>
							{props.data.type === 2 ? (
								<Box className='teams-avatars teams-chips'>
									{props.data.teamName && props.data.teamId && (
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
																fill={getRandomColor(props.data.colorCode)}
																stroke={getRandomColor(props.data.colorCode)}
																strokeWidth='0.5'
															/>
															<path
																d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
																fill={getRandomColor(props.data.colorCode)}
																stroke={getRandomColor(props.data.colorCode)}
																strokeWidth='0.5'
															/>
															<path
																d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
																fill={getRandomColor(props.data.colorCode)}
																stroke={getRandomColor(props.data.colorCode)}
																strokeWidth='0.5'
															/>
														</svg> */}
														{props.data.teamLogoImagePath ? (
															<Avatar src={props.data.teamLogoImagePath} className='team-avatar-smaller' />
														) : (
															<Avatar
																style={{
																	backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
																	color: getRandomColor(props.data.colorCode),
																}}
																className='team-avatar-smaller'
															>
																{getUserName({
																	fullName: props.data.teamName,
																	firstName: '',
																	lastName: '',
																})}
															</Avatar>
														)}
													</>
												}
												style={{
													backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
													color: getRandomColor(props.data.colorCode),
												}}
											/>
										</>
									)}
								</Box>
							) : (
								<Box className='teams-avatars teams-chips'>
									{props.data.teamName && props.data.teamId && (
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
																	backgroundColor: getRandomBackgroundColor(props.data.teams[0].backGroundColorCode),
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
														{props.data.teamLogoImagePath ? (
															<Avatar src={props.data.teamLogoImagePath} className='team-avatar-smaller' />
														) : (
															<Avatar
																style={{
																	backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
																	color: getRandomColor(props.data.colorCode),
																}}
																className='team-avatar-smaller'
															>
																{getUserName({
																	fullName: props.data.teamLogoImagePath,
																	firstName: '',
																	lastName: '',
																})}
															</Avatar>
														)}
													</>
												}
												style={{
													backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
													color: getRandomColor(props.data.colorCode),
												}}
											/>
										</>
									)}
								</Box>
							)}
						</Box>
						<Box className='kr-col3'>
							{krData.confidenceId ? (
								<Box className='alignment-card-confidence'>{confidenceIcon(krData.confidenceId || '')}</Box>
							) : (
								''
							)}

							<Box className='progress-value'>
								<Typography variant='body2'>{krData.krProgress || 0}%</Typography>
							</Box>
						</Box>
					</Box>
				);
			})
		) : (
			<></>
		);
	};

	return (
		<foreignObject
			id={`org-foreignObject-card_${props.data.id}`}
			className={`alignment-card-wrap_${props.data.id}`}
			width={nodeWidth}
			height={nodeHeight}
		>
			<Box
				onClick={(event) => {
					props.loadOkr(props.data.id);
				}}
				className={'alignment-okr-card'}
			>
				{getVirtualIcon()}
				{getKrInfoHeading()}
				{((props.data.type === 2 && props.data.teams) || (props.data.type !== 3 && props.data.type !== 4)) && (
					<Box className='card-top'>
						{getTitleName()}
						<Box className='card-middle'>
							{props.data.type !== 1 && props.data.teamName && props.data.teamId && (
								<Box className='teams-avatars teams-chips'>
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
														fill={getRandomColor(props.data.colorCode)}
														stroke={getRandomColor(props.data.colorCode)}
														strokeWidth='0.5'
													/>
													<path
														d='M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z'
														fill={getRandomColor(props.data.colorCode)}
														stroke={getRandomColor(props.data.colorCode)}
														strokeWidth='0.5'
													/>
													<path
														d='M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z'
														fill={getRandomColor(props.data.colorCode)}
														stroke={getRandomColor(props.data.colorCode)}
														strokeWidth='0.5'
													/>
												</svg> */}
												{props.data.teamLogoImagePath ? (
													<Avatar src={props.data.teamLogoImagePath} className='team-avatar-smaller' />
												) : (
													<Avatar
														style={{
															backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
															color: getRandomColor(props.data.colorCode),
														}}
														className='team-avatar-smaller'
													>
														{getUserName({
															fullName: props.data.teamName,
															firstName: '',
															lastName: '',
														})}
													</Avatar>
												)}
											</>
										}
										style={{
											backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
											color: getRandomColor(props.data.colorCode),
										}}
									/>
								</Box>
							)}
							{props.data.type === 5 && props.data.virtualOwnerName && (
								<Box className='virtual-avatar'>
									<Box className='user-info'>
										<Box className='user-img'>
											{props.data.virtualOwnerImagePath ? (
												<Avatar src={props.data.virtualOwnerImagePath} className='team-avatar-smaller' />
											) : (
												<>
													<Avatar
														style={{
															backgroundColor: getRandomBackgroundColor(props.data.backGroundColorCode),
															color: getRandomColor(props.data.colorCode),
														}}
														className='team-avatar-smaller'
													>
														{getUserName({
															fullName: props.data.virtualOwnerName,
															firstName: '',
															lastName: '',
														})}
													</Avatar>
												</>
											)}
										</Box>
										<Box className='user-info-details'>
											<Tooltip
												arrow
												title={props.data.virtualOwnerName?.length > 20 ? props.data.virtualOwnerName : ''}
											>
												<Typography variant='body2'>
													{props.data.virtualOwnerName?.length > 20
														? `${props.data.virtualOwnerName.substring(0, 20)}...`
														: `${props.data.virtualOwnerName}`}
												</Typography>
											</Tooltip>
										</Box>
									</Box>
								</Box>
							)}
						</Box>
						{props.data.type !== 3 && props.data.type !== 4 && (
							<Box className='alignment-card-progress'>
								<ProgressBar score={props.data.progress} t={t} />
							</Box>
						)}
					</Box>
				)}
				{(props.data.type === 2 || props.data.type === 3 || props.data.type === 4) && props.data.okrViewKeyResults ? (
					<Box className='card-bottom'>
						<Box className='kr-list'>{getKrOrcontributorList()}</Box>
					</Box>
				) : (
					<></>
				)}
			</Box>
		</foreignObject>
	);
};

export default CustomNodeContent;
