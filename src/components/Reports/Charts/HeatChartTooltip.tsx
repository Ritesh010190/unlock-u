/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Tooltip, Icon, List, ListItem, Popper, ClickAwayListener } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { FavoriteIcon, FavoriteFillIcon, IndividualIcon, KrsIcon, ObjIcon } from '../svg/CommonSvgIcon';
import { KababIcon } from '../../Admin/svg/CommonSvgIcon';
import ProgressChart from './ProgressChart';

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
					{/* <ProgressChart t={t} /> */}
					<Box className='org-okr-count'>
						<List className='' disablePadding>
							<ListItem className='okr-count'>
								<ObjIcon />
								<Box className='okr-info'>
									<Typography variant='body2'>5000 {t('avgObjLabel')} </Typography>
									{/* <Typography variant='body2'>{this.props.t('objectives')}</Typography> */}
								</Box>
							</ListItem>
							<ListItem className='kr-count'>
								<KrsIcon />
								<Box className='okr-info'>
									<Typography variant='body2'>1800 {t('avgKrLabel')}</Typography>
									{/* <Typography variant='body2'>{this.props.t('keyResults')}</Typography> */}
								</Box>
							</ListItem>
							<ListItem className='member-count'>
								<IndividualIcon />
								<Box className='okr-info'>
									<Typography variant='body2'>1800</Typography>
								</Box>
							</ListItem>
						</List>
					</Box>
				</Box>
			</ClickAwayListener>
		</Popper>
	);
};

export default HeatChartTooltip;
