import { Box, Typography } from '@material-ui/core';
import React, { useEffect, useState } from 'react';
import Header from '../../containers/Header';
import { EngagementTabs } from './EngagementTabs';
import { useTranslation } from 'react-i18next';

export const EngagementHeader: React.FC<any> = (props) => {
	const { tabSelected } = props;
	const { t } = useTranslation();
	// const [anchorEl, setAnchorEl] = useState(null);

	// useEffect(() => {
	// 	if (tabSelected) {
	// 		setAnchorEl(null);
	// 	}
	// }, [tabSelected]);
	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-engagement-subheader');
		if (window.pageYOffset >= 88) {
			objElement?.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement?.classList.remove('sticky-header');
		}
	};
	return (
		<Box className='page-subheader' id='page-engagement-subheader'>
			<Box className='page-subheader-inner'>
				<Box className='page-subheader-left'>
					<Box className='page-subheader-title'>
						<Typography variant='h2'>{t('engageLabel')}</Typography>
					</Box>
					<EngagementTabs tabSelected={props.tabSelected} handleTabChange={props.handleTabChange} {...props} />
				</Box>
				<Box className='page-subheader-right'>
					<Header {...props} fromTab={true} />
				</Box>
			</Box>
		</Box>
	);
};
