import React, { Fragment, useState } from 'react';
import { List, ListItem, Button, Collapse, Link, Box, Typography } from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { AddIconSvg, EditIcon, DeleteIcon } from '../../config/svg/CommonSvg';
import Contributors from './Contributors';
import { getMonthDate, createUUID } from '../../config/utils';

export default function KeyList(props) {
	const { goal, setShowKeyResult, addKey, updateKeyResult } = props;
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
								<ListItem
									key={`${item.goalKeyId}_${createUUID()}`}
									className={item.highlight ? 'newly-highlighted' : ''}
								>
									<Typography>{item.keyDescription}</Typography>
									<Box display='flex' alignItems='center' mb={2}>
										{getContributorAndDueDate(item)}
										{/* {(addKey.type === 'addObjective' || addKey.type === 'addKey' || addKey.type === 'editOkr') && (
											<Fragment>
												<Button className='delete-btn' onClick={() => updateKeyResult(item, 1)}>
													<EditIcon />
												</Button>
												<Button className='edit-btn' onClick={() => updateKeyResult(item, 2)}>
													<DeleteIcon />
												</Button>
											</Fragment>
										)} */}
									</Box>
								</ListItem>
							))}
					</Collapse>
					<ListItem>
						<div className='add-kr-btn'>
							<Button className='add-btn2' onClick={() => setShowKeyResult(true)}>
								<AddIconSvg />
							</Button>
							<Link onClick={() => setShowKeyResult(true)}>Add Key Result</Link>
						</div>
					</ListItem>
				</List>
			</Fragment>
		</div>
	);
}
