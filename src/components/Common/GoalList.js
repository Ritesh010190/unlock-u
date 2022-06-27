import React from 'react';
import { Typography, Button, ListItem, Tooltip, Box } from '@material-ui/core';
import { Styles } from '../../config/constant';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';
import { DragIndicator } from '../../config/svg/CommonSvg';

export default function GoalList(props) {
	const { okr, currentUser } = props;
	const { t } = useTranslation();
	return (
		<ListItem className='okr-col1 okr-drag-info'>
			{!currentUser ? <DragIndicator /> : ''}
			<div className='okr-objective'>
				<Typography variant='body2' component='span'>
					{props.type === 2 ? '' : ''}
				</Typography>
				<Box style={okr.expand ? {} : Styles.twoLine}>
					<Tooltip title={okr.objectiveDescription} arrow>
						<Typography variant='h4'>{okr.objectiveName}</Typography>
					</Tooltip>
				</Box>
			</div>
			<div className='okr-keys rightarrow'>
				<Button variant='contained' className={okr.expand ? 'btn-blue-chip expand' : 'btn-blue-chip'}>
					<RightArrowIcon />
					{`${okr.myGoalsDetails.length} ${t('keyResults')}`}
				</Button>
			</div>
		</ListItem>
	);
}
