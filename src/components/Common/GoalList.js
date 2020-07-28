import React from 'react';
import { Typography, Button, ListItem, Tooltip, Box } from '@material-ui/core';
import { Styles, MaxLength } from '../../config/constant';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';

export default function GoalList(props) {
	const { okr, handleChange } = props;

	return (
		<ListItem className='okr-col1'>
			<div className='okr-objective'>
				<Typography variant='body2' component='span'>
					{props.type === 2 ? '' : ''}
				</Typography>
				<Box style={Styles.twoLine}>
					<Tooltip title={okr.objectiveName.length > MaxLength ? okr.objectiveName : ''} arrow>
						<Typography>{okr.objectiveName}</Typography>
					</Tooltip>
				</Box>
			</div>
			<div className='okr-keys'>
				<Button
					variant='contained'
					className={okr.expand ? 'btn3 btn-collapsed' : 'btn3'}
					onClick={(e) => handleChange(e, okr)}
				>
					{`${okr.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
				</Button>
			</div>
		</ListItem>
	);
}
