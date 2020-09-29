import React, { Fragment, useState } from 'react';
import { List, ListItem, ListItemText, Button, Collapse, Link, Box, Typography } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svgnew/ArrowSvg';
import { AddIconSvg } from '../../config/svgnew/CommonSvg';
import Contributors from './Contributors';
import { getMonthDate } from '../../config/utils';

export default function KeyList(props) {
	const { goal, setShowKeyResult } = props;
	const [checked, setChecked] = useState(false);
	const handleChange = (e) => {
		if (e) e.stopPropagation();
		setChecked((prev) => !prev);
	};

	const getContributorAndDueDate = (item) => (
		<Box display='flex' alignItems='center'>
			<Contributors type='edit' contributors={item.selectedUser} />
			<Typography variant='body2'>{getMonthDate(item.dueDate)}</Typography>
		</Box>
	);

	return (
		<div className='okr-keys'>
			<Fragment>
				<Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
					{`${goal.myGoalsDetails && goal.myGoalsDetails.length} Keys Result(s)`} <RightArrowIcon />
				</Button>

				<List>
					<Collapse in={checked}>
						{goal.myGoalsDetails &&
							goal.myGoalsDetails.map((item) => (
								<ListItem key={`kr_list${item.goalKeyId}`}>
									<ListItemText primary={item.keyDescription} secondary={getContributorAndDueDate(item)} />
								</ListItem>
							))}
						<ListItem>
							<div className='add-kr-btn'>
								<Button className='add-btn2' onClick={() => setShowKeyResult(true)}>
									<AddIconSvg />
								</Button>
								<Link onClick={() => setShowKeyResult(true)}>Add Key Result</Link>
							</div>
						</ListItem>
					</Collapse>
				</List>
			</Fragment>
		</div>
	);
}
