import React, { Fragment, useState } from 'react';
import {
	List,
	ListItem,
	ListItemText,
	Button,
	Collapse,
	Link,
	Box,
	Typography,
	FormControl,
	TextField,
	Tooltip,
} from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { AddIconSvg, EditIcon, DeleteIcon } from '../../config/svg/CommonSvg';
import Contributors from './Contributors';
import { getMonthDate, createUUID } from '../../config/utils';
import AssignContributor from './AssignContributor';
import DatePicker from '../Common/DatePicker';
import { useTranslation } from 'react-i18next';

export default function KeyList(props) {
	const { t } = useTranslation();
	const {
		goal,
		setShowKeyResult,
		addKey,
		type,
		keyDetail,
		handleKeyDateChange,
		onSelectedUser,
		removeUser,
		removeKrUser,
		errorObj,
		handleKeyChange,
		updateKeyResult,
		callUpdateKey,
		setIsUpdate,
	} = props;
	const [checked, setChecked] = useState(false);

	const handleChange = (e) => {
		if (e) e.stopPropagation();
		setChecked((prev) => !prev);
	};

	const addKeysForm = (key) => {
		setChecked(true);
		setIsUpdate(false);
		props.addKeysForm(key, 2);
	};

	/** get update key detail */
	const getKeyUpdateDetail = (item, key) => {
		if (type === 'okr') {
			callUpdateKey(item, key);
		} else {
			updateKeyResult(item, key);
		}
	};
	/** contributor detail and due date */
	const getContributorAndDueDate = (item) => (
		<Box display='flex' alignItems='center'>
			<div className='contributors'>
				<Contributors type='edit' okr={goal} contributors={item.selectedUser} />
			</div>
			<Typography variant='body2'>{getMonthDate(item.dueDate)}</Typography>
			{(addKey.type === 'addObjective' || addKey.type === 'addKey' || addKey.type === 'editOkr') && (
				<div className='keys-action'>
					<Tooltip
						title={
							(addKey.type === 'editOkr' || addKey.type === 'addKey') && goal.myGoalsDetails.length === 1
								? 'You can not delete last Key Result for this objective'
								: ''
						}
						arrow
					>
						<span>
							<Button
								disabled={
									item.highlight || props.deleteKr || (addKey.type === 'editOkr' && goal.myGoalsDetails.length === 1)
								}
								className='delete-btn'
								onClick={() => getKeyUpdateDetail(item, 2)}
							>
								<DeleteIcon />
							</Button>
						</span>
					</Tooltip>
					<Button disabled={item.highlight} className='edit-btn' onClick={() => getKeyUpdateDetail(item, 1)}>
						<EditIcon />
					</Button>
				</div>
			)}
		</Box>
	);

	/** contributor detail */
	const KeyContributor = () => {
		return (
			<Fragment>
				{!goal.isPrivate && (
					<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
						{type === 'okr' ? (
							<AssignContributor {...props} goal={keyDetail} onSelectedUser={onSelectedUser} removeUser={removeUser} />
						) : (
							<AssignContributor
								{...props}
								goal={keyDetail}
								onSelectedUser={onSelectedUser}
								removeUser={removeKrUser}
							/>
						)}
					</FormControl>
				)}
				<div className='due-date calender-date'>
					<DatePicker
						value={keyDetail.dueDate}
						handleDateChange={handleKeyDateChange}
						format='MMMM d'
						name={'endDate'}
						maxDate={goal.endDate}
						error={!errorObj.validDueDate}
						helperText={!errorObj.validDueDate ? 'Please enter due date' : ''}
					/>
				</div>
			</Fragment>
		);
	};

	return (
		<div className='okr-keys'>
			<Fragment>
				<div className='okr-keys-cycle'>
					<Button
						disabled={addKey.type === 'editKey' || addKey.type === 'assignKr'}
						variant='contained'
						className={checked ? 'btn3 btn-collapsed' : 'btn3'}
						onClick={handleChange}
					>
						<RightArrowIcon />
						{`${goal.myGoalsDetails && goal.myGoalsDetails.length} ${t('keyResults')}`}
					</Button>
					{type === 'kr' && addKey.type !== 'assignOkr' && (
						<Typography variant='body2'>
							{getMonthDate(goal.endDate)} {goal.dueCycle ? `Cycle: ${goal.dueCycle}` : ''}
						</Typography>
					)}
				</div>
				{type === 'okr' ? (
					<List>
						<Collapse in={checked}>
							{goal.myGoalsDetails &&
								goal.myGoalsDetails.map(
									(item) =>
										!item.isEdit && (
											<ListItem className={item.highlight ? 'newly-highlighted' : ''} key={`kr_list${item.goalKeyId}`}>
												<ListItemText primary={item.keyDescription} secondary={getContributorAndDueDate(item)} />
											</ListItem>
										)
								)}
						</Collapse>
						<ListItem>
							<div className='add-kr-btn'>
								<Button className='add-btn2' onClick={() => setShowKeyResult(true)}>
									<AddIconSvg />
								</Button>
								<Link onClick={() => setShowKeyResult(true)}>{t('addKeyResult')}</Link>
							</div>
						</ListItem>
					</List>
				) : (
					<List>
						<Collapse className='okr-key-content' in={checked}>
							{addKey.type !== 'editKey' &&
								addKey.type !== 'assignKr' &&
								goal.myGoalsDetails &&
								goal.myGoalsDetails.map(
									(item) =>
										!item.isEdit && (
											<ListItem
												className={item.highlight ? 'newly-highlighted' : ''}
												key={`${item.keyId}_${createUUID()}`}
											>
												<Typography>{item.keyDescription}</Typography>
												<Box display='flex' alignItems='center' mb={2}>
													{getContributorAndDueDate(item)}
												</Box>
											</ListItem>
										)
								)}
						</Collapse>
						{addKey.type === 'assignKr' && (
							<Fragment>
								<ListItem key={keyDetail.goalKeyId}>
									<Typography>{keyDetail.keyDescription}</Typography>
									<Box display='flex' alignItems='center' mb={2}>
										{getContributorAndDueDate(keyDetail)}
									</Box>
									<KeyContributor />
								</ListItem>
							</Fragment>
						)}

						{addKey.type !== 'assignOkr' && addKey.type !== 'assignKr' && (
							<ListItem>
								{addKey.type !== 'assignKr' && (
									<TextField
										className='key-result-name'
										id='kr-name'
										placeholder='Type Key Result Name...'
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										value={keyDetail.keyDescription}
										onChange={(e) => handleKeyChange(e)}
										error={keyDetail.keyDescription === '' && !errorObj.validKey}
										helperText={keyDetail.keyDescription === '' && !errorObj.validKey ? 'Please enter key result' : ''}
									/>
								)}
								<KeyContributor />
							</ListItem>
						)}

						{(addKey.type === 'addObjective' || addKey.type === 'editOkr' || addKey.type === 'addKey') && (
							<ListItem>
								<div className='add-kr-btn'>
									<Button
										className='add-btn2'
										disabled={goal.myGoalsDetails.findIndex((item) => item.highlight === true) > -1}
										onClick={() => addKeysForm(false)}
									>
										<AddIconSvg />
									</Button>
									<Link
										disabled={goal.myGoalsDetails.findIndex((item) => item.highlight === true) > -1}
										onClick={() => addKeysForm(false)}
									>
										{t('addKeyResult')}
									</Link>
								</div>
							</ListItem>
						)}
					</List>
				)}
			</Fragment>
		</div>
	);
}
