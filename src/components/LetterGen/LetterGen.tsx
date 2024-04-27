import React, { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import { Box, Input, Button, FormControl, Select, MenuItem, Typography, TextField, InputAdornment, Popper, TablePagination, ListItem, FormControlLabel, Checkbox, List, Paper } from '@material-ui/core';

import LetterTable from './LetterTable';
import Header from '../../containers/Header';
import { SearchIcon } from '../../config/svg/CommonSvg';
import LetterDrawer from './LetterDrawer';
import { OKRButton } from '../Common/OKRButton';
import { NewFilterIcon } from '../../config/svg/CommonSvgIcon';
import { DownArrowIcon, UpArrowIcon } from '../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon } from '../../config/svg/formElementIcons';
import { useTranslation } from 'react-i18next';
import LetterColumn from './LetterColumn';
import LinearLoader from '../Common/Loader';

const LetterGen: React.FC = (props: any) => {

	interface Template {
		id: string;
		name: string;
	}

	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [selectTemplate, setSelectTemplate] = useState<string>('Select Template');
	const { t } = useTranslation();
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [page, setPage] = React.useState(2);
	const [rowsPerPage, setRowsPerPage] = React.useState(10);
	const [loader, setLoader] = useState<boolean>(false);
	const [shouldUpdateData, setShouldUpdateData] = useState(false);
	const [searchTerm, setSearchTerm] = useState('');
	const [filterType, setFilterType] = useState('');
	const [sortKey, setSortKey] = useState('name');
	const [sortDirection, setSortDirection] = useState('asc');
	const [templates, setTemplates] = useState<Template[]>([]);
	const [filterTrigger, setFilterTrigger] = useState(0);

	const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
		setSearchTerm(event.target.value);
	};

	const handleFilterChange = (event: ChangeEvent<{ value: unknown }>) => {
		setFilterType(event.target.value as string);
	};

	const handleSortChange = (key: string) => {
		setSortKey(key);
		setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
	};

	const applyFilters = () => {
		setFilterTrigger(prev => prev + 1); // Increment to trigger an update
	};
	const refreshData = () => {
		setShouldUpdateData(true);
	};

	const handleToggleFilter = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpenFilter((prev) => !prev);
	};

	const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		setSelectedFile(file || null);
	};

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (selectedFile) {
			console.log('Selected File:', selectedFile);
		} else {
			console.log('No file selected');
		}

		setSelectedFile(null);
	};

	const handleSelectChange = (e: ChangeEvent<{ value: unknown }>) => {
		const selectedValue = e.target.value as string;
		setSelectTemplate(selectedValue);
	};

	const handleDownload = () => {
		// Implement download logic here
	};

	const open = Boolean(anchorEl);
	const id = open ? 'simple-popper' : undefined;

	useEffect(() => {
		window.addEventListener('scroll', scrollPageHeader);
		return () => {
			window.removeEventListener('scroll', scrollPageHeader);
		};
	});
	const scrollPageHeader = (e: any) => {
		const objElement = document.getElementById('page-engagement-subheader');
		if (window.pageYOffset >= 88) {
			objElement && objElement.classList.add('sticky-header');
		}
		if (window.pageYOffset < 70) {
			objElement && objElement.classList.remove('sticky-header');
		}
	};

	const handleChangePage = (
		event: React.MouseEvent<HTMLButtonElement> | null,
		newPage: number,
	) => {
		setPage(newPage);
	};

	const handleChangeRowsPerPage = (
		event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		setRowsPerPage(parseInt(event.target.value, 10));
		setPage(0);
	};

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='page-subheader page-subheader-notification' id='page-engagement-subheader'>
				<Box className='page-subheader-inner' style={{ 'height': '68px' }}>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>Letter Generation</Typography>
						</Box>
					</Box>
					<Box className='page-subheader-right'>
						<Box className='page-subheader-right-inner'>
							<Header {...props} fromTab={true} isLetter={true} />
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='letter-container'>
				<Box className='letter-head-top okr-listing-head'>
					<Box className='letter-head-left okr-listing-head-left'></Box>
					<Box className='letter-head-right okr-listing-head-right'>
						<TablePagination
							component='div'
							className='user-list-pagination'
							count={100}
							page={page}
							onPageChange={handleChangePage}
							rowsPerPage={rowsPerPage}
							onRowsPerPageChange={handleChangeRowsPerPage}
						/>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder='Search'
								value={searchTerm}
								onChange={handleSearchChange}
								fullWidth
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
							/>
						</Box>

						<Box>
							<OKRButton
								className={`list-filter-btn ${openFilter ? 'active' : ''}`}
								icon={<NewFilterIcon />}
								text={
									<span className='filter-txt'>
										{t('filterLabel')}
										{openFilter ? <UpArrowIcon /> : <DownArrowIcon />}
									</span>
								}
								handleClick={handleToggleFilter}
								id='dashboard-filter-btn'
							/>
							<Popper id={id}
								className={`okr-filter alignmentmap-filter-list dashboard-filter-list letter-filter`}
								open={openFilter}
								anchorEl={anchorEl}
								placement={'bottom-end'}
							>
								<Paper>
									<Box className='alignmentFilterWrap letter-filter'>
										<Box className='okr-type-filter'>
											<Typography variant='body2'>{t('byTypeLabel')}:</Typography>
											<List>
												{templates.map((template) => (
													<ListItem key={template.id}>
														<FormControlLabel
															control={
																<Checkbox
																onChange={handleFilterChange}
																	key={template.id}
																	value={template.name}
																	icon={<BorderCheckboxIcon />}
																	checkedIcon={<CheckedIcon />}
																	color='primary'
																	disabled={props.alignStatus === 'pending'}
																/>} label={template.name} />
													</ListItem>))}
											</List>
										</Box>
										<Box className='action-btn'>
											<OKRButton
												className='btn-secondary'
												text={t('applyLabel')}
												handleClick={applyFilters}
											/>
										</Box>
									</Box>
								</Paper>
							</Popper>

						</Box>

						<LetterColumn />
						<LetterDrawer onRefreshData={refreshData} templates={templates} setTemplates={setTemplates} />

					</Box>
				</Box>
				<Box className='form-outer' style={{ 'display': 'none' }}>
					<form onSubmit={handleSubmit}>
						<Box>
							<Box className='select-template full-rectangular-card'>
								<Typography variant='h5' className='font-weight-normal'>
									Select Template
								</Typography>
								<Box className='select-template_inner'>
									<FormControl>
										<Select className='select_field' value={selectTemplate} onChange={handleSelectChange}>
											<MenuItem value='Select Template' disabled>
												Select Template
											</MenuItem>
											<MenuItem value='Salary Revision Template'>Salary Revision Template</MenuItem>
											<MenuItem value='Promotion Letter Template'>Promotion Letter Template</MenuItem>
										</Select>
									</FormControl>

									{selectTemplate && (
										<div>
											<Button className='btn-primary' variant='contained' onClick={handleDownload}>
												Download
											</Button>
										</div>
									)}
								</Box>
							</Box>
						</Box>

						<Box>
							<Box mt={2} className='select-template full-rectangular-card'>
								<Typography variant='h5' className='font-weight-normal'>
									Choose Template
								</Typography>
								<Box className='select-template_inner'>
									<Input type='file' inputProps={{ accept: '*/*' }} onChange={handleFileChange} />
									<Button className='btn-primary' variant='contained' type='submit'>
										Submit
									</Button>
								</Box>
							</Box>
						</Box>
					</form>
				</Box>

				{/* Letter Gen Table */}
				<Box>
					<LetterTable searchTerm={searchTerm}
						filterType={filterType}
						sortKey={sortKey}
						sortDirection={sortDirection}
						handleSortChange={handleSortChange}
						shouldUpdateData={shouldUpdateData}
						onUpdated={() => setShouldUpdateData(false)}
						filterTrigger={filterTrigger} />
				</Box>
			</Box>

		</>
	);
};

export default LetterGen;
