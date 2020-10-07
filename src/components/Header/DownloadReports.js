import React, {useEffect, useState} from 'react';
import { Link } from 'react-router-dom';
import { MenuItem, MenuList } from '@material-ui/core';
import { JsonToExcel } from 'react-json-excel';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';

export default function DownloadReports(props) {

    let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
    const cycleId = getLocalStorageItem('cycleId') || 0;
    
    useEffect(() => {
        const data = `cycle=${cycleId}&year=${selectedYear}`;
        statusReport(data);
        quarterReport(data);
        progressReport(data);
    }, []);

    const [statusReportData, setStatusReportData] = useState([]);
    const statusReport = async (data) => {
        if (!getLocalStorageItem('fetchStatusReport')){
            let resp = await props.fetchStatusReport(data);
            setLocalStorageItem('fetchStatusReport', JSON.stringify(resp.data.entity));
            setStatusReportData(resp.data.entity);
        } else {
            setStatusReportData(JSON.parse(getLocalStorageItem('fetchStatusReport')));
        }
    }

    const [quarterReportData, setQuarterReportData] = useState([]);
    const quarterReport = async (data) => {
        if (!getLocalStorageItem('fetchQuarterReport')){
            let resp = await props.fetchQuarterReport(data);
            setLocalStorageItem('fetchQuarterReport', JSON.stringify(resp.data.entity));
            setQuarterReportData(resp.data.entity);
        } else {
            setQuarterReportData(JSON.parse(getLocalStorageItem('fetchQuarterReport')));
        }
    }

    const [progressReportData, setProgressReportData] = useState([]);
    const progressReport = async (data) => {
        if (!getLocalStorageItem('fetchProgressReport')){
            let resp = await props.fetchProgressReport(data);
            setLocalStorageItem('fetchProgressReport', JSON.stringify(resp.data.entity));
            setProgressReportData(resp.data.entity)
        } else {
            setProgressReportData(JSON.parse(getLocalStorageItem('fetchProgressReport')));
        }
    }

    const downloadRep = () => {
        return false;
    }
	return (
        <MenuList className='drawer-link-list'>
            <MenuItem className='settings-link'>
                <Link onClick={() => downloadRep()}>
                    {statusReportData && statusReportData.length > 0 && (
                        <JsonToExcel
                            data={statusReportData}
                            className='download-btn'
                            filename='statusReports'
                            fields={{
                                employeeCode: 'Employee ID',
                                firstName: "Employee First Name",
                                lastName: "Employee Last Name",
                                business: "Business",
                                lobName: "LOB Name",
                                division: "Division",
                                roleName: "Role Name",
                                emailId: "Mail Id",
                                status: "Status"
                            }}
                            text='Status Report'
                        />
                    )}
                    
                </Link>
            </MenuItem>
            
            <MenuItem className='settings-link'>
                <Link onClick={() => downloadRep()}>
                    {quarterReportData && quarterReportData.length > 0 && (
                        <JsonToExcel
                            data={quarterReportData}
                            className='download-btn'
                            filename='quarterReports'
                            fields={{
                                employeeCode: 'Employee ID',
                                firstName: "Employee First Name",
                                lastName: "Employee Last Name",
                                objectiveName: "OKR",
                                objectiveDesc: "OKR Description",
                                firstNameRTo: "Reporting To First Name",
                                lastNameRTo: "Reporting To Last Name",
                                cycle: "Cycle",
                                score: "score"
                            }}
                            text='Quarter Report'
                        />
                    )}
                    
                </Link>
            </MenuItem>
            
            <MenuItem className='settings-link'>
                <Link onClick={() => downloadRep()}>
                    {progressReportData && progressReportData.length > 0 && (
                        <JsonToExcel
                            data={progressReportData}
                            className='download-btn'
                            filename='progressReports'
                            fields={{
                                employeCode: 'Employee ID',
                                firstName: "Employee First Name",
                                lastName: "Employee Last Name",
                                lobName: "LOB Name",
                                orgOkrScore: "Organizational Score",
                                privateOkrScore: "Private Score",
                                totalOkrScore: "Score"
                            }}
                            text='Progress Report'
                        />
                    )} 
                    
                </Link>
            </MenuItem>
        </MenuList>
    )
}