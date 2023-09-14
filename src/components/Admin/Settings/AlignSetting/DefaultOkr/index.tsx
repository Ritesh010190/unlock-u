import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { useSnackbar } from 'notistack';
import { getAdminDefaultOkrList } from '../../../../../action/adminDefaultOkr';

export const DefaultOkr: React.FC<any> = (props: any) => {
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const json:any ={
		"entity": {
		  "totalEmployeeCount": 996,
		  "unpublishedMessage": "",
		  "defaultGoalObjectiveResponse": [
			{
			  "defaultGoalObjectiveId": 1,
			  "teamCycleDetailId": 831,
			  "name": "string",
			  "startDate": "2023-09-11T14:22:55.987",
			  "endDate": "2023-09-11T14:22:55.987",
			  "assignType": 1,
			  "assignTypeName": "Designation",
			  "natureTypeId": 1,
			  "status": 1,
			  "statusName": "Draft",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 1,
				  "defaultGoalObjectiveId": 1,
				  "assignId": 1,
				  "name": "Senior QA Engineer",
				  "employeeCount": 5,
				  "image": "",
				  "emailId": ""
				},
				{
				  "defaultGoalObjectiveAssignMappingId": 2,
				  "defaultGoalObjectiveId": 1,
				  "assignId": 2,
				  "name": "Associate Vice President - Finance  Accounts",
				  "employeeCount": 5,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 1,
				  "defaultGoalKeyId": 1,
				  "name": "string",
				  "startDate": "2023-09-11T14:22:55.987",
				  "endDate": "2023-09-11T14:22:55.987",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			},
			{
			  "defaultGoalObjectiveId": 2,
			  "teamCycleDetailId": 831,
			  "name": "string",
			  "startDate": "2023-09-11T14:22:55.987",
			  "endDate": "2023-09-11T14:22:55.987",
			  "assignType": 1,
			  "assignTypeName": "Designation",
			  "natureTypeId": 1,
			  "status": 1,
			  "statusName": "Draft",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 3,
				  "defaultGoalObjectiveId": 2,
				  "assignId": 1,
				  "name": "Senior QA Engineer",
				  "employeeCount": 5,
				  "image": "",
				  "emailId": ""
				},
				{
				  "defaultGoalObjectiveAssignMappingId": 4,
				  "defaultGoalObjectiveId": 2,
				  "assignId": 2,
				  "name": "Associate Vice President - Finance  Accounts",
				  "employeeCount": 5,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 2,
				  "defaultGoalKeyId": 2,
				  "name": "string",
				  "startDate": "2023-09-11T14:22:55.987",
				  "endDate": "2023-09-11T14:22:55.987",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			},
			{
			  "defaultGoalObjectiveId": 3,
			  "teamCycleDetailId": 831,
			  "name": "string1",
			  "startDate": "2023-09-11T14:22:55.987",
			  "endDate": "2023-09-11T14:22:55.987",
			  "assignType": 2,
			  "assignTypeName": "JobLevel",
			  "natureTypeId": 1,
			  "status": 2,
			  "statusName": "Published",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 5,
				  "defaultGoalObjectiveId": 3,
				  "assignId": 1,
				  "name": "Individual Contributor",
				  "employeeCount": 969,
				  "image": "",
				  "emailId": ""
				},
				{
				  "defaultGoalObjectiveAssignMappingId": 6,
				  "defaultGoalObjectiveId": 3,
				  "assignId": 2,
				  "name": "Middle Level Contributor",
				  "employeeCount": 8,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 3,
				  "defaultGoalKeyId": 3,
				  "name": "string2",
				  "startDate": "2023-09-11T14:22:55.987",
				  "endDate": "2023-09-11T14:22:55.987",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			},
			{
			  "defaultGoalObjectiveId": 4,
			  "teamCycleDetailId": 831,
			  "name": "string1",
			  "startDate": "2023-09-11T14:22:55.987",
			  "endDate": "2023-09-11T14:22:55.987",
			  "assignType": 1,
			  "assignTypeName": "Designation",
			  "natureTypeId": 1,
			  "status": 1,
			  "statusName": "Draft",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 7,
				  "defaultGoalObjectiveId": 4,
				  "assignId": 1,
				  "name": "Senior QA Engineer",
				  "employeeCount": 0,
				  "image": "",
				  "emailId": ""
				},
				{
				  "defaultGoalObjectiveAssignMappingId": 8,
				  "defaultGoalObjectiveId": 4,
				  "assignId": 2,
				  "name": "Associate Vice President - Finance  Accounts",
				  "employeeCount": 0,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 4,
				  "defaultGoalKeyId": 4,
				  "name": "string",
				  "startDate": "2023-09-11T14:22:55.987",
				  "endDate": "2023-09-11T14:22:55.987",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				},
				{
				  "defaultGoalObjectiveId": 4,
				  "defaultGoalKeyId": 5,
				  "name": "string11111",
				  "startDate": "2023-09-11T14:22:55.987",
				  "endDate": "2023-09-11T14:22:55.987",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			},
			{
			  "defaultGoalObjectiveId": 5,
			  "teamCycleDetailId": 831,
			  "name": "string_Web",
			  "startDate": "2023-09-12T04:19:15.933",
			  "endDate": "2023-09-12T04:19:15.933",
			  "assignType": 1,
			  "assignTypeName": "Designation",
			  "natureTypeId": 1,
			  "status": 1,
			  "statusName": "Draft",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 9,
				  "defaultGoalObjectiveId": 5,
				  "assignId": 1,
				  "name": "Senior QA Engineer",
				  "employeeCount": 0,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 5,
				  "defaultGoalKeyId": 6,
				  "name": "string",
				  "startDate": "2023-09-12T04:19:15.933",
				  "endDate": "2023-09-12T04:19:15.933",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			},
			{
			  "defaultGoalObjectiveId": 6,
			  "teamCycleDetailId": 831,
			  "name": "string_Web",
			  "startDate": "2023-09-12T04:19:15.933",
			  "endDate": "2023-09-12T04:19:15.933",
			  "assignType": 1,
			  "assignTypeName": "Designation",
			  "natureTypeId": 1,
			  "status": 1,
			  "statusName": "Draft",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 10,
				  "defaultGoalObjectiveId": 6,
				  "assignId": 1,
				  "name": "Senior QA Engineer",
				  "employeeCount": 0,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 6,
				  "defaultGoalKeyId": 7,
				  "name": "string",
				  "startDate": "2023-09-12T04:19:15.933",
				  "endDate": "2023-09-12T04:19:15.933",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			},
			{
			  "defaultGoalObjectiveId": 7,
			  "teamCycleDetailId": 831,
			  "name": "string_Web",
			  "startDate": "2023-09-12T04:19:15.933",
			  "endDate": "2023-09-12T04:19:15.933",
			  "assignType": 1,
			  "assignTypeName": "Designation",
			  "natureTypeId": 1,
			  "status": 1,
			  "statusName": "Draft",
			  "publishedOn": null,
			  "defaultGoalObjectiveAssignDetails": [
				{
				  "defaultGoalObjectiveAssignMappingId": 11,
				  "defaultGoalObjectiveId": 7,
				  "assignId": 1,
				  "name": "Senior QA Engineer",
				  "employeeCount": 0,
				  "image": "",
				  "emailId": ""
				}
			  ],
			  "defaultGoalKeyResponse": [
				{
				  "defaultGoalObjectiveId": 7,
				  "defaultGoalKeyId": 8,
				  "name": "string",
				  "startDate": "2023-09-12T04:19:15.933",
				  "endDate": "2023-09-12T04:19:15.933",
				  "status": 0,
				  "statusName": "Updated not Publish",
				  "publishedOn": null
				}
			  ]
			}
		  ]
		},
		"entityList": null,
		"messageList": {},
		"messageType": null,
		"isSuccess": false,
		"status": 0
	  }

	useEffect(() => {
		getPerformanceReviewList({
			cycleId: 831,
			searchText: "",
			status: [
			],
			designationAssignId: [
				
			  ],
			  jobLevelAssignId: [
				
			  ]
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const getPerformanceReviewList = async (requestPayload: any) => {

		const response: any = await dispatch(getAdminDefaultOkrList(requestPayload));

	};

	return (
		<>
			<Box className='align-setting-card full-rectangular-card'>
				<Box className='so-setting-head'>
					<Box>
						<Typography variant='h4' className='font-weight-normal'>
							{t('Test')}
						</Typography>
					</Box>
				</Box>
			</Box>
		</>
	);
};
