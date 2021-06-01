import React from 'react';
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
import { AlignmentMapFilter } from '../AlignmentMapFilter';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import { LeftArrow } from '../../../config/svg/ArrowSvg';

export const AlignmentMapSecondaryTabs: React.FC<any> = (props) => {
	const {
		tabValue,
		handleTabChange,
		setTabFilter,
		tabFilter,
		setTabButtonFilter,
		tabButtonFilter,
		addAlignmentFilter,
	} = props;

	return (
		<Box className='tabs-secondary' id='secondary-tab'>
			{tabButtonFilter === 'okrView' ? (
				<List className='secondary-filters'>
					<ListItem className={tabFilter === 'relaxed' ? 'active' : ''} key={'relaxed'}>
						<OKRButton
							icon={<RelaxedIcon />}
							title={'Relaxed'}
							handleClick={(e) => setTabFilter('relaxed')}
						></OKRButton>
					</ListItem>
					<ListItem className={tabFilter === 'compact' ? 'active' : ''} key={'compact'}>
						<OKRButton icon={<CompactIcon />} title={'Compact'} handleClick={() => setTabFilter('compact')}></OKRButton>
					</ListItem>
					<ListItem className={tabFilter === 'ultracompact' ? 'active' : ''} key={'ultracompact'}>
						<OKRButton
							icon={<UltraCompactIcon />}
							title={'Ultra Compact'}
							handleClick={() => setTabFilter('ultracompact')}
						></OKRButton>
					</ListItem>
					{/*	<ListItem>
						<OKRButton icon={<ExpandIcon />} title={'Expand All'}></OKRButton>
			       </ListItem>*/}
					<ListItem className='active-color'></ListItem>
				</List>
			) : (
				<List className='secondary-filters'>
					<ListItem className={tabFilter === 'peoplerelaxed' ? 'active' : ''} key={'peoplerelaxed'}>
						<OKRButton
							icon={<RelaxedIcon />}
							title={'Relaxed'}
							handleClick={(e) => setTabFilter('peoplerelaxed')}
						></OKRButton>
					</ListItem>
					<ListItem className={tabFilter === 'peoplecompact' ? 'active' : ''} key={'peoplecompact'}>
						<OKRButton
							icon={<CompactIcon />}
							title={'Compact'}
							handleClick={() => setTabFilter('peoplecompact')}
						></OKRButton>
					</ListItem>
					<ListItem className={tabFilter === 'peopleultracompact' ? 'active' : ''} key={'peopleultracompact'}>
						<OKRButton
							icon={<UltraCompactIcon />}
							title={'Ultra Compact'}
							handleClick={() => setTabFilter('peopleultracompact')}
						></OKRButton>
					</ListItem>
					{/*<ListItem>
						<OKRButton icon={<ExpandIcon />} title={'Expand All'}></OKRButton>
			       </ListItem>*/}
					<ListItem className='active-color'></ListItem>
				</List>
			)}
			<ButtonGroup className='tab-btn-group' disableElevation variant='contained' color='primary'>
				<OKRButton
					key='okrView'
					className={tabButtonFilter === 'okrView' ? 'active' : ''}
					text='OKR View'
					handleClick={() => {
						setTabButtonFilter('okrView');
						setTabFilter('relaxed');
						addAlignmentFilter([]);
					}}
				/>
				<OKRButton
					key='peopleView'
					className={tabButtonFilter !== 'okrView' ? 'active' : ''}
					text='People View'
					handleClick={() => {
						setTabButtonFilter('peopleView');
						setTabFilter('peoplerelaxed');
						addAlignmentFilter([]);
					}}
				/>
			</ButtonGroup>
			<Box className='goal-okr-filter alignment-map-filter'>
				<AlignmentMapFilter {...props} />
			</Box>
			<Box className='back-link'>
				<Link>
					<LeftArrow />
				</Link>
			</Box>
			<Box className='search-people-user-info'>
				<Avatar></Avatar>
				<Typography variant='h4'>Beatrix Philipp</Typography>
				<OKRTabPanelCard {...props} data={props.currentUser} userDetail={props.userDetail} />
			</Box>
		</Box>
	);
};
