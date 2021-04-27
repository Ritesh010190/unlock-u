import React from 'react';
import PropTypes from 'prop-types';
import { Box, ButtonGroup, List, ListItem } from '@material-ui/core';
import {
	AllOkrsIcon,
	CompactIcon,
	ExpandIcon,
	RelaxedIcon,
	TeamIcon,
	UltraCompactIcon,
} from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';

export const AlignmentMapSecondaryTabs: React.FC<any> = (props) => {
	const { tabValue, handleTabChange, setTabFilter, tabFilter } = props;

	return (
		<Box className='tabs-secondary' id='secondary-tab'>
			<List className='secondary-filters'>
				<ListItem className={tabFilter === 'relaxed' ? 'active' : ''} key={'relaxed'}>
					<OKRButton icon={<RelaxedIcon />} title={'Relaxed'} handleClick={(e) => setTabFilter('relaxed')}></OKRButton>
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
				<ListItem>
					<OKRButton icon={<ExpandIcon />} title={'Expand All'}></OKRButton>
				</ListItem>
				<ListItem className='active-color'></ListItem>
			</List>
			<ButtonGroup className='tab-btn-group' disableElevation variant='contained' color='primary'>
				<OKRButton
					key='okrView'
					className={tabFilter !== 'peopleView' ? 'active' : ''}
					text='OKR View'
					handleClick={() => setTabFilter('ultracompact')}
				/>
				<OKRButton
					key='peopleView'
					className={tabFilter === 'peopleView' ? 'active' : ''}
					text='People View'
					handleClick={() => setTabFilter('peopleView')}
				/>
			</ButtonGroup>
		</Box>
	);
};
