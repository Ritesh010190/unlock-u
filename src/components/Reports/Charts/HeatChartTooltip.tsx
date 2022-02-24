/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Tooltip, Icon, List, ListItem, Popper, ClickAwayListener } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { FavoriteIcon, FavoriteFillIcon, IndividualIcon, KrsIcon, ObjIcon } from '../svg/CommonSvgIcon';
import { KababIcon } from '../../Admin/svg/CommonSvgIcon';

const HeatChartTooltip: React.FC<any> = (props: any) => {
	const { open, anchorEl, setOpen, setAnchorEl } = props;
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const { t } = useTranslation();
	return (
		<Popper
			className={'heat-chart-popover'}
			open={open}
			anchorEl={anchorEl}
			transition
			placement={'bottom-start'}
			container={anchorEl}
		>
			<ClickAwayListener onClickAway={handleClose}>
				<Box className='heat-chart-tooltip color-1'>
					<Box className='tooltip-head'>
						<Typography>Gnosis Connect</Typography>
						<Box className='tooltip-head-right'>
							<OKRButton icon={<FavoriteIcon />} className='favorite-icon'></OKRButton>
							<OKRButton icon={<KababIcon />} className='kabab-icon'></OKRButton>
						</Box>
					</Box>
					<Box className='org-okr-count'>
						<List className='' disablePadding>
							<ListItem className='okr-count'>
								<Typography variant='body2'>
									<ObjIcon /> 5 {t('objectives')}
								</Typography>
							</ListItem>
							<ListItem className='kr-count'>
								<Typography variant='body2'>
									<KrsIcon /> 18 {t('keyResults')}
								</Typography>
							</ListItem>
							<ListItem className='member-count'>
								<Typography variant='body2'>
									<IndividualIcon /> 6
								</Typography>
							</ListItem>
						</List>
					</Box>
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};

export default HeatChartTooltip;
