import React, { Fragment } from 'react';
import { ListItemText, ListItem, List, Link, Typography, Button } from '@material-ui/core';
import { DownArrowIcon, RightArrowIcon } from '../../config/svg/ArrowSvg';
import OkrFilter from './OkrFilter';
import { useTranslation } from 'react-i18next';

export default function MainHeaderView(props) {
	const { listOkrResult, isDashboard, clearFilter, isClicked } = props;
	const { t } = useTranslation();
	return (
		<div className='global-head-info'>
			<Fragment>
				{!isDashboard && (
					<div className='global-head-title'>
						<Typography variant='h2'>{t('myGoals')}</Typography>
						<List className=''>
							<ListItem>
								<ListItemText>
									<Typography>
										{t('objectives')} <span>{listOkrResult.okrCount}</span>
									</Typography>
								</ListItemText>
							</ListItem>
							<ListItem>
								<ListItemText>
									<Typography>
										{t('KeyResults')} <span>{listOkrResult.keyCount}</span>
									</Typography>
								</ListItemText>
							</ListItem>
						</List>
					</div>
				)}
				<div className='global-head-link'>
					<Link className='expand-btn' onClick={props.expandAllObjective}>
						{props.expandAll ? (
							<Typography variant='h5'>
								<RightArrowIcon /> {t('expendAllLabel')}
							</Typography>
						) : (
							<Typography variant='h5'>
								<DownArrowIcon /> {t('collapseAllLabel')}
							</Typography>
						)}
					</Link>
					<OkrFilter
						{...props}
						clearAllFilter={props.clearAllFilter}
						uncheckFilterCondition={props.uncheckFilterCondition}
						filterCondition={props.filterCondition}
						filterList={props.filterList}
					/>
					{isClicked > 0 && (
						<Button className='clear-filter-btn ' color='primary' onClick={clearFilter}>
							{t('clearFilterLabel')}
						</Button>
					)}
				</div>
			</Fragment>
		</div>
	);
}
