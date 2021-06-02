import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Avatar, Box, ButtonGroup, Link, List, ListItem, Typography } from '@material-ui/core';
import {
	AllOkrsIcon,
	CompactIcon,
	ExpandIcon,
	RelaxedIcon,
	TeamIcon,
	UltraCompactIcon,
} from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
import { CancelIcon } from '../../../config/svg/Action';
import { Enums } from '../../../config/enums';
import { AlignmentMapFilter } from '../AlignmentMapFilter';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import { LeftArrow } from '../../../config/svg/ArrowSvg';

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
								setShowNudgeBar(true);
							}}
						></OKRButton>
					</ListItem>
					{/*	<ListItem>
						<OKRButton icon={<ExpandIcon />} title={'Expand All'}></OKRButton>
					</ListItem>*/}
					<ListItem className='active-color'></ListItem>
				</List>
				<Box className='goal-okr-filter alignment-map-filter'>
					<AlignmentMapFilter {...props} />
				</Box>
				{/* 
				<Box className='back-link'>
					<Link>
						<LeftArrow />
					</Link>
				</Box>
				<Box className='search-people-user-info'>
					<Avatar></Avatar>
					<Typography variant='h4'>Beatrix AMTST Philipp</Typography>
					<OKRTabPanelCard {...props} data={props.userDetail} userDetail={props.userDetail} />
				</Box> */}
			</Box>
			{showNudgeBar ? (
				<Box className='nudge-message-box'>
					<Box className='nudge-bar'>
						<Typography variant='body2'>
							{getAttentionTeamsCount()} items need your attention. Take the next few mins to update progress.
						</Typography>
						<OKRButton className='cancel-btn' icon={<CancelIcon />} handleClick={() => setShowNudgeBar(false)} />
					</Box>
				</Box>
			) : (
				''
			)}
		</Box>
	);
};
