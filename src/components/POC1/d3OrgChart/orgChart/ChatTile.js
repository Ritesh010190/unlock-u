import React from 'react';
import { Typography, Box, Tooltip } from '@material-ui/core';
import { UserReportingToIcon } from '../../../../config/svg/CommonSvgIcon';
import { ProfileIcon, TeamIcon } from '../../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { ProgressBar } from '../../../Common/ProgressBar';
export const ChatTile = (props) => {
	const { nodeWidth, nodeHeight, record, handleViewOrganization, isOrgChart, loadParent, type, loadOkr } = props;
	const { t } = useTranslation();
	console.log(type);
	return (
		<foreignObject
			id={`org-foreignObject-card_${record.id}`}
			class={`org-chart-card_${record.id}`}
			width={nodeWidth}
			height={nodeHeight}
		>
			<Box
				onClick={() => {
					record.type !== 2 && loadOkr(record);
				}}
				className={`org-chart-card ${isOrgChart && record?.isLoggedInUserTeam ? 'highlight' : ''}`}
			>
				{isOrgChart ? (
					<Tooltip arrow title={record?.teamName?.length > 25 ? record?.teamName : ''}>
						<Typography
							variant='h4'
							className='team-name team-name-link'
							onClick={(event) => handleViewOrganization(event, record)}
						>
							{record?.teamName?.length > 25 ? `${record?.teamName.substring(0, 25)}...` : record?.teamName}
						</Typography>
					</Tooltip>
				) : (
					record.type !== 'onlyKr' && (
						<Tooltip arrow title={record?.teamName?.length > 25 ? record?.teamName : ''}>
							<Typography variant='h4' className='team-name'>
								{record?.teamName?.length > 25 ? `${record?.teamName.substring(0, 25)}...` : record?.teamName}
							</Typography>
						</Tooltip>
					)
				)}
				{record.type !== 'onlyKr' && (
					<Box className={`team-leader-name ${!record?.teamHeadName ? 'no-data' : ''}`}>
						<UserReportingToIcon />
						{record?.teamHeadName ? (
							<Tooltip arrow title={record?.teamHeadName?.length > 25 ? record?.teamHeadName : ''}>
								<Typography variant='h5'>
									{record?.teamHeadName?.length > 25
										? `${record?.teamHeadName.substring(0, 25)}...`
										: record?.teamHeadName}
								</Typography>
							</Tooltip>
						) : (
							<Typography variant='h5'>{t('noLeader')}</Typography>
						)}
					</Box>
				)}
				<Box className='team-info'>
					{!record.type && (
						<>
							<ProgressBar score={record.progress} t={t} />
						</>
					)}
					{(record.type === 2 || record.type === 'onlyKr') &&
						record.krList &&
						record.krList.map((krData) => {
							return (
								<Typography variant='h5' onClick={() => loadParent(record, krData)} className={`team-count`}>
									{krData.name}
								</Typography>
							);
						})}
				</Box>
				{record.type === 4 && !record.krList && (
					<Box className='team-info'>
						<Typography variant='h5' className={`team-count ${!record?.childTeamsCount ? 'no-data' : ''}`}>
							<TeamIcon />
							{record?.childTeamsCount ? `${record?.childTeamsCount} ${t('teamsLabel')}` : `${t('noTeams')}`}
						</Typography>
						<Typography variant='h5' className={`team-member-count ${!record?.employeeCount ? 'no-data' : ''}`}>
							<ProfileIcon />
							{record?.employeeCount ? `${record?.employeeCount} ${t('membersLabel')}` : `${t('noMembers')}`}
						</Typography>
					</Box>
				)}
			</Box>
		</foreignObject>
	);
};
