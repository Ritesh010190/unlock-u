import React, { useState, ChangeEvent, FormEvent, useEffect } from 'react';
import { Box, Input, Button, FormControl, Select, MenuItem, Grid, Typography, TextField, InputAdornment, Popper, FormLabel } from '@material-ui/core';

import LetterTable from './LetterTable';
import Header from '../../containers/Header';
import { AddIconSvg, CopyOkrsIconColored, DashIcon, PerformanceColoredIcon, SearchIcon } from '../../config/svg/CommonSvg';
import LetterDrawer from './LetterDrawer';
import { OKRButton } from '../Common/OKRButton';
import { NewFilterIcon } from '../../config/svg/CommonSvgIcon';
import { DownArrowIcon, UpArrowIcon } from '../../config/svg/ArrowSvg';
import { useTranslation } from 'react-i18next';

const LetterGen: React.FC = (props: any) => {

	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [selectTemplate, setSelectTemplate] = useState<string>('Select Template');
	const { t } = useTranslation();
	const [openFilter, setOpenFilter] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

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

	return (
		<>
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
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder='Search Letter'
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
								className={`okr-filter alignmentmap-filter-list dashboard-filter-list task-filter-popup letter-filter`}
								open={openFilter}
								anchorEl={anchorEl}
								placement={'bottom-end'}
							>
								<Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }} className='letter-filter-type'>

									<Box className='okr-type-filter'>
										<Typography variant='body2'>Select Template</Typography>
										<FormControl style={{ 'width': '100%' }}>
											<Select className='select_field' value={selectTemplate} onChange={handleSelectChange} >
												<MenuItem value='Select Template' disabled>Select Year</MenuItem>
												<MenuItem value='Salary Revision Template'>Salary Revision Template</MenuItem>
												<MenuItem value='Promotion Letter Template'>Promotion Letter Template</MenuItem>
											</Select>
										</FormControl>
									</Box>
									<Box className='okr-type-filter'>
										<Typography variant='body2'>
											Emp Name /Email ID <sup> *</sup>
										</Typography>
										<TextField
											style={{ width: '100%' }}
											className='feedback-message helperText-bottom'
										/>
									</Box>
									<Box className='action-btn'>
										<OKRButton
											className='btn-secondary'
											text={t('applyLabel')}
										/>
									</Box>
								</Box>
							</Popper>



						</Box>

						<LetterDrawer
							{...props}
						/>
					</Box>
				</Box>
				<Box className='form-outer'>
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
					<LetterTable />
				</Box>
			</Box>
		</>
	);
};

export default LetterGen;
