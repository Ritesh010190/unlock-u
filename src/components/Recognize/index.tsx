import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Typography } from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { MultiSelect } from '../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { Enums } from '../../config/enums';
import { OKRButton } from '../Common/OKRButton';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { getUserDetails } from '../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import PrimarySearch from '../Header/PrimarySearch';
import GlobalSearch from '../Common/GlobalSearch';
import { searchEmployee } from '../../action/search';
import CkEditor from '../Common/CkEditor/CkEditor';
import { enableTaggingWithImage } from '../Common/CkEditor/CkEditorEnums';

export const Recognize = (props: any) => {
	const { userSelectedCycle } = useSelector((state: any) => state.commonReducer);

	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);
	const {
		
		editorText = '',
		setImageList,
		imageList,
		uploadCase,
	} = props;
	const userDetail = getUserDetails();

	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const userNames = [
		'Oliver Hansen',
		'Van Henry',
		'April Tucker',
		'Ralph Hubbard',
		'Omar Alexander',
		'Carlos Abbott',
		'Miriam Wagner',
		'Bradley Wilkerson',
		'Virginia Andrews',
		'Kelly Snyder',
	];

	
	const searchCustomEmployee = (searchStr: any, page: any, pageSize: any) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	return (
		<>
			<Box className='page-subheader' id='page-recognize-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('rewardsLabel')}</Typography>
						</Box>
					</Box>
					<Box className='page-subheader-right'>
						<div className='primary-search-field'>
							<GlobalSearch
								//onSelectedUser={onSelectedUser}
								{...props}
								module='myGoal'
								//defaultValue={createType === 'editOrg' ? orgData.organisationLeader : ''}
								//updateValue={updateValue}
								//setUpdateValue={setUpdateValue}
								customId={'create-org-src'}
								searchEmployee={searchCustomEmployee}
							/>
						</div>
						<Box className='engage-calender'>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={userSelectedCycle || {}}
								startDateValue={startDateValue || new Date()}
								endDateValue={currentDate || new Date()}
								minimumDate={
									userDetail && userDetail?.organisationCreatedOnDate
										? new Date(userDetail?.organisationCreatedOnDate)
										: startDateValue
										? new Date(startDateValue)
										: new Date()
								}
								maximumDate={currentDate ? new Date(currentDate) : new Date()}
								//handleDateSelection={(range, start, end, selectionType, isCycleChanged) => {
								//range && setSelectedDateRange(range);
								//}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
							/>
						</Box>
						<OKRButton
							className='btn-circle-blue'
							icon={<ResetIcon />}
							title={'Reset Dates'}
							//handleClick={resetCalendarDate}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<Box className='recognize-area'>
					<Box className='recognize-area-left'>
						<Box className='recognize-create-post-wall'>
							<Box className='recognize-user-info'>
								<Box className='user-img'>
									<Avatar />
								</Box>
							</Box>
							<Box className='recognize-create-post'>
								<Box className='recognize-user-search'>
									<MultiSelect
										isMulti={false}
										optionsList={userNames}
										placeHolder={t('searchReportingTo')}
										noOptionsMessage={<NoSearchRecord />}
										closeMenuOnSelect={true}
										labelTemplate={'avatarLabel'}
										selectClassName={'select-search-dropdown select-search-icon'}
										selectClassNamePrefix={'react-select'}
									/>
								</Box>
								<Box className='editior-pane'>
						<Box className='cfr-control-section' id='rteImage'>
							<CkEditor
								{...props}
								//enableTagging={true}
								focusOnLoad={true}
								//toolbarSettings={toolbarTaggingSettings}
								//placeholder={placeholderText}
								handleEditorChange={(value: string) => {
									
								}} 
								//value={editorText}
								//setImageList={setImageList}
								//imageList={imageList}
								//uploadCase={uploadCase}
								removedPlugins ={enableTaggingWithImage}
								//uploadImage={true}
							/>
						</Box>
					</Box>
							</Box>
						</Box>
					</Box>
					<Box className='recognize-area-right'></Box>
				</Box>
			</Box>
		</>
	);
};
