import React, { Fragment, useEffect, useState } from 'react';
import { Box, List, ListItem } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { SupportIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { OpinionIcon } from '../../config/svg/DrawerSvg';

export const LeftBottomMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box>
			<List className='left-menu-links' disablePadding>
				<ListItem>
					<OKRButton icon={<SupportIcon />} title={t('helpSupportLabel')} tooltipPlacement={'right'} />
				</ListItem>
				<ListItem>
					<OKRButton icon={<OpinionIcon />} title={t('productFeedback')} tooltipPlacement={'right'} />
				</ListItem>
			</List>
		</Box>
	);
};
