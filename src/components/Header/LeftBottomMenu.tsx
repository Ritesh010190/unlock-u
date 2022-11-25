import React, { Fragment, useEffect, useState } from 'react';
import { Badge, Box, List, ListItem, Typography } from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import { FaqIcon, SupportIcon } from '../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { OpinionIcon, WhatsNewIcon } from '../../config/svg/DrawerSvg';
import { LeftMenuItem } from './LeftMenuItem';

export const LeftBottomMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box>
			<List className='left-menu-links' disablePadding>
				<ListItem>
					<LeftMenuItem
						btnIcon={
							<Badge variant='dot' className='dot-bubble' overlap='circular'>
								<SupportIcon />
							</Badge>
						}
						btnTooltip={t('helpSupportLabel')}
						children={
							<List className='left-sub-menu' disablePadding>
								<ListItem>
									<FaqIcon />
									<Typography variant='h5'>{t('helpSupportLabel')}</Typography>
								</ListItem>
								<ListItem>
									<WhatsNewIcon />
									<Typography variant='h5'>
										<Badge variant='dot' className='dot-bubble' overlap='circular'>
											{t('whatsNew')}
										</Badge>
									</Typography>
								</ListItem>
							</List>
						}
					/>
				</ListItem>
				<ListItem>
					<OKRButton icon={<OpinionIcon />} title={t('productFeedback')} tooltipPlacement={'right'} />
				</ListItem>
			</List>
		</Box>
	);
};
