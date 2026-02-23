import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
	getGeneratedLetter,
	getUploadedLetterInformationByParameters,
	getPreviewLetter,
	deleteLetterInformation,
	sendLetterEmail,
	scheduleLetterEmail,
	downloadZip,
} from '../../action/letterGeneration';
import { Enums } from '../../config/enums';
import { saveAs } from 'file-saver';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { DialogComponent } from '../Admin/CommonComponent/DialogComponent';

import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	FormControlLabel,
	Checkbox,
	Box,
	Typography,
	List,
	ListItem,
	Tooltip,
	Avatar,
	Modal,
	Fade,
} from '@material-ui/core';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../config/svg/formElementIcons';
import { DownloadIcon, SortingIcon, TickIcon, InviteUserIcon, ModalCloseIcon } from '../../config/svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, PreviewIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';
import LinearLoader from '../Common/Loader';
import { useSnackbar } from 'notistack';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { isTemplateExpression } from 'typescript';
//import {NotesImg} from '../../images/no-found-notes.svg';
const NotesImg = require('../../images/no-found-notes.svg') as string;

const LetterTable = (props: any) => {
	const {
		searchTerm,
		filterType,
		sortKey,
		sortDirection,
		handleSortChange,
		shouldUpdateData,
		onUpdated,
		filterTrigger,
		selectedDateRange,
		createdOnFilter,
		page,
		rowsPerPage,
		setTotalCount,
		setPage,
	} = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { enqueueSnackbar } = useSnackbar();

	interface employee {
		id: any;
		name: string;
		empId: number;
		isChecked: boolean;
		UpdatedDate: string;
		typeOfLetter: string;
		refId: string;
		action: JSX.Element;
		emailId: string;
		annualBasicSalary: String;
		revisedDesignation: String;
		revisedCTC: String;
		effectiveFrom: String;
		letterInformationId: any;
		createdOnFilter: any;
		createdBy: string;
	}
	const [employeesBaseData, setEmployeesBaseData] = useState<employee[]>([]);
	const [employees, setEmployees] = useState<employee[]>([]);
	const [listUpdated, setListUpdated] = useState<boolean>(false);
	const [loader, setLoader] = useState<boolean>(false);
	const [displayedEmployees, setDisplayedEmployees] = useState<employee[]>([]);
	const [openDeleteDialog, setOpenDeleteDialog] = useState<boolean>(false);
	const [selectedLetter, setSelectedLetter] = useState<any>({});
	const [openModal, setOpenModal] = useState<boolean>(false);
	const [checkedEmployeeIds, setCheckedEmployeeIds] = useState<Set<any>>(new Set());
	const [isSelectAllPages, setIsSelectAllPages] = useState<boolean>(false);
	const [excludedIds, setExcludedIds] = useState<Set<any>>(new Set());
	const [localTotalCount, setLocalTotalCount] = useState<number>(0);

	const [checkedCount, setCheckedCount] = useState(0);

	const handleOpenModal = (filePath: any, templateName: any) => {
		setSelectedLetter({ filePath, templateName });
		setOpenModal(true);
	};

	// Function to close the modal
	const handleCloseModal = () => {
		setOpenModal(false);
	};

	const handleModalClick = (e: any) => {
		e.stopPropagation();
	};

	useEffect(() => {
		if (shouldUpdateData) {
			toggleListData();
			onUpdated();
		}
	}, [shouldUpdateData, onUpdated]);

	useEffect(() => {
		const iframe = document.getElementById('pdfViewer') as HTMLIFrameElement | null;
		if (iframe) {
			iframe.style.border = 'none';
		}
	}, []);

	React.useEffect(() => {
		let filteredData = [...employees];
		if (filterType.length > 0) {
			filteredData = filteredData.filter((employee) => filterType.includes(employee.typeOfLetter));
		}

		// Filter by Search Text - search across Name, Letter Type, and Reference ID
		if (searchTerm) {
			const lowerSearch = searchTerm.toLowerCase();
			filteredData = filteredData.filter(
				(employee) =>
					employee.name?.toLowerCase().includes(lowerSearch) ||
					employee.typeOfLetter?.toLowerCase().includes(lowerSearch) ||
					employee.refId?.toLowerCase().includes(lowerSearch)
			);
		}

		// Filter by Effective From date range
		if (selectedDateRange && selectedDateRange.start && selectedDateRange.end) {
			const { start: startDate, end: endDate } = selectedDateRange;
			filteredData = filteredData.filter((employee) => {
				const effectiveFromDate = moment(String(employee.effectiveFrom), 'DD-MMM-YYYY');
				return effectiveFromDate.isBetween(startDate, endDate, 'day', '[]');
			});
		}

		// Filter by CreatedOn date range
		if (createdOnFilter && createdOnFilter.start && createdOnFilter.end) {
			const { start: startDate, end: endDate } = createdOnFilter;
			filteredData = filteredData.filter((employee) => {
				const createdOnDate = moment(String(employee.UpdatedDate), 'DD-MMM-YYYY');
				return createdOnDate.isBetween(startDate, endDate, 'day', '[]');
			});
		}

		filteredData.sort((a: any, b: any) => {
			let valA = a[sortKey];
			let valB = b[sortKey];
			if (sortKey === 'UpdatedDate') {
				valA = new Date(a[sortKey]);
				valB = new Date(b[sortKey]);
			}
			return sortDirection === 'asc' ? valA - valB : valB - valA;
		});

		// Update total count for pagination based on filtered results
		if (setTotalCount) {
			setTotalCount(filteredData.length);
		}
		setLocalTotalCount(filteredData.length);

		// Apply client-side pagination
		const startIndex = page * rowsPerPage;
		const paginatedData = filteredData.slice(startIndex, startIndex + rowsPerPage);

		setDisplayedEmployees(paginatedData);
	}, [
		searchTerm,
		sortKey,
		sortDirection,
		employees,
		filterTrigger,
		selectedDateRange,
		createdOnFilter,
		page,
		rowsPerPage,
	]);

	const parseDate = (dateStr: any) => {
		const [day, month, year] = dateStr.split('-');
		const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(
			month
		);
		return new Date(year, monthIndex, day);
	};

	const sortChange = (key: any) => {
		handleSortChange(key);
		const sortedEmployees = [...employees].sort((a: any, b: any) => {
			let valA = a[key];
			let valB = b[key];

			if (key === 'UpdatedDate') {
				valA = parseDate(a[key]);
				valB = parseDate(b[key]);
			}

			if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
			if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
			return 0;
		});
		setEmployees(sortedEmployees);
	};

	const toggleListData = () => {
		listUpdated ? setListUpdated(!listUpdated) : setListUpdated(!listUpdated);
	};

	const handleLetterGenerate = async (letterInformationId: any, templateName: any) => {
		try {
			let response: any = {};
			let data = {
				templateId: letterInformationId,
				columnDataMappingId: 0,
			};
			response = await dispatch(getGeneratedLetter(data));
			if (response.status === Enums.STATUS_SUCCESS) {
			}
		} catch (error) {
			console.error('Failed to fetch data for template ID:', error);
		}
	};

	const handleSendLetterEmail = async (
		letterInformationId: any,
		templateId: any,
		columnDataMappingId: any,
		employeeId: any
	) => {
		try {
			setLoader(true);
			let response: any = {};
			const numericTemplateId = Number(templateId);
			if (isNaN(numericTemplateId)) {
				console.error('Invalid templateId:', templateId);
				setLoader(false);
				return;
			}
			let data = {
				columnDataMappingId: columnDataMappingId,
				letterInformationId: letterInformationId,
				templateId: numericTemplateId,
				employeeId: employeeId,
			};

			response = await dispatch(sendLetterEmail(data));
			if (response.status === Enums.STATUS_SUCCESS) {
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || t('emailSent'), {
					variant: 'success',
					autoHideDuration: 3000,
				});
			}
			setLoader(false);
		} catch (error) {
			console.error('Error delete :', error);
		}
	};

	const handleDeleteLetterInformation = async (columnDataMappingId: any) => {
		try {
			setLoader(true);
			let response: any = {};
			let data = {
				columnDataMappingId: Array.isArray(columnDataMappingId) ? columnDataMappingId : [columnDataMappingId],
			};
			response = await dispatch(deleteLetterInformation(data));
			if (response.status === Enums.STATUS_SUCCESS) {
				toggleListData();

				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || t('letterDelete'), {
					variant: 'success',
					autoHideDuration: 3000,
				});

				// Reset selection after deletion and go to first page
				setEmployees((prev) => prev.map((emp) => ({ ...emp, isChecked: false })));
				setSelectedLetter([]);
				setCheckedEmployeeIds(new Set()); // Clear checked IDs
				setIsSelectAllPages(false);
				setExcludedIds(new Set());
				if (setPage) setPage(0);

				setTimeout(() => {
					setCheckedCount(0);
				}, 0);

				// Close the delete modal
				setOpenDeleteDialog(false);
			}
		} catch (error) {
			console.error('Error delete :', error);
		}
		setLoader(false);
	};

	const handlePreviewLetter = async (filePath: any, templateName: any) => {
		try {
			setLoader(true);
			if (filePath) {
				saveAs(filePath, templateName + '.pdf');
				setLoader(false);
				enqueueSnackbar(t('letterDownload'), {
					variant: 'success',
					autoHideDuration: 3000,
				});
			} else {
				console.error('File URL not found');
			}
		} catch (error) {
			console.error('Error downloading file:', error);
		}
	};

	const processBulkAction = () => {
		const selectedEmployees = employees.filter((emp) => emp.isChecked);
		let filteredData = [...employeesBaseData];
		const newList = filteredData.filter((data: any) =>
			selectedEmployees.some((sel: any) => sel.letterInformationId === data.letterInformationId)
		);
		const transformedEmployees = newList.map((emp: any) => ({
			columnDataMappingId: emp.columnDataMappingId,
			templateId: emp.templateId,
			letterInformationId: emp.letterInformationId,
			employeeId: emp.employeeId,
		}));
		return transformedEmployees;
	};

	const handleBulkSendEmail = async () => {
		try {
			setLoader(true);
			let response: any = {};
			response = await dispatch(scheduleLetterEmail(processBulkAction()));
			if (response.status === Enums.STATUS_SUCCESS) {
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || t('emailSentBulk'), {
					variant: 'success',
					autoHideDuration: 3000,
				});

				// Reset the checked count and go to first page
				setCheckedCount(0);
				setCheckedEmployeeIds(new Set());
				setIsSelectAllPages(false);
				setExcludedIds(new Set());
				setEmployees((prev) => prev.map((emp) => ({ ...emp, isChecked: false })));
				if (setPage) setPage(0);
				setLoader(false);
			} else {
				setLoader(false);
				console.error('Error in Scheduling letter email.');
			}
		} catch (error) {
			setLoader(false);
			console.error('Error in while Scheduling letter email.', error);
		}
	};

	const handleBulkDownload = async () => {
		try {
			setLoader(true);
			let response: any = {};
			const downloadDataList = {
				letterInformationId: [] as number[],
				filePath: [] as string[],
			};
			const data = [...employeesBaseData];
			processBulkAction().forEach((item: any) => {
				const foundEmployee: any = data.find((emp: any) => emp.employeeId === item.employeeId);
				if (foundEmployee) {
					downloadDataList.letterInformationId.push(item.letterInformationId);
					downloadDataList.filePath.push(foundEmployee.filePath);
				}
			});
			response = await dispatch(downloadZip(downloadDataList));

			if (response.status === Enums.STATUS_SUCCESS) {
				let blob = new Blob([response.data], { type: 'application/zip' });
				saveAs(blob, 'letters.zip');
				const { messageList } = response?.data || {};
				const keys = messageList ? Object.keys(messageList) : [];
				const messages = keys && keys.length ? keys.map((item) => messageList[item]) : '';
				enqueueSnackbar(messages || t('letterDownloadBulk'), {
					variant: 'success',
					autoHideDuration: 3000,
				});

				// Reset the checked count and go to first page
				setCheckedCount(0);
				setCheckedEmployeeIds(new Set());
				setIsSelectAllPages(false);
				setExcludedIds(new Set());
				setEmployees((prev) => prev.map((emp) => ({ ...emp, isChecked: false })));
				if (setPage) setPage(0);
				setLoader(false);
			} else {
				setLoader(false);
				console.error('Error in downloading letter.');
			}
		} catch (error) {
			setLoader(false);
			console.error('Error in while Scheduling letter email.', error);
		}
	};

	const handleBulkDelete = async () => {
		if (checkedCount === 0) return;
		setLoader(true);
		setOpenDeleteDialog(true);

		const data = processBulkAction().map((item) => item.columnDataMappingId);
		setSelectedLetter(data);

		setLoader(false);
	};

	const confirmDelete = () => {
		handleDeleteLetterInformation(selectedLetter);
		setEmployees((prev) => prev.map((emp) => ({ ...emp, isChecked: false })));
		setCheckedEmployeeIds(new Set()); // Clear checked IDs
		setIsSelectAllPages(false);
		setExcludedIds(new Set());
		setCheckedCount(0);
	};

	const handleBulkDeleteConfirmation = () => {
		// Proceed with bulk deletion
		handleDeleteLetterInformation(selectedLetter);
		setOpenDeleteDialog(false);
	};

	const handleUserData = async (templateId: number, year: number, pageIndex: number, pageSize: number) => {
		try {
			setLoader(true);
			let response: any = {};
			response = await dispatch(
				getUploadedLetterInformationByParameters({
					templateId,
					year,
					pageIndex: 1, // Fetch all records from page 1
					pageSize: 10000, // Large number to get all records
				})
			);
			if (response.status === Enums.STATUS_SUCCESS) {
				console.log('API Response:', response.data);
				// Update total count for pagination - handle different API response structures
				const totalRecords =
					response.data.paggingInfo?.totalRecords ??
					response.data.pagingInfo?.totalRecords ??
					response.data.totalRecordCount ??
					response.data.totalCount ??
					response.data.entityList?.length ??
					0;
				setLocalTotalCount(totalRecords);
				if (setTotalCount) {
					setTotalCount(totalRecords);
				}
				const letterList = (response.data.entityList || []).sort((a: any, b: any) => {
					const dateA: any = new Date(a.createdOn);
					const dateB: any = new Date(b.createdOn);
					return dateB - dateA;
				});
				setEmployeesBaseData(letterList);
				const formattedData = letterList.map((emp: any) => {
					const additionalInfo: any = {};

					additionalInfo['annualBasicSalary'] = emp.letterColumnResponses.find(
						(response: any) => response.columnPlaceHolder === 'Annual Basic Salary'
					)?.columnValue;
					additionalInfo['revisedDesignation'] = emp.letterColumnResponses.find(
						(response: any) => response.columnPlaceHolder === 'Revised Designation'
					)?.columnValue;
					additionalInfo['revisedCTC'] = emp.letterColumnResponses.find(
						(response: any) => response.columnPlaceHolder === 'Revised CTC'
					)?.columnValue;
					const effectiveFromStr = emp.letterColumnResponses.find(
						(response: any) => response.columnPlaceHolder === 'Effective From'
					)?.columnValue;

					// Format the amounts
					if (additionalInfo['annualBasicSalary']) {
						additionalInfo['annualBasicSalary'] = parseFloat(additionalInfo['annualBasicSalary']).toLocaleString(
							'en-US',
							{
								style: 'currency',
								currency: 'Inr',
							}
						);
					}

					if (additionalInfo['revisedCTC']) {
						additionalInfo['revisedCTC'] = parseFloat(additionalInfo['revisedCTC']).toLocaleString('en-US', {
							style: 'currency',
							currency: 'Inr',
						});
					}

					const parsedDate = moment(
						effectiveFromStr,
						['DD-MM-YYYY', 'DD-MMM-YYYY', 'YYYY-MM-DD', moment.ISO_8601],
						true
					);
					additionalInfo['effectiveFrom'] = parsedDate
						? parsedDate.isValid()
							? moment(parsedDate).format('DD-MMM-YYYY')
							: ''
						: '';

					return {
						id: `${uuidv4()}`,
						empId: emp.employeeCode,
						name: emp.empName,
						isChecked: isSelectAllPages
							? !excludedIds.has(emp.letterInformationId)
							: checkedEmployeeIds.has(emp.letterInformationId), // Preserve checked state
						UpdatedDate: moment(emp.createdOn).format('DD-MMM-YYYY'),
						typeOfLetter: emp.templateName,
						refId: emp.referenceNumber,
						letterInformationId: emp.letterInformationId,
						emailId: emp.emailId,
						createdBy: emp.createdBy,
						...additionalInfo,
						action: (
							<Box className='cell-wrap'>
								<OKRButton
									className='icon-btn'
									icon={<PreviewIcon />}
									title={t('preview')}
									handleClick={() => handleOpenModal(emp.filePath, emp.templateName)}
								/>
								{/* <OKRButton className={`icon-btn ${!emp.isLetterGenerated ? "disabled" : ""}`} icon={<DownloadIcon />} title={t('download')} handleClick={!emp.isLetterGenerated ? undefined : () => handlePreviewLetter(emp.filePath, emp.templateName)} /> */}
								{/* <OKRButton className={`icon-btn ${emp.isLetterGenerated ? "disabled" : ""}`} icon={<LetterIcon />} title={t('letterGen')} handleClick={emp.isLetterGenerated ? undefined : () => handleLetterGenerate(emp.letterInformationId, emp.templateId)} /> */}
								<OKRButton
									className={`icon-btn ${!emp.isLetterGenerated ? 'disabled' : ''}`}
									icon={<InviteUserIcon />}
									title={t('sendEmail')}
									handleClick={() =>
										handleSendLetterEmail(
											emp.letterInformationId,
											emp.templateId,
											emp.columnDataMappingId,
											emp.employeeId
										)
									}
								/>
								<OKRButton
									className='icon-btn'
									icon={<DeleteIcon />}
									title={t('delete')}
									handleClick={() => handleDeleteLetter([emp.columnDataMappingId])}
								/>
							</Box>
						),
					};
				});

				// Update employees and preserve checked count from Set
				setEmployees(formattedData);
				setCheckedCount(checkedEmployeeIds.size);
			}
			setLoader(false);
		} catch (error) {
			console.error('Failed to fetch data for template ID:', error);
			setLoader(false);
		}
	};

	const handleDeleteLetter = (letter: any) => {
		setSelectedLetter(letter);
		setOpenDeleteDialog(true);
	};

	useEffect(() => {
		handleUserData(2, 2024, 0, 10); // Fetch all records
	}, [listUpdated]);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>, checkedEmployee: any) => {
		const { id, name, checked } = e.target;
		if (name === 'allSelect') {
			// Select/deselect ALL records across ALL pages
			if (checked) {
				setIsSelectAllPages(true);
				setExcludedIds(new Set());
				setCheckedCount(localTotalCount);
				// Mark all displayed employees as checked
				let tempemployee = employees.map((employee) => ({ ...employee, isChecked: true }));
				setEmployees(tempemployee);
			} else {
				setIsSelectAllPages(false);
				setExcludedIds(new Set());
				setCheckedEmployeeIds(new Set());
				setCheckedCount(0);
				// Mark all displayed employees as unchecked
				let tempemployee = employees.map((employee) => ({ ...employee, isChecked: false }));
				setEmployees(tempemployee);
			}
		} else {
			// Individual checkbox handling
			if (isSelectAllPages) {
				// When select all is active, track exclusions
				const newExcludedIds = new Set(excludedIds);
				if (checked) {
					newExcludedIds.delete(checkedEmployee.letterInformationId);
				} else {
					newExcludedIds.add(checkedEmployee.letterInformationId);
				}
				setExcludedIds(newExcludedIds);
				setCheckedCount(localTotalCount - newExcludedIds.size);

				// If all items are excluded, turn off select all
				if (newExcludedIds.size === localTotalCount) {
					setIsSelectAllPages(false);
					setExcludedIds(new Set());
				}
			} else {
				// Normal individual selection
				const newCheckedIds = new Set(checkedEmployeeIds);
				if (checked) {
					newCheckedIds.add(checkedEmployee.letterInformationId);
				} else {
					newCheckedIds.delete(checkedEmployee.letterInformationId);
				}
				setCheckedEmployeeIds(newCheckedIds);
				setCheckedCount(newCheckedIds.size);
			}

			let tempemployee = employees.map((employee) =>
				employee.letterInformationId === checkedEmployee.letterInformationId
					? { ...employee, isChecked: checked }
					: employee
			);
			setEmployees(tempemployee);
		}
	};

	const handleDialogCancelClick = () => {
		setOpenDeleteDialog(false);
		// Reset the checked count
		setCheckedCount(0);
		setCheckedEmployeeIds(new Set()); // Clear checked IDs
		setIsSelectAllPages(false);
		setExcludedIds(new Set());
		setEmployees((prev) => prev.map((emp) => ({ ...emp, isChecked: false })));
	};

	return (
		<>
			{loader ? (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			) : displayedEmployees.length > 0 ? (
				<TableContainer className='team-assessment-listing my-team-assessment-listing lg-listing'>
					<Table>
						<TableHead>
							<TableRow>
								<TableCell onClick={() => sortChange('name')}>
									<Box className='cell-wrap'>
										<FormControlLabel
											value='end'
											control={
												<Checkbox
													color='primary'
													name='allSelect'
													checked={isSelectAllPages && excludedIds.size === 0}
													indeterminate={
														isSelectAllPages
															? excludedIds.size > 0 && excludedIds.size < localTotalCount
															: checkedEmployeeIds.size > 0 && checkedEmployeeIds.size < localTotalCount
													}
													onChange={handleChange}
													icon={<BorderCheckboxIcon />}
													checkedIcon={<CheckedIcon />}
													indeterminateIcon={<UnCheckedIcon />}
												/>
											}
											label=''
											labelPlacement='end'
										/>
										<Typography
											variant='body2'
											id={'sort-name'}
											className={`sort-title asc ${
												sortKey === 'name' ? (sortDirection === 'asc' ? 'asc' : 'desc') : ''
											}`}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('nameLabelLG')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								{/* <TableCell onClick={() => sortChange('id')}>
									<Box className='cell-wrap'>
										<Typography variant='body2' id={'sort-name'} className='sort-title'>
											<span className='sortable-label'>
												<span className='txt-wrap'>
													{t('empIdLabel')}/ {t('emailIdLabel')}
												</span>{' '}
												<SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell> */}

								<TableCell onClick={() => sortChange('refId')}>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											id={'sort-name'}
											className={`sort-title asc ${
												sortKey === 'refId' ? (sortDirection === 'asc' ? 'asc' : 'desc') : ''
											}`}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('refId')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell onClick={() => sortChange('typeOfLetter')}>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											id={'sort-name'}
											className={`sort-title asc ${
												sortKey === 'typeOfLetter' ? (sortDirection === 'asc' ? 'asc' : 'desc') : ''
											}`}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('letterType')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell onClick={() => sortChange('detailLabel')}>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											id={'sort-name'}
											className={`sort-title asc ${
												sortKey === 'detailLabel' ? (sortDirection === 'asc' ? 'asc' : 'desc') : ''
											}`}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('detailLabel')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell onClick={() => sortChange('UpdatedDate')}>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											id={'sort-name'}
											className={`sort-title asc ${
												sortKey === 'UpdatedDate' ? (sortDirection === 'asc' ? 'asc' : 'desc') : ''
											}`}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('createdOnLabel')}</span>
												<SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
								<TableCell onClick={() => sortChange('effectiveFrom')}>
									<Box className='cell-wrap'>
										<Typography
											variant='body2'
											id={'sort-name'}
											className={`sort-title asc ${
												sortKey === 'effectiveFrom' ? (sortDirection === 'asc' ? 'asc' : 'desc') : ''
											}`}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>{t('effectiveFrom')}</span> <SortingIcon />
											</span>
										</Typography>
									</Box>
								</TableCell>
							</TableRow>
						</TableHead>
						<TableBody>
							{displayedEmployees.map((employee, index) => (
								<TableRow key={employee.id} className='team-assessment-row letter-gen-row'>
									<TableCell>
										<Box className='cell-wrap'>
											<FormControlLabel
												value='end'
												control={
													<Checkbox
														color='primary'
														id={employee.id}
														name={employee.name}
														checked={employee?.isChecked || false}
														onChange={(e: any) => {
															handleChange(e, employee);
														}}
														icon={<BorderCheckboxIcon />}
														checkedIcon={<CheckedIcon />}
														indeterminateIcon={<UnCheckedIcon />}
													/>
												}
												label=''
												labelPlacement='end'
											/>
											<Box className='user-info'>
												<Box className='user-info-inner'>
													<Box className='user-img'>
														<Avatar />
													</Box>

													<Box className='user-info-details'>
														<Typography className='font-weight-normal nameId'>
															{employee.name}
															{employee.empId && <Typography variant='subtitle2'>[{employee.empId}]</Typography>}
														</Typography>
														{employee.emailId.length > 30 ? (
															<Tooltip title={employee.emailId} arrow>
																<Typography variant='subtitle2'>{employee.emailId}</Typography>
															</Tooltip>
														) : (
															<Typography variant='subtitle2'>{employee.emailId}</Typography>
														)}
													</Box>
												</Box>
												<Box className='letter-action'>{employee.action}</Box>
											</Box>
										</Box>
									</TableCell>
									<TableCell>
										<Box className='cell-wrap letter-cell'>
											<Typography>{employee.refId}</Typography>
										</Box>
									</TableCell>
									<TableCell>
										<Box className='cell-wrap'>
											<Typography className='letter-tag'>{employee.typeOfLetter}</Typography>
										</Box>
									</TableCell>
									<TableCell>
										<Box className='cell-wrap'>
											<Box className='salary-info-detail'>
												<Box>{employee.annualBasicSalary ? employee.annualBasicSalary : ''}</Box>
												<Box>{employee.revisedDesignation ? employee.revisedDesignation : ''}</Box>
												<Box>{employee.revisedCTC ? employee.revisedCTC : ''}</Box>
											</Box>
										</Box>
									</TableCell>
									<TableCell>
										<Box className='cell-wrap letter-cell'>
											<Typography>{employee.UpdatedDate}</Typography>
											<Typography variant='subtitle2'>{employee.createdBy}</Typography>
										</Box>
									</TableCell>
									<TableCell>
										<Box className='cell-wrap'>{employee.effectiveFrom ? employee.effectiveFrom : 'NA'}</Box>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</TableContainer>
			) : (
				<>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<Typography variant='h2'>{'No records found'}</Typography>
							<AnimatedIcon
								className='no-task-image'
								width='323px'
								type='image/svg+xml'
								alt={t('noTaskHead')}
								imagePath={NotesImg}
							/>
						</Box>
					</Box>
				</>
			)}

			{checkedCount > 0 && (
				<Box className='bulk-user-edit-bar'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							{checkedCount} {t('selectedLabel')}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<ListItem>
								<OKRButton
									icon={<InviteUserIcon />}
									title={t('sendEmail')}
									className='action-btn'
									handleClick={handleBulkSendEmail}
								/>
							</ListItem>
							<ListItem>
								<OKRButton
									icon={<DownloadIcon />}
									title={t('download')}
									className='action-btn'
									handleClick={handleBulkDownload}
								/>
							</ListItem>
							<ListItem>
								<OKRButton
									icon={<DeleteIcon />}
									title={t('delete')}
									className='action-btn'
									handleClick={handleBulkDelete}
								/>
							</ListItem>
						</List>
					</Box>
				</Box>
			)}

			<DialogComponent
				module='confirmation'
				modalOpen={openDeleteDialog}
				handleCloseModal={handleDialogCancelClick}
				matchString={Enums.DELETE_TEXT}
				handleConfirmClick={() => {
					setOpenDeleteDialog(false);
					// handleDeleteLetterInformation(selectedLetter);
					confirmDelete();
				}}
				headingText={t('deleteLetter')}
				subHeading={t('deleteLetterSubHead')}
				message={t('areYouSureBulkDelete')} // Add a custom message for bulk delete
			/>

			<Modal
				open={openModal}
				onClose={handleCloseModal}
				onClick={handleModalClick}
				closeAfterTransition
				aria-labelledby='simple-modal-title'
				aria-describedby='simple-modal-description'
			>
				<Fade in={openModal}>
					<Box className='modal-content lg-feedback-wrapper' style={{ backgroundColor: 'white', padding: '0' }}>
						<h2 className='lg-feedback-heading'>
							{selectedLetter.templateName}
							<Box className='close-modal' onClick={handleCloseModal}>
								<ModalCloseIcon />
							</Box>
						</h2>
						<Box className='lg-feedback-inner-wrapper' style={{ backgroundColor: 'white', padding: '0' }}>
							<Box className='iframe-wrapper' style={{ width: '100%', maxWidth: '800px', margin: '0 auto' }}>
								<iframe
									src={selectedLetter.filePath}
									style={{ border: 'none', backgroundColor: 'white' }}
									id='custom-iframe'
								></iframe>
							</Box>
						</Box>
					</Box>
				</Fade>
			</Modal>
		</>
	);
};

export default LetterTable;
