import React, { useEffect, useState } from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import { CompactIcon, RelaxedIcon, UltraCompactIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon } from '../../../config/svg/Action';
import { Enums } from '../../../config/enums';
import TeamOkrFilters from '../AlignmentMapFilter/teamOkrFilters';
import { setLocalStorageItem } from '../../../services/StorageService';

export const AlignmentMapTeamsSecondaryTabs: React.FC<any> = (props) => {
	const { setTabFilter, tabFilter, teamResult } = props;
	const [showNudgeBar, setShowNudgeBar] = useState<any>(false);

	useEffect(() => {
		setShowNudgeBar(true);
	}, []);

	const getAttentionTeamsCount = () => {
		const filterData =
			teamResult && teamResult.length > 0
				? teamResult.filter((item: any) => item.progress === Enums.ONE || item.progress === Enums.TWO)
				: 0;
		if (filterData && filterData.length === 0) {
			setShowNudgeBar(false);
		}
		return (filterData && filterData.length) || 0;
	};

	return (
		<Box className='tabs-secondary secondary-tab-team' id='secondary-tab'>
			<Box className='secondary-tab-team-left'>
				<List className='secondary-filters'>
					<ListItem className={tabFilter === 'relaxed' ? 'active' : ''} key={'relaxed'}>
						<OKRButton
							icon={<RelaxedIcon />}
							title={'Relaxed'}
							handleClick={(e) => {
								setTabFilter('relaxed');
								setLocalStorageItem('activeTab', 'teamsOkr_relaxed');
								setShowNudgeBar(true);
							}}
						></OKRButton>
					</ListItem>
					<ListItem className={tabFilter === 'compact' ? 'active' : ''} key={'compact'}>
						<OKRButton
							icon={<CompactIcon />}
							title={'Compact'}
							handleClick={() => {
								setTabFilter('compact');
								setLocalStorageItem('activeTab', 'teamsOkr_compact');
								setShowNudgeBar(true);
							}}
						></OKRButton>
					</ListItem>
					<ListItem className={tabFilter === 'ultracompact' ? 'active' : ''} key={'ultracompact'}>
						<OKRButton
							icon={<UltraCompactIcon />}
							title={'Ultra Compact'}
							handleClick={() => {
								setTabFilter('ultracompact');
								setLocalStorageItem('activeTab', 'teamsOkr_ultracompact');
								setShowNudgeBar(true);
							}}
						></OKRButton>
					</ListItem>
					<ListItem className='active-color'></ListItem>
				</List>
				<Box className='teams-filter'>
					<TeamOkrFilters {...props} />
				</Box>
			</Box>
			{/*showNudgeBar && (
				<Box className='nudge-message-box'>
					<Box className='nudge-bar'>
						<Typography variant='body2'>
							{getAttentionTeamsCount()} items need your attention. Take the next few mins to update progress.
						</Typography>
						<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={() => setShowNudgeBar(false)} />
					</Box>
				</Box>
			)*/}
		</Box>
	);
};
