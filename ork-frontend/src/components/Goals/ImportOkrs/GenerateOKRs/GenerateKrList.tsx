import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	NativeSwitch as Switch,
	NativeFormControlLabel as FormControlLabel,
	NativeCollapse as Collapse,
	NativeTablePagination as TablePagination,
	NativeTooltip as Tooltip,
} from '../../utils/NativeMui';
import { GenerateOKRColorIcon, UpdateIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../common/GoalsButton';
import { RightArrowIcon } from '../../../../config/svg/ArrowSvg';
import { SelectedParameterTooltip } from './SelectedParameterTooltip';
import { getUserDetails, getUserName } from '../../../../config/utils';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
import noRecordFound from '../../../../images/ChatLoader.svg';

export const GenerateKrList: React.FC<any> = (props) => {
	const {
		okrListData,
		getMoreOkrData,
		pageNumbers,
		pageSize,
		handlePageChange,
		moreOkrApiPending,
		addObjective,
		removeObjective,
		addKeyResult,
		removeKeyResult,
	} = props;
	const { t } = useTranslation();
	const loggedInUserDetail = getUserDetails();
	const [krToggle, setKrToggle] = useState<any[]>([]);

	const handleKrToggle = (e: any, item: any) => {
		let list = Object.assign([], krToggle);
		const elementIndex = list.indexOf(item.krId);
		if (elementIndex !== -1) {
			removeKeyResult(item);
			list.splice(elementIndex, 1);
		} else {
			addKeyResult(item);
			list.push(item.krId);
		}
		setKrToggle(list);
	};

	return (
		<>
			{/* section row repeat start*/}
			{okrListData.map((section: any, index: any) => {
				const dataArray = section.keyResults;
				const totalItems = dataArray.length;
				const totalPages = Math.ceil(totalItems / pageSize);
				const pageNumber = pageNumbers[index];
				const startIndex = (pageNumber - 1) * pageSize;
				const items = dataArray.slice(startIndex, startIndex + pageSize);
				return (
					<div className='generate-okr-row'>
						<div className='generate-section-head'>
							<div className='user-info v-center'>
								<div className='user-img'>
									{section.isDefaultSection ? (
										<span className='recommended-default rounded-full'>
											<GenerateOKRColorIcon />
										</span>
									) : (
										<>
											{loggedInUserDetail && loggedInUserDetail.imagePath ? (
												<img
													className='avatar-default rounded-full'
													alt={`${loggedInUserDetail.firstName} ${loggedInUserDetail.lastName}`}
													src={loggedInUserDetail.imagePath}
												/>
											) : (
												<span className='avatar-default rounded-full'>
													{getUserName({
														firstName: loggedInUserDetail.firstName,
														lastName: loggedInUserDetail.lastName,
														fullName: loggedInUserDetail.fullname,
													})}
												</span>
											)}
										</>
									)}
								</div>
								<div className='user-info-details'>
									<span>
										{section.isDefaultSection ? (
											<span>Unlock Recommended</span>
										) : (
											<>
												{section.sectionName ? (
													<span>{section.sectionName}</span>
												) : (
													<>
														<span>Based on searched parameters</span>
													</>
												)}
											</>
										)}
										<SelectedParameterTooltip {...props} okrRecommendationRequest={section.okrRecommendationRequest} />
									</span>
								</div>
							</div>
						</div>
						<div className='generate-section-content'>
							<div className='gen-more-okr'>
								<OKRButton
									className={'btn-link-type1'}
									text={t('generateMoreKRs')}
									icon={<UpdateIcon />}
									handleClick={(e) => getMoreOkrData(section.sectionId)}
									disabled={moreOkrApiPending !== ''}
								/>
								<TablePagination
									component='div'
									className='user-list-pagination'
									count={section.keyResults.length}
									page={pageNumber - 1}
									onPageChange={(e, newPage: number) => {
										handlePageChange(newPage + 1, index);
									}}
									rowsPerPage={pageSize}
									rowsPerPageOptions={[]}

									//onRowsPerPageChange={handleChangeRowsPerPage}
									// SelectProps={{
									// 	MenuProps: {
									// 		PopoverClasses: { paper: 'okr-default-dropdown user-number-dropdown' },
									// 	},
									// }}
								/>
							</div>
							{moreOkrApiPending !== section.sectionId ? (
								<>
									{items.map((item: any) => (
										<div className={`import-okr-list import-myokr-list`}>
											{/* row repeat start */}
											<div className='import-kr-list'>
												<div className='import-kr-content'>
													<div className='import-kr-row'>
														<div className='import-kr-col'>
															<div className='kr-title-section'>
																<span>{item.keyResult}</span>
															</div>
														</div>
														<div className='import-kr-progress-col'>
															<div className='link-toggle'>
																<Tooltip arrow title={t('addDashboard')}>
																	<FormControlLabel
																		control={
																			<Switch
																				checked={krToggle.indexOf(item.krId) !== -1}
																				onChange={(e) => handleKrToggle(e, item)}
																			/>
																		}
																		label={''}
																		className='toggle-label toggle-no-label'
																	/>
																</Tooltip>
															</div>
														</div>
													</div>
												</div>
											</div>
										</div>
									))}
								</>
							) : (
								<div className='generate-okr-loader'>
									<AnimatedIcon
										className=''
										width='300'
										type='image/svg+xml'
										alt={t('globalSearchNoRecord')}
										imagePath={noRecordFound}
									/>
								</div>
							)}
						</div>
					</div>
				);
			})}
		</>
	);
};
