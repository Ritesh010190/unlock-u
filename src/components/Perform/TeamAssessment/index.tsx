import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Table from '@material-ui/core/Table';
import TableBody from '@material-ui/core/TableBody';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TablePagination from '@material-ui/core/TablePagination';
import TableRow from '@material-ui/core/TableRow';
import TableSortLabel from '@material-ui/core/TableSortLabel';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Paper from '@material-ui/core/Paper';
import Checkbox from '@material-ui/core/Checkbox';
import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Switch from '@material-ui/core/Switch';
import DeleteIcon from '@material-ui/icons/Delete';
import FilterListIcon from '@material-ui/icons/FilterList';
import { getTeamAssessmentList } from '../../../action/perform';

export const TeamsAssessment = (props: any) => {
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentList } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();

	const getTeamAssessList = () => {
		let data = `reportingManagerId=21&performanceCycleId=822`;
		dispatch(getTeamAssessmentList(data));
	};

	useEffect(() => {
		getTeamAssessList();
	}, []);

	const headCells = [
		{ id: 'select', label: '' },
		{ id: 'name', label: 'Name' },
		{ id: 'calories', label: 'Self Assessment' },
		{ id: 'fat', label: 'Manager Assessment' },
		{ id: 'carbs', label: 'Committed okrs' },
		{ id: 'protein', label: 'Final Assessment' },
	];
	return (
		<>
			<h2>Team Assessment</h2>
			<TableContainer>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell padding='checkbox'>
								<Checkbox
									// indeterminate={numSelected > 0 && numSelected < rowCount}
									// checked={rowCount > 0 && numSelected === rowCount}
									// onChange={onSelectAllClick}
									inputProps={{ 'aria-label': 'select all desserts' }}
								/>
							</TableCell>
							{headCells.map((headCell) => (
								<TableCell
									key={headCell.id}
									align={'left'}
									padding={'normal'}
									// sortDirection={orderBy === headCell.id ? order : false}
								>
									<TableSortLabel
									// active={orderBy === headCell.id}
									// direction={orderBy === headCell.id ? order : 'asc'}
									// onClick={createSortHandler(headCell.id)}
									>
										{headCell.label}
										{/* {orderBy === headCell.id ? (
											<span className={classes.visuallyHidden}>
												{order === 'desc' ? 'sorted descending' : 'sorted ascending'}
											</span>
										) : null} */}
									</TableSortLabel>
								</TableCell>
							))}
						</TableRow>
					</TableHead>
					<TableBody>
						{teamAssessmentList.length > 0 &&
							teamAssessmentList.map((user: any, index: number) => (
								<TableRow>
									<TableCell padding='checkbox'>
										<Checkbox
											// indeterminate={numSelected > 0 && numSelected < rowCount}
											// checked={rowCount > 0 && numSelected === rowCount}
											// onChange={onSelectAllClick}
											inputProps={{ 'aria-label': 'select all desserts' }}
										/>
									</TableCell>
								</TableRow>
							))}
					</TableBody>
				</Table>
			</TableContainer>
		</>
	);
};
