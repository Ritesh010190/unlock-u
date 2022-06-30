import React, { useState } from 'react';
import {
	Box,
	ClickAwayListener,
	ExpansionPanel,
	ExpansionPanelDetails,
	ExpansionPanelSummary,
	List,
	ListItem,
	ListItemText,
	Typography,
} from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { useTranslation } from 'react-i18next';
import { DownFilledArrow } from '../../config/svg/ArrowSvg';
import { CycleIcon } from '../../config/svg/CommonSvg';
import { RightArrowIcon } from '../../config/svg/GlobalSvg';

export const CycleDropdown: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState(false);
	const [open, setOpen] = React.useState(false);
	const handleChange = (panel: any) => (event: any, isExpanded: any) => {
		setExpanded(isExpanded ? panel : false);
	};
	const handleClick = () => {
		setOpen((prev) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<Box className='cycle-dropdown'>
			<OKRButton
				title={`${t('currentCycle')}`}
				text={`${t('cycle')} : Q2 2022`}
				className={`cycle-dropdown-btn ${open ? 'open' : ''}`}
				id='cycle-dropdown-btn'
				icon={<DownFilledArrow />}
				handleClick={handleClick}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='tenure-list' id='cycle-dropdown-wrapper'>
						<ExpansionPanel key={`cycle-panel-`} onChange={handleChange('panel1')} id={`cycle-panel-`}>
							<ExpansionPanelSummary
								expandIcon={<RightArrowIcon />}
								aria-controls='panel1a-content'
								id='cycle-panel-header'
							>
								<Typography>Year 2022</Typography>
							</ExpansionPanelSummary>
							<ExpansionPanelDetails>
								<List component='nav' aria-label={t('HeaderTenureNavigation')}>
									<ListItem button key={`cycle-list-item`} id={`cycle-list-item`}>
										<ListItemText
											// className={'active'}
											primary={`Q2 2022`}
										/>
										<Typography variant='subtitle2' className='current-cycle-tag'>
											{t('currentCycle')}
										</Typography>
									</ListItem>
								</List>
							</ExpansionPanelDetails>
						</ExpansionPanel>
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
