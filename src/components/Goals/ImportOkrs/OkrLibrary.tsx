import React, { useState, useEffect } from 'react';
import { Box, Checkbox, Collapse, List, ListItem, Typography } from '@material-ui/core';
import Select, { components, StylesConfig } from 'react-select';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { CheckedIcon } from '../../../config/svg/formElementIcons';
import { OKRButton } from '../../Common/OKRButton';
export const OkrLibrary: React.FC<any> = (props) => {
	const { t } = props;
	const optionsList = [
		{ value: 'allokrs', label: 'All OKRs' },
		{ value: 'ceookrs', label: 'CEO OKRs' },
		{ value: 'marketingokrs', label: 'Marketing OKRs' },
		{ value: 'salesokrs', label: 'Sales OKRs' },
	];
	const [open, setOpen] = useState({ departmentOpen: false, id: 0 });
	const [openKr, setOpenKr] = useState(false);
	const handleManageDepartment = (e: any, departmentId: number) => {
		// setOpen((prev) => !prev);
		setOpen({ departmentOpen: departmentId === open.id ? !open.departmentOpen : true, id: departmentId });
	};
	const handleExpandKeyResult = (e: any) => {
		setOpenKr(true);
	};
	useEffect(() => {
		props.getOkrImport();
	}, []);

	return (
		<>
			{console.log(props.okrImportData)}
			<Box className='drawer-form-fields'>
				<Box className='drawer-form-fields-group'>
					<Box className='drawer-input-field drawer-field-col1-bigsize'>
						<Box className='field-col1'>
							<Box className={`width-100 `}>
								<Select options={optionsList} className='user-role-dropdown' classNamePrefix='user-role' />
							</Box>
						</Box>
					</Box>
					<Box className='drawer-input-field'>
						<Box className='department-collapsible'>
							{props.okrImportData?.importLibraryCategoryResponse?.map((libraryData: any) => (
								<Box
									className={`department-collapsible-body ${
										open.departmentOpen && open.id === libraryData.importLibraryCategoryId ? 'expand-row' : ''
									}`}
								>
									<Box className='department-collapsible-head'>
										<Box className='department-collapsible-head-content'>
											<Box
												className='rotating-arrow'
												onClick={(e) => handleManageDepartment(e, libraryData.importLibraryCategoryId)}
											>
												<RightArrowIcon />
												<Box>
													<Typography variant='body1'>{libraryData.name}</Typography>
												</Box>
											</Box>
										</Box>
									</Box>
									<Collapse
										className='department-collapsible-content'
										in={open.departmentOpen}
										timeout='auto'
										unmountOnExit
									>
										{libraryData.importLibrarySubcategoryResponse.map((librarySubData: any) => (
											<Box className='department-content'>
												<Box className='department-title'>
													<Typography variant='h6'>
														<Typography component={'span'}>{librarySubData.name}</Typography>
													</Typography>
												</Box>
												{librarySubData.importLibraryOkrResponse.map((libraryOkrData: any) => (
													<Box className='department-obj-list'>
														<Box className='department-obj-name'>
															<Checkbox checkedIcon={<CheckedIcon />} aria-label='OKR Checkbox' />
															<Typography>{libraryOkrData.okrName}</Typography>
														</Box>
														<OKRButton
															className={libraryOkrData.expand ? 'btn-blue-chip expand' : 'btn-blue-chip collapse'}
															icon={<RightArrowIcon />}
															text={`1 Key Results`}
															handleClick={(e) => handleExpandKeyResult(e)}
														/>
														<Collapse
															className='department-kr-collapsible-content'
															in={openKr}
															timeout='auto'
															unmountOnExit
														>
															{libraryOkrData.importLibrarykrResponse.map((libraryKrData: any) => (
																<Box className='department-kr-list'>
																	<Checkbox checkedIcon={<CheckedIcon />} aria-label='OKR Checkbox' />
																	<Typography>{libraryKrData.krName}</Typography>
																</Box>
															))}
														</Collapse>
													</Box>
												))}
											</Box>
										))}
									</Collapse>
								</Box>
							))}
						</Box>
					</Box>
					{/* <ul>
					{props.okrImportData?.importLibraryCategoryResponse?.map((libraryData: any) => (
						<li>
							<Typography>{libraryData.name}</Typography>
							<ul>
								{libraryData.importLibrarySubcategoryResponse.map((librarySubData: any) => (
									<li>
										<Typography>{librarySubData.name}</Typography>
										<ul>
											{librarySubData.importLibraryOkrResponse.map((libraryOkrData: any) => (
												<li>
													<Typography>{libraryOkrData.okrName}</Typography>
													<ul>
														{libraryOkrData.importLibrarykrResponse.map((libraryKrData: any) => (
															<li>
																<Typography>{libraryKrData.krName}</Typography>
															</li>
														))}
													</ul>
												</li>
											))}
										</ul>
									</li>
								))}
							</ul>
						</li>
					))}
				</ul> */}
				</Box>
			</Box>
		</>
	);
};
