import * as React from 'react';
import {
    Drawer,
    Button,
    Box,
    Typography,
    Grid,
    Switch,
    Tooltip,
    TextField,
    FormControl,
    InputLabel,
    Tabs, 
    Tab,
} from '@material-ui/core';
import Select from 'react-select';

// interface AddUserDrawerProps {
//     handleDrawerClose?: (event: any) => void;
//     handleSaveClick?: (event: any) => void;
//     handleCancelClick?: (event: any) => void;
//     handleSearchTextBox?: (event: any) => void;
//     handleAddUserNextClick?: (event: any) => void;
//     searchTxt?: string;
//     t?: any;
//     userList?: [],
// }

const AddUserDrawer: React.FC<any> = (props) => {
    const {
        handleSearchTextBox,
        searchTxt,
        employeeList,
        handleAddUserNextClick,
        userList,
        t,
        selectedUserList,
        handleDeleteUser,
    } = props;

    return (
        <React.Fragment>
            <Tabs className='admin-tabs' value={0} aria-label='Admin Tabs'>
				<Tab label={t('roleDetail')} value={0} />
			</Tabs>
            <Box className='users-fields' style={{ minHeight: 400 }}>
                <FormControl variant='outlined' style={{ width: '100%' }}>
                    <InputLabel id='add-user-label'>{t('addUsers')}</InputLabel>
                    <Select
                        isMulti
                        closeMenuOnSelect={false}
                        options={userList}
                        value={employeeList}
                        placeholder={t('selectFromList')}
                        onChange={props.onSelectEmployee}
                    />
                </FormControl>

                <Button onClick={handleAddUserNextClick}>Next</Button>

                <Box className='usersList'>
                    <Box className='userCount'>{selectedUserList?.length > 0 && `(${selectedUserList.length} Users)`}</Box>

                    {selectedUserList?.length > 0 &&
                        selectedUserList.map((item: any, index: number) => (
                            <Box display='flex' key={index}>
                                <Box>{item?.label}</Box>
                                <Button onClick={(e) => handleDeleteUser(e, index)}>Delete</Button>
                            </Box>
                        ))}
                </Box>
            </Box>
        </React.Fragment>
    );
};

export default AddUserDrawer;
