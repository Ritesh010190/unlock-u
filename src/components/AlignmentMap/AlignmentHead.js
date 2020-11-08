import React from 'react';
import { ListItemText, ListItem, List, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export default function AlignmentHead({ alignResult }) {
	const { t } = useTranslation();
	return (
		<div className='global-head-info'>
			{alignResult && alignResult.myGoalOkrResponses && alignResult.myGoalOkrResponses.length > 0 && (
				<div className='global-head-title'>
					<Typography variant='h2'>{t('goalsMap')}</Typography>
					<List className=''>
						<ListItem>
							<ListItemText>
								<Typography>
									{t('objectives')} <span>{alignResult && alignResult.okrCount}</span>
								</Typography>
							</ListItemText>
						</ListItem>
						<ListItem>
							<ListItemText>
								<Typography>
									{t('KeyResults')} <span>{alignResult && alignResult.keyCount}</span>
								</Typography>
							</ListItemText>
						</ListItem>
					</List>
				</div>
			)}
		</div>
	);
}
