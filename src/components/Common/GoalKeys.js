import React from 'react';
import { Typography, ListItemText, ListItem, Tooltip, Box } from '@material-ui/core';
import { Styles, MaxLength } from '../../config/constant';

export default function GoalKeys(props) {
	const { item } = props;
	return (
		<ListItem className='okr-col1'>
			<ListItemText
				primary={
					<Typography>{item.keyDescription}</Typography>
				}
			/>
		</ListItem>
	);
}
