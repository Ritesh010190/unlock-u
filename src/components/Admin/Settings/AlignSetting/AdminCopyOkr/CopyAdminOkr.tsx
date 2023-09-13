import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, FormControlLabel, Switch, Tab, Tabs, Tooltip, Typography } from '@material-ui/core';
import { NoSearchRecord } from '../../../CommonComponent/NoSearchRecord';
import { SearchField } from '../../../../Common/SearchField';
import { CycleDropdown } from '../../../../Common/CycleDropdown';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import { OKRButton } from '../../../../Common/OKRButton';
import { RightArrowIcon } from '../../../../../config/svg/GlobalSvg';

export const CopyAdminOkr: React.FC<any> = (props) => {
    const { t } = useTranslation();
    const {
        tabSelected,
        setTabSelected,
        setModalProps,
        modalProps,
        mainTabSelected,
        setMainTabSelected,
        fromCreateImport,
        titleValue,
        okrKrSelectionData,
        getCyclesData,
        cycleMasterData,
        parentOrganisation,
        a11yProps,
        defaultOkrOpen,
        setDefaultOkrOpen,
    } = props;
    const allCycleDetails = getLocalStorageItem('cycleDetail') && JSON.parse(getLocalStorageItem('cycleDetail') || '');
    const cycleId = getLocalStorageItem('cycleId') ? parseInt(getLocalStorageItem('cycleId') || '0') : 0;
    const cycleDuration = getLocalStorageItem('cycleDuration') || null;
    const currentCycleYear = getLocalStorageItem('year') || null;
    const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
    const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
    // const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
    const [currentCycleId, setCurrentCycleId] = useState(cycleId);

    const [expandedKr, setExpandedKr] = useState<any[]>([]);
    const [okrToggle, setOkrToggle] = useState<any[]>([]);
    const [krToggle, setKrToggle] = useState<any[]>([]);
    const objectiveData: any[] =
        [
            {
                "objectiveId": "9922c399-7556-44e4-9958-eb13ce175454",
                "objective": " Develop high-quality software solutions",
                "keyResults": [
                    {
                        "krId": "4c689d97-d421-4624-a9e9-8a82b7afc3c3",
                        "keyResult": " Design and implement software solutions meeting customer requirements",
                        "isActive": true
                    },
                    {
                        "krId": "3de6bdec-a2ab-43ff-be5f-ac2bb55242db",
                        "keyResult": " Take ownership of code quality and ensure software meets industry standards",
                        "isActive": true
                    },
                    {
                        "krId": "11dec996-b607-418c-a5e2-dff942ca81a3",
                        "keyResult": " Develop automated test scenarios to ensure code meets quality requirements",
                        "isActive": true
                    },
                    {
                        "krId": "b87825ac-d5bf-4f4f-bf9a-ef44a18d9813",
                        "keyResult": " Monitor system performance and optimize code accordingly",
                        "isActive": true
                    }
                ],
                "isActive": true
            },
            {
                "objectiveId": "d2a6ba61-1615-45ed-9916-0099a9a6bdfa",
                "objective": " Enhance existing software solutions",
                "keyResults": [
                    {
                        "krId": "54f2ddd1-dc77-4bee-87bf-af478bef1731",
                        "keyResult": " Analyze user feedback to identify areas of improvement",
                        "isActive": true
                    },
                    {
                        "krId": "1ca12943-9ff9-4590-a5cc-388956fa82cb",
                        "keyResult": " Develop and implement solutions to improve existing software functionality",
                        "isActive": true
                    },
                    {
                        "krId": "53f75746-3453-422d-a5ee-2c64b64aeb6a",
                        "keyResult": " Monitor system performance and identify potential improvements",
                        "isActive": true
                    },
                    {
                        "krId": "4ebabf0e-8ea8-467a-8c3d-6c19ed754e72",
                        "keyResult": " Collaborate with development teams to ensure new functionality is compatible with existing software",
                        "isActive": true
                    }
                ],
                "isActive": true
            },
            {
                "objectiveId": "fab1062d-9070-42cb-9cd0-8ca14a581531",
                "objective": " Troubleshoot software issues",
                "keyResults": [
                    {
                        "krId": "8c97da9a-1b27-4324-a106-9e5a73f9d48d",
                        "keyResult": " Identify and diagnose software issues to identify root cause",
                        "isActive": true
                    },
                    {
                        "krId": "759d9285-0e70-44f9-b707-69e87dc0860c",
                        "keyResult": " Develop and implement solutions to resolve software issues",
                        "isActive": true
                    },
                    {
                        "krId": "86aad2b9-1219-49d5-87e1-29755c3775b8",
                        "keyResult": " Monitor system performance and identify potential areas of concern",
                        "isActive": true
                    },
                    {
                        "krId": "cb140cee-f5d5-4039-8d0c-7878eadc244f",
                        "keyResult": " Develop automated test scenarios to ensure issues are resolved",
                        "isActive": true
                    }
                ],
                "isActive": true
            },
            {
                "objectiveId": "f347a1be-0c2e-4a3c-bca7-81b46e69e833",
                "objective": " Manage software projects",
                "keyResults": [
                    {
                        "krId": "8dce4fe7-0d74-494a-be57-0829b733953a",
                        "keyResult": " Collaborate with stakeholders to define project goals and objectives",
                        "isActive": true
                    },
                    {
                        "krId": "bbcc86a9-ecce-4f28-a3ba-18f81d1d2b42",
                        "keyResult": " Create project plans and timelines to ensure projects are completed on schedule",
                        "isActive": true
                    },
                    {
                        "krId": "792d855e-dd26-4feb-8124-294ff5001b0c",
                        "keyResult": " Monitor progress and provide updates to stakeholders",
                        "isActive": true
                    },
                    {
                        "krId": "780d649d-07d7-4114-a1cd-a137b1063339",
                        "keyResult": " Ensure software solutions meet customer requirements and industry standards",
                        "isActive": true
                    }
                ],
                "isActive": true
            },
            {
                "objectiveId": "47c5e168-6398-47cc-a2f1-b9c83080a488",
                "objective": " Provide technical support",
                "keyResults": [
                    {
                        "krId": "9620135d-34ed-4b76-b784-e44b75477ae4",
                        "keyResult": " Respond to customer inquiries and provide technical support",
                        "isActive": true
                    },
                    {
                        "krId": "27570d80-6b9b-47dc-8c9f-6990d60f209c",
                        "keyResult": " Troubleshoot software issues and provide solutions",
                        "isActive": true
                    },
                    {
                        "krId": "ca549b96-8569-441f-81f8-a427d9f8e46e",
                        "keyResult": " Monitor system performance and identify potential areas of concern",
                        "isActive": true
                    },
                    {
                        "krId": "d1d20a2b-e075-47f5-b09f-cd13cbdbf628",
                        "keyResult": " Create and maintain user documentation to ensure customers are using software correctly",
                        "isActive": true
                    }
                ],
                "isActive": true
            }
        ];
    const handleTabChange = (event: any, newValue: any) => {
        setTabSelected(newValue);
    };
    const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
    const handleCycleChange = (id: any, quarterData: any, year: any) => {
        console.log(id, quarterData, year);
    };
    const handleMainTabChange = (event: any, newValue: Number) => {
        if (Object.keys(okrKrSelectionData).length > 0) {
            setModalProps({
                ...modalProps,
                open: true,
                message: t('unSavedImportAlert'),
                type: 'tab',
                event: { ...event },
                data: newValue,
            });
        } else {
            setMainTabSelected(newValue);

        }
    };
    const handleExpandKr = (e: any, item: any) => {
		let list = Object.assign([], expandedKr);
		const elementIndex = list.indexOf(item.objectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(item.objectiveId);
		}
		setExpandedKr(list);
	};

	const handleOkrToggle = (e: any, item: any, noApi=false) => {
		let list = Object.assign([], okrToggle);
		const elementIndex = list.indexOf(item.objectiveId);
		if (elementIndex !== -1) {
			if(!noApi){
				//removeObjective(item);
			list.splice(elementIndex, 1);
		}
		} else {
			if(!noApi){
				//addObjective(item);
			}
			list.push(item.objectiveId);
		    if( expandedKr.indexOf(item.objectiveId) === -1){
		  
			handleExpandKr(e,item);
		}
		}
		setOkrToggle(list);
	};

	const handleKrToggle = (e: any, item: any,objective: any ) => {
		let list = Object.assign([], krToggle);
		const elementIndex = list.indexOf(item.krId);
		if (elementIndex !== -1) {
			//removeKeyResult(item);
			list.splice(elementIndex, 1);
		} else {
			//addKeyResult(item, objective);
			handleOkrToggle(e,objective,true)
			list.push(item.krId);
		}
		setKrToggle(list);
	};
    function a11yMainProps(index: number) {
        return {
            id: `gen-okr-tabpanel-${index}`,
            'aria-controls': `gen-okr-tabpanel-${index}`,
        };
    }
    return (
        <>
            <Tabs
                className='okr-tabs drawer-tabs copy-okr-tab'
                value={mainTabSelected}
                onChange={handleMainTabChange}
                aria-label='Copy Tabs'
            >
                <Tab label={t('copyOKRs')} value={0} {...a11yMainProps(0)} />
            </Tabs>

            <Box className='drawer-form-fields'>
                <Box className='drawer-input-field'>
                    <Box className='src-okr-head'>
                        <SearchField
                            {...props}
                        // checkSelection={checkSelection}
                        // clearSelection={clearSelection}
                        // currentCycleSelection={currentCycleSelection}
                        // performSearch={performSearch}
                        // searchText={searchText}
                        // setSearchText={setSearchText}
                        />

                        <CycleDropdown
                            allCycleDetails={allCycleDetails}
                            currentCycleId={currentCycleId}
                            currentSelectedCycleYear={currentSelectedCycleYear}
                            cycleDuration={cycleDuration}
                            handleCycleChange={handleCycleChange}
                            selectedCycleDetails={selectedCycleDetails}
                            currentCycleYear={currentCycleYear}
                            isCurrentCycle={isCurrentCycle}
                            isCycleDisable={false}
                            editModee={false}
                            setEditModee={() => { }}
                            resToUseInCalendar={() => { }}
                        />

                    </Box>
                <Box>
                    {objectiveData.map((item: any) => (
                        <Box
                            className={`import-okr-list import-myokr-list ${expandedKr.indexOf(item.objectiveId) !== -1 ? 'expanded-okr' : ''
                                }`}
                        >
                            <Box className='import-obj-row'>
                                <Box className='import-obj-col'>
                                    <Box className='obj-title-section'>
                                        <Box className='import-obj-title'>
                                            <Typography variant='h4'>{item.objective}</Typography>
                                        </Box>
                                        <Box className='import-okr-actions'>
                                            <OKRButton
                                                className={`btn-blue-chip ${expandedKr.indexOf(item.objectiveId) !== -1 ? 'expand' : 'collapse'
                                                    }`}
                                                icon={<RightArrowIcon />}
                                                text={`${item.keyResults.length} ${t('keyResultTab')}`}
                                                handleClick={(e) => handleExpandKr(e, item)}
                                            />
                                        </Box>
                                    </Box>
                                </Box>
                                <Box className='import-obj-progress-col'>
                                    <Box className='link-toggle'>
                                        <Tooltip arrow title={okrToggle.indexOf(item.objectiveId) !== -1 ? 'Remove' : 'Add'}>
                                            <FormControlLabel
                                                control={
                                                    <Switch
                                                        checked={okrToggle.indexOf(item.objectiveId) !== -1}
                                                        onChange={(e) => handleOkrToggle(e, item)}
                                                       // disabled={toggleDisabled}

                                                    />
                                                }
                                                label={''}
                                            />
                                        </Tooltip>
                                    </Box>
                                </Box>
                            </Box>

                            <Collapse
                                className='department-kr-collapsible-content'
                                in={expandedKr.indexOf(item.objectiveId) !== -1}
                                timeout='auto'
                                unmountOnExit
                            >
                                {item.keyResults.map((kr: any, index: any) => (
                                    <Box className='import-kr-list'>
                                        <Box className='import-kr-content'>
                                            <Box className='import-kr-row'>
                                                <Box className='import-kr-col'>
                                                    <Box className='kr-title-section'>
                                                        <Typography>{kr?.keyResult}</Typography>
                                                    </Box>
                                                </Box>
                                                <Box className='import-kr-progress-col'>
                                                    <Box className='link-toggle'>
                                                        <Tooltip arrow title={krToggle.indexOf(kr.krId) !== -1 ? 'Remove' : 'Add'}>
                                                            <FormControlLabel
                                                                control={
                                                                    <Switch
                                                                        checked={krToggle.indexOf(kr.krId) !== -1}
                                                                        onChange={(e) => handleKrToggle(e, kr, item)}
                                                                       // disabled={toggleDisabled}
                                                                    />
                                                                }
                                                                label={''}
                                                            />
                                                        </Tooltip>
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </Box>
                                    </Box>
                                ))}
                            </Collapse>
                        </Box>
                    ))
                    }
                </Box>
                </Box>

            </Box> </>
    );
};
