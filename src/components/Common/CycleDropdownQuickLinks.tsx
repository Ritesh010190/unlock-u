import React, { useState } from 'react';
import {
	Box,
	ClickAwayListener,
	ExpansionPanel,
	ExpansionPanelDetails,
	ExpansionPanelSummary,
	Link,
	List,
	ListItem,
	ListItemText,
	Typography,
} from '@material-ui/core';
import { OKRButton } from './OKRButton';
import { useTranslation } from 'react-i18next';
import { DownFilledArrow } from '../../config/svg/ArrowSvg';
import { BackArrow, RightArrowIcon } from '../../config/svg/GlobalSvg';
import { CycleIcon } from '../../config/svg/CommonSvg';

export const CycleDropdownQuickLinks: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const [expanded, setExpanded] = useState<Boolean>(false);
	const [open, setOpen] = React.useState<Boolean>(false);
	const [pastCycles, setPastCycles] = useState(false);
	const [futureCycles, setFutureCycles] = useState(false);

	const handleChange = (panel: any) => (event: any, isExpanded: any) => {
		setExpanded(isExpanded ? panel : false);
	};
	const handleClick = () => {
		setOpen((prev: Boolean) => !prev);
	};
	const handleClickAway = () => {
		setOpen(false);
	};
	const handlePastCycles = () => {
		setPastCycles(!pastCycles);
	};
	const handleFutureCycles = () => {
		setFutureCycles(!futureCycles);
	};
	return (
		<Box className='cycle-dropdown'>
			<OKRButton
				text={`${t('lastTwoCycles')} `}
				className={`cycle-dropdown-btn  ${open ? 'open' : ''}`}
				id='cycle-dropdown-btn'
				icon={<DownFilledArrow />}
				handleClick={handleClick}
			/>
			{open && (
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box className='tenure-list' id='cycle-dropdown-wrapper'>
						{!pastCycles && !futureCycles && (
							<Box className='cycle-quick-links'>
								<List>
									<ListItem id='last-two-cycle' className='active'>
										<ListItemText primary={t('lastTwoCycles')} />
									</ListItem>
									<ListItem id='current-cycle-link'>
										<ListItemText primary={t('currentCycle')} />
									</ListItem>
									<ListItem id='past-cycle-link' onClick={handlePastCycles}>
										<ListItemText primary={t('pastCycle')} />
									</ListItem>
									<ListItem id='future-cycle-link' onClick={handleFutureCycles}>
										<ListItemText primary={t('futureCycles')} />
									</ListItem>
								</List>
							</Box>
						)}
						{(pastCycles || futureCycles) && (
							<Box className='cycle-sub-panel'>
								<Box className='back-to-main'>
									<Typography variant='body2'>
										<Link id='back-btn' onClick={pastCycles ? handlePastCycles : handleFutureCycles}>
											<BackArrow /> {t('back')}
										</Link>
										{pastCycles ? t('yourPastOKRsCycles') : t('yourFutureOKRsCycles')}
									</Typography>
								</Box>
								<ExpansionPanel key={`cycle-panel-`} onChange={handleChange('panel1')} id={`cycle-panel-`}>
									<ExpansionPanelSummary
										expandIcon={<RightArrowIcon />}
										aria-controls='panel1a-content'
										id='cycle-panel-header'
									>
										<Typography>
											Year 2022 <CycleIcon />
										</Typography>
									</ExpansionPanelSummary>
									<ExpansionPanelDetails>
										<List component='nav' aria-label={t('HeaderTenureNavigation')}>
											<ListItem button key={`cycle-list-item`} id={`cycle-list-item`}>
												<ListItemText
													// className={'active'}
													primary={`Q2, 2022`}
													secondary={<CycleIcon />}
												/>
											</ListItem>
											<ListItem button key={`cycle-list-item`} id={`cycle-list-item`}>
												<ListItemText
													// className={'active'}
													primary={`Q2, 2022`}
												/>
											</ListItem>
											<ListItem button key={`cycle-list-item`} id={`cycle-list-item`}>
												<ListItemText
													// className={'active'}
													primary={`Q2, 2022`}
												/>
											</ListItem>
										</List>
									</ExpansionPanelDetails>
								</ExpansionPanel>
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
													primary={`Q2, 2022`}
												/>
											</ListItem>
											<ListItem button key={`cycle-list-item`} id={`cycle-list-item`}>
												<ListItemText
													// className={'active'}
													primary={`Q2, 2022`}
												/>
											</ListItem>
											<ListItem button key={`cycle-list-item`} id={`cycle-list-item`}>
												<ListItemText
													// className={'active'}
													primary={`Q2, 2022`}
												/>
											</ListItem>
										</List>
									</ExpansionPanelDetails>
								</ExpansionPanel>
							</Box>
						)}
					</Box>
				</ClickAwayListener>
			)}
		</Box>
	);
};
