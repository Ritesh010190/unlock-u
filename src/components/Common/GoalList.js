import React from 'react';
import { Typography, Button, ListItem, Tooltip, Box } from '@material-ui/core';
import { Styles, MaxLength } from '../../config/constant';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { DragIndicator } from '../../config/svg/CommonSvg';

export default function GoalList(props) {
	const { okr, handleChange } = props;

	return (
		<ListItem className='okr-col1 okr-drag-info'>
			<div className='okr-objective'>
				{/* <DragIndicator /> */}
				<Typography variant='body2' component='span'>
					{props.type === 2 ? '' : ''}
				</Typography>
				<Box style={okr.expand ? {} : Styles.twoLine}>
					<Tooltip title={okr.objectiveDescription} arrow>
						<Typography>{okr.objectiveName}</Typography>
					</Tooltip>
				</Box>
			</div>
			<div className='okr-keys rightarrow'>
				<Button variant='contained' className={okr.expand ? 'btn3 btn-collapsed' : 'btn3'}>
					{`${okr.myGoalsDetails.length} Keys Result(s)`} <RightArrowIcon />
				</Button>
			</div>
		</ListItem>
	);
}
