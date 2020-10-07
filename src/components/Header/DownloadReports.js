import React, {useEffect} from 'react';
import { Link } from 'react-router-dom';
import { MenuItem, MenuList } from '@material-ui/core';
import { JsonToExcel } from 'react-json-excel';
import { getQuarterStartEnd } from '../../config/utils';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';

export default function DownloadReports(props) {
    
    console.log(props)
    let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
    const cycleId = getLocalStorageItem('currentCycleId') || 0;
    
    useEffect(() => {
        const data = `cycle=${cycleId}&year=${selectedYear}`;
        statusReport(data);
        quarterReport(data);
        progressReport(data);
    }, []);

    const statusReport = async (data) => {
        let resp = await props.fetchStatusReport(data);
        setLocalStorageItem('fetchStatusReport', resp);
    }
    const quarterReport = async (data) => {
        let resp = await props.fetchQuarterReport(data);
        setLocalStorageItem('fetchQuarterReport', resp);
    }
    const progressReport = async (data) => {
        let resp = await props.fetchProgressReport(data);
        setLocalStorageItem('fetchProgressReport', resp);
    }

    const downloadRep = () => {
        return false;
    }
	return (
        <MenuList className='drawer-link-list'>
            <MenuItem className='settings-link'>
                <Link onClick={() => downloadRep()}>
                    {/* {userList && userList.length > 0 && ( */}
                        <JsonToExcel
                            data={[]}
                            className='download-btn'
                            filename='reports'
                            fields={{}}
                            text='Download'
                        />
                    {/* )} */}
                    
                </Link>
            </MenuItem>
            
            <MenuItem className='settings-link'>
                <Link onClick={() => downloadRep()}>
                    {/* {userList && userList.length > 0 && ( */}
                        <JsonToExcel
                            data={[]}
                            className='download-btn'
                            filename='reports'
                            fields={{}}
                            text='Download'
                        />
                    {/* )} */}
                    
                </Link>
            </MenuItem>
            
            <MenuItem className='settings-link'>
                <Link onClick={() => downloadRep()}>
                    {/* {userList && userList.length > 0 && ( */}
                        <JsonToExcel
                            data={[]}
                            className='download-btn'
                            filename='reports'
                            fields={{}}
                            text='Download'
                        />
                    {/* )} */}
                    
                </Link>
            </MenuItem>
        </MenuList>
    )
}