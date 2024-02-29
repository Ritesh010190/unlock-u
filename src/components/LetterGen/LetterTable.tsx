import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getGeneratedLetter, getUploadedLetterInformationByParameters, getPreviewLetter } from '../../action/common';
import { Enums } from '../../config/enums';
import { saveAs } from 'file-saver';

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, FormControlLabel, Checkbox, Box, Typography, List, ListItem, Tooltip, Avatar } from '@material-ui/core';
import { BorderCheckboxIcon, CheckedIcon, LeaderIcon, UnCheckedIcon } from '../../config/svg/formElementIcons';
import { AssessedIcon, DownloadIcon, SortingIcon, TickIcon, InviteUserIcon } from '../../config/svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, LetterIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';


const LetterTable = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  interface employee {
    id: number;
    name: string;
    isChecked: boolean;
    uploadedDate: string;
    typeOfLetter: string;
    refId: string;
    action: JSX.Element;
  }

  const [employees, setEmployees] = useState<employee[]>([]);

  const handleLetterGenerate = async () => {
    try {
      let response: any = {};
      let data = {
        templateId: 1,
        columnDataMappingId: 0
      };
      response = await dispatch(getGeneratedLetter(data));
      if (response.status === Enums.STATUS_SUCCESS) {
        console.log(response.date);
      }
    } catch (error) {
      console.error('Failed to fetch data for template ID:', error);
    }

  };

  const handlePreviewLetter = async (letterInformationId: any, templateName: any) => {
    try {
      let response: any = {};
      let data = {
        letterInformationId: letterInformationId
      };
      response = await dispatch(getPreviewLetter(data));
      if (response.status === Enums.STATUS_SUCCESS) {
        if (response.data.filePath) {
          saveAs(response.data.filePath, templateName + ".pdf");
        } else {
          console.error('File URL not found');
        }
      }
    } catch (error) {
      console.error('Error downloading file:', error);
    }

  };

  const handleUserData = async (templateId: number, year: number) => {
    try {
      let response: any = {};
      response = await dispatch(getUploadedLetterInformationByParameters({ templateId, year }));
      if (response.status === Enums.STATUS_SUCCESS) {
        console.log(response.data);
        const formattedData = response.data.map((emp: any) => ({
          id: emp.employeeCode,
          name: emp.empName,
          isChecked: false,
          uploadedDate: emp.uploadedDate,
          typeOfLetter: emp.templateName,
          refId: emp.referenceNumber,
          action: (
            <Box className="cell-wrap">
              <OKRButton className={`icon-btn ${!emp.isLetterGenerated ? "disabled" : ""}`} icon={<DownloadIcon />} title={t('download')} handleClick={!emp.isLetterGenerated ? undefined : () => handlePreviewLetter(emp.letterInformationId, emp.templateName)} />
              <OKRButton className={`icon-btn ${emp.isLetterGenerated ? "disabled" : ""}`} icon={<LetterIcon />} title={t('letterGen')} handleClick={emp.isLetterGenerated ? undefined : () => handleLetterGenerate()} />
              <OKRButton className={`icon-btn ${!emp.isLetterGenerated ? "disabled" : ""}`} icon={<InviteUserIcon />} title={t('sendEmail')} />
              <OKRButton className="icon-btn" icon={<DeleteIcon />} title={t('delete')} />
            </Box>
          )
        }));
        const initialCheckedCount = userData.filter((user) => user.isChecked).length;
        setCheckedCount(initialCheckedCount);
        setEmployees(formattedData);
      }
    } catch (error) {
      console.error('Failed to fetch data for template ID:', error);
    }
  };


  useEffect(() => {
    handleUserData(2, 2024);
  }, []);

  const userData = [
    {
      id: 14743, name: 'Priti Tripathi', isChecked: false, uploadedDate: '02/08/2023', typeOfLetter: 'Salary Revision', refId: 'COMP/SRL/21/0666', action:
        <Box className='cell-wrap'>
          <OKRButton
            className='icon-btn'
            icon={<DownloadIcon />}
            title={t('download')}
          />
          <OKRButton
            className='icon-btn'
            icon={<LetterIcon />}
            title={t('letterGen')}
            handleClick={handleLetterGenerate}
          />
          <OKRButton
            className='icon-btn'
            icon={<InviteUserIcon />}
            title={t('sendEmail')}
          />
          <OKRButton
            className='icon-btn'
            icon={<DeleteIcon />}
            title={t('delete')}
          />
        </Box>
    },
    {
      id: 12560, name: 'Puneet Arora', isChecked: false, uploadedDate: '02/08/2023', typeOfLetter: 'Promotion', refId: 'COMP/SRL/21/0666', action:
        <Box className='cell-wrap'>
          <OKRButton
            className='icon-btn'
            icon={<DownloadIcon />}
            title={t('download')}
          />
          <OKRButton
            className='icon-btn'
            icon={<LetterIcon />}
            title={t('letterGen')}
          />
          <OKRButton
            className='icon-btn'
            icon={<InviteUserIcon />}
            title={t('sendEmail')}
          />
          <OKRButton
            className='icon-btn'
            icon={<DeleteIcon />}
            title={t('delete')}
          />
        </Box>
    },
    {
      id: 13642, name: 'Shiv Kushwaha', isChecked: false, uploadedDate: '02/08/2023', typeOfLetter: 'Salary Revision', refId: 'COMP/SRL/21/0666', action:
        <Box className='cell-wrap'>
          <OKRButton
            className='icon-btn'
            icon={<DownloadIcon />}
            title={t('download')}
          />
          <OKRButton
            className='icon-btn'
            icon={<LetterIcon />}
            title={t('letterGen')}
          />
          <OKRButton
            className='icon-btn'
            icon={<InviteUserIcon />}
            title={t('sendEmail')}
          />
          <OKRButton
            className='icon-btn'
            icon={<DeleteIcon />}
            title={t('delete')}
          />
        </Box>
    },
    {
      id: 15649, name: 'Suchismita Pramanik', isChecked: false, uploadedDate: '02/08/2022', typeOfLetter: 'Promotion', refId: 'COMP/SRL/21/0666', action:
        <Box className='cell-wrap'>
          <OKRButton
            className='icon-btn'
            icon={<DownloadIcon />}
            title={t('download')}
          />
          <OKRButton
            className='icon-btn'
            icon={<LetterIcon />}
            title={t('letterGen')}
          />
          <OKRButton
            className='icon-btn'
            icon={<InviteUserIcon />}
            title={t('sendEmail')}
          />
          <OKRButton
            className='icon-btn'
            icon={<DeleteIcon />}
            title={t('delete')}
          />
        </Box>
    },
    {
      id: 12632, name: 'Geeta Maurya', isChecked: false, uploadedDate: '02/08/2022', typeOfLetter: 'Promotion', refId: 'COMP/SRL/21/0666', action: <Box className='cell-wrap'>
        <OKRButton
          className='icon-btn'
          icon={<DownloadIcon />}
          title={t('download')}
        />
        <OKRButton
          className='icon-btn'
          icon={<LetterIcon />}
          title={t('letterGen')}
        />
        <OKRButton
          className='icon-btn'
          icon={<InviteUserIcon />}
          title={t('sendEmail')}
        />
        <OKRButton
          className='icon-btn'
          icon={<DeleteIcon />}
          title={t('delete')}
        />
      </Box>
    },
    {
      id: 13699, name: 'Bobby Bhola', isChecked: false, uploadedDate: '02/08/2022', typeOfLetter: 'Promotion', refId: 'COMP/SRL/21/0666', action: <Box className='cell-wrap'>
        <OKRButton
          className='icon-btn'
          icon={<DownloadIcon />}
          title={t('download')}
        />
        <OKRButton
          className='icon-btn'
          icon={<LetterIcon />}
          title={t('letterGen')}
        />
        <OKRButton
          className='icon-btn'
          icon={<InviteUserIcon />}
          title={t('sendEmail')}
        />
        <OKRButton
          className='icon-btn'
          icon={<DeleteIcon />}
          title={t('delete')}
        />
      </Box>
    },
    {
      id: 13609, name: 'Ritesh', isChecked: false, uploadedDate: '02/08/2022', typeOfLetter: 'Promotion', refId: 'COMP/SRL/21/0666', action: <Box className='cell-wrap'>
        <OKRButton
          className='icon-btn'
          icon={<DownloadIcon />}
          title={t('download')}
        />
        <OKRButton
          className='icon-btn'
          icon={<LetterIcon />}
          title={t('letterGen')}
        />
        <OKRButton
          className='icon-btn'
          icon={<InviteUserIcon />}
          title={t('sendEmail')}
        />
        <OKRButton
          className='icon-btn'
          icon={<DeleteIcon />}
          title={t('delete')}
        />
      </Box>
    },
  ];


  interface User {
    id: number;
    name: string;
    isChecked: boolean;
    uploadedDate: string;
    typeOfLetter: string;
    refId: string;
    action: JSX.Element;
  }

  const [users, setUsers] = useState<User[]>([]);
  const [checkedCount, setCheckedCount] = useState(0);

  useEffect(() => {
    const initialCheckedCount = userData.filter((user) => user.isChecked).length;
    setCheckedCount(initialCheckedCount);
    setUsers(userData);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    if (name === "allSelect") {
      let tempUser = employees.map((user) => {
        return { ...user, isChecked: checked };
      });
      setEmployees(tempUser);
      setCheckedCount(tempUser.filter((user) => user.isChecked).length);
    } else {
      let tempUser = employees.map((user) =>
        user.name === name ? { ...user, isChecked: checked } : user
      );
      setEmployees(tempUser);
      setCheckedCount(tempUser.filter((user) => user.isChecked).length);
    }
  };


  return (

    <>
      <TableContainer className='team-assessment-listing my-team-assessment-listing'>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <Box className='cell-wrap'>
                  <FormControlLabel value='end' control={
                    <Checkbox
                      color='primary'
                      name="allSelect"
                      checked={!employees.some((employee) => employee?.isChecked !== true)}
                      onChange={handleChange}
                      icon={<BorderCheckboxIcon />}
                      checkedIcon={<CheckedIcon />}
                      indeterminateIcon={<UnCheckedIcon />}
                    />}
                    label='' labelPlacement='end' />
                  <Typography
                    variant='body2'
                    id={'sort-name'}
                    className='sort-title'
                  >
                    <span className='sortable-label'>
                      <span className='txt-wrap'>{t('nameLabel')}</span> <SortingIcon />
                    </span>
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box className='cell-wrap'>
                  <Typography
                    variant='body2'
                    id={'sort-name'}
                    className='sort-title'
                  >
                    <span className='sortable-label'>
                      <span className='txt-wrap'>{t('empId')}</span> <SortingIcon />
                    </span>
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box className='cell-wrap'>
                  <Typography
                    variant='body2'
                    id={'sort-name'}
                    className='sort-title'
                  >
                    <span className='sortable-label'>
                      <span className='txt-wrap'>{t('uploadedDate')}</span> <SortingIcon />
                    </span>
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box className='cell-wrap'>
                  <Typography
                    variant='body2'
                    id={'sort-name'}
                    className='sort-title'
                  >
                    <span className='sortable-label'>
                      <span className='txt-wrap'>{t('typeOfLetter')}</span> <SortingIcon />
                    </span>
                  </Typography>
                </Box>
              </TableCell>
              <TableCell>
                <Box className='cell-wrap'>
                  <Typography
                    variant='body2'
                    id={'sort-name'}
                    className='sort-title'
                  >
                    <span className='sortable-label'>
                      <span className='txt-wrap'>{t('refId')}</span> <SortingIcon />
                    </span>
                  </Typography>
                </Box>
              </TableCell>
              <TableCell align="right">
                <Box className='cell-wrap'><span className='txt-wrap'>Action</span></Box>
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((employee, index) => (
              <TableRow key={employee.id} className='team-assessment-row'>
                <TableCell>
                  <Box className='cell-wrap'>
                    <FormControlLabel value='end' control={
                      <Checkbox
                        color='primary'
                        name={employee.name}
                        checked={employee?.isChecked || false}
                        onChange={handleChange}
                        icon={<BorderCheckboxIcon />}
                        checkedIcon={<CheckedIcon />}
                        indeterminateIcon={<UnCheckedIcon />}
                      />
                    }
                      label=''
                      labelPlacement='end'
                    />
                    <Box className='user-info'>
                      <Box className='user-img'>
                        <Avatar />
                      </Box>
                      <Box className='user-info-details'>

                        <Tooltip title={employee.name} arrow>
                          <Typography variant='h4' className='font-weight-normal'>
                            {(employee.name).substring(0, 12)}
                            ...
                          </Typography>
                        </Tooltip>
                      </Box>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell><Box className='cell-wrap'>{employee.id}</Box></TableCell>
                <TableCell><Box className='cell-wrap'>{employee.uploadedDate}</Box></TableCell>
                <TableCell><Box className='cell-wrap'>{employee.typeOfLetter}</Box></TableCell>
                <TableCell><Box className='cell-wrap'>{employee.refId}</Box></TableCell>
                <TableCell align="right"><Box className='cell-wrap'>{employee.action}</Box></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>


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
                />
              </ListItem>
              <ListItem>
                <OKRButton
                  icon={<DownloadIcon />}
                  title={t('download')}
                  className='action-btn'
                />
              </ListItem>
              <ListItem>
                <OKRButton
                  icon={<DeleteIcon />}
                  title={t('delete')}
                  className='action-btn'
                />
              </ListItem>
            </List>
          </Box>
        </Box>
      )}

    </>
  )
}

export default LetterTable;