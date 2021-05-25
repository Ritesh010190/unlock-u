import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, List, ListItem } from '@material-ui/core';
import { CompactIcon, RelaxedIcon, UltraCompactIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';

export const AlignmentMapDirectReportsSecondaryTabs: React.FC<any> = (props) => {
	const { setTabFilter, tabFilter, teamResult } = props;

	return (
		<Box className='tabs-secondary secondary-tab-direct-report' id='secondary-tab'>
			<List className='secondary-filters'>
				<ListItem className={tabFilter === 'relaxed' ? 'active' : ''} key={'relaxed'}>
					<OKRButton
						icon={<RelaxedIcon />}
						title={'Relaxed'}
						handleClick={(e) => {
							setTabFilter('relaxed');
						}}
					></OKRButton>
				</ListItem>
				<ListItem className={tabFilter === 'compact' ? 'active' : ''} key={'compact'}>
					<OKRButton
						icon={<CompactIcon />}
						title={'Compact'}
						handleClick={() => {
							setTabFilter('compact');
						}}
					></OKRButton>
				</ListItem>
				<ListItem className={tabFilter === 'ultracompact' ? 'active' : ''} key={'ultracompact'}>
					<OKRButton
						icon={<UltraCompactIcon />}
						title={'Ultra Compact'}
						handleClick={() => {
							setTabFilter('ultracompact');
						}}
					></OKRButton>
				</ListItem>
				{/*	<ListItem>
						<OKRButton icon={<ExpandIcon />} title={'Expand All'}></OKRButton>
			       </ListItem>*/}
				<ListItem className='active-color'></ListItem>
			</List>
		</Box>
	);
};
