import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { getGeneratedLetter } from '../../action/common';
import { Enums } from '../../config/enums';

import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, FormControlLabel, Checkbox, Box, Typography, List, ListItem, Tooltip, Avatar } from '@material-ui/core';
import { BorderCheckboxIcon, CheckedIcon, LeaderIcon, UnCheckedIcon } from '../../config/svg/formElementIcons';
import { AssessedIcon, DownloadIcon, SortingIcon, TickIcon, InviteUserIcon } from '../../config/svg/CommonSvgIcon';
import { useTranslation } from 'react-i18next';
import { DeleteIcon, LetterIcon } from '../../config/svg/CommonSvg';
import { OKRButton } from '../Common/OKRButton';


const LetterTable = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const handleLetterGenerate = async () => {
    try {
      let response: any = {};
      let data = {
        templateId: 1,
        columnDataMappingId:0
      };
      response = await dispatch(getGeneratedLetter(data));
      if (response.status === Enums.STATUS_SUCCESS) {
        console.log(response);
      }
    } catch (error) {
      console.error('Failed to fetch data for template ID:', error);
    }

  };
  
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
      let tempUser = users.map((user) => {
        return { ...user, isChecked: checked };
      });
      setUsers(tempUser);
      setCheckedCount(tempUser.filter((user) => user.isChecked).length);
    } else {
      let tempUser = users.map((user) =>
        user.name === name ? { ...user, isChecked: checked } : user
      );
      setUsers(tempUser);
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
                      checked={!users.some((user) => user?.isChecked !== true)}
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
            {users.map((user, index) => (
              <TableRow key={user.id} className='team-assessment-row'>
                <TableCell>
                  <Box className='cell-wrap'>
                    <FormControlLabel value='end' control={
                      <Checkbox
                        color='primary'
                        name={user.name}
                        checked={user?.isChecked || false}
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

                        <Tooltip title={user.name} arrow>
                          <Typography variant='h4' className='font-weight-normal'>
                            {(user.name).substring(0, 12)}
                            ...
                          </Typography>
                        </Tooltip>
                      </Box>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell><Box className='cell-wrap'>{user.id}</Box></TableCell>
                <TableCell><Box className='cell-wrap'>{user.uploadedDate}</Box></TableCell>
                <TableCell><Box className='cell-wrap'>{user.typeOfLetter}</Box></TableCell>
                <TableCell><Box className='cell-wrap'>{user.refId}</Box></TableCell>
                <TableCell align="right"><Box className='cell-wrap'>{user.action}</Box></TableCell>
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