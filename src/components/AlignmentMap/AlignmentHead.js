import React from 'react';
import { ListItemText, ListItem, List, Typography, Link } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { removeLocalStorageItem } from '../../services/StorageService';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { HOME, USER_VIEW } from '../../config/app-url';
import { Fragment } from 'react';

export default function AlignmentHead(props) {
	const { alignResult, currentUser } = props;
	console.log(props);
	const goBack = () => {
		removeLocalStorageItem('currentUser');
		if (props.prevRoute && props.prevRoute !== USER_VIEW) {
			props.history.push(props.prevRoute);
			props.updateRoute(props.prevRoute);
		} else {
			props.history.push(HOME);
			props.updateRoute(HOME);
		}
	};
	const { t } = useTranslation();
	return (
		<div className='global-head-info'>
			<Fragment>
				{currentUser && (
					<div className='back-to-main'>
						<Typography variant='body2'>
							<Link onClick={goBack}>
								<BackArrow /> Back
							</Link>{' '}
						</Typography>
					</div>
				)}
			</Fragment>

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
