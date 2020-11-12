import React, { Fragment, useState, useEffect } from 'react';
import { Typography, List, ListItem, ListItemText, Button, Tooltip } from '@material-ui/core';
import { LockIcon } from '../../config/svg/CommonSvg';
import { FitToScreenIcon } from '../../config/svg/ActionSvg';
import { useTranslation } from 'react-i18next';

export default function MainHead(props) {
	const { peopleViewResult, zoomFit } = props;
	const { objectiveCount, isLock } = peopleViewResult || { objectiveCount: 0, isLock: true };
	const { t } = useTranslation();
	const [scrolled, setScrolled] = useState(false);

	const handleScroll = () => {
		const offset = window.scrollY;
		if (offset > 0) {
			setScrolled(true);
		} else {
			setScrolled(false);
		}
	};
	useEffect(() => {
		window.addEventListener('scroll', handleScroll);
	});

	let x = ['navbar'];
	if (scrolled) {
		x.push('scrolled');
	}
	return (
		<div className={x.join(' ')}>
			<div className='global-header'>
				{peopleViewResult && (
					<Fragment>
						<div className='global-head-info'>
							<div className='global-head-title'>
								<Typography variant='h2'>{t('people')}</Typography>
								<List>
									<ListItem>
										<ListItemText>
											<Typography>
												{t('objectives')} <span>{objectiveCount || 0} </span>
											</Typography>
										</ListItemText>
									</ListItem>
								</List>
							</div>
							{/** <ButtonGroup aria-label='split button'>
							{isModulePermission(3, 'People', 'My Connection view') && (
								<Button className='connections-btn' disabled>
									My Connections
								</Button>
							)}
						</ButtonGroup> **/}
						</div>
						<div className='global-head-action'>
							{/* <Button className='download-btn'>
							<DownloadIcon />
						</Button> */}
							<div className='fit-screen-action'>
								<Tooltip title={t('zoomToFit')} arrow>
									<Button
										className='fit-to-screen-icon'
										onClick={() =>
											setTimeout(() => {
												zoomFit(0.65, 500, 80);
											}, 501)
										}
									>
										<FitToScreenIcon />
									</Button>
								</Tooltip>
							</div>
							{isLock && (
								<Button className='lock-btn lockPurple' disabled>
									<LockIcon />
								</Button>
							)}
						</div>
					</Fragment>
				)}
			</div>
		</div>
	);
}
