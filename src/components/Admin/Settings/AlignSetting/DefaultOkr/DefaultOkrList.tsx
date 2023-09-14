import React, { Fragment, useEffect, useState } from 'react';
import {
	Avatar,
	Box,
	Chip,
	ClickAwayListener,
	FormLabel,
	List,
	ListItem,
	Popper,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../../Common/OKRButton';

export const DefaultOkrList: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='okr-listing-head pad-container'>
			<Box className='okr-listing-head-left'>

			</Box>
			<Box className='okr-listing-head-right'>
			<OKRButton
						className='btn-circle-white download-btn'
						icon={<DownloadIcon />}
						title={t('downloadOKRs')}
					>
			</Box>
		</Box>
	);
};
