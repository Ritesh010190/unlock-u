import React, { useState, ChangeEvent, MouseEvent } from 'react';
import {
  Box,
  FormControl,
  FormControlLabel,
  Checkbox,
  Typography,
  Avatar,
  Chip,
  Button,
  ListItem,
  List,
  ListItemAvatar,
  ListItemText,
  TablePagination,
  TextField,
  InputAdornment,
} from '@material-ui/core';
import { OKRButton } from '../Common/OKRButton';
import {
  UnLockIcon,
  LockIcon,
  SortingIcon,
  EditIcon,
  DeleteIcon,
  EditUserIcon,
  SearchIcon,
  CrossIcon,
  StarIcon,
  InviteUserIcon,
} from '../../config/svg/CommonSvgIcon';

import { PopperMenu } from '../Admin/CommonComponent/PopperMenu';
import { checkPermission } from '../../config/rolePermission';
import { BulkUserEdit } from '../Admin/User/BulkUserEdit';

interface LetterTableProps { }

const LetterTable: React.FC<LetterTableProps> = (props: any) => {
  const [checked, setChecked] = useState<number[]>([0]);
  const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
  const [page, setPage] = React.useState(2);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);

  const handleToggle = (value: number) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };


  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };



  return (
    <>
      <Box className='admin-tabpanel-inner'>
        <Box className='admin-tabpanel-head'>
          <Box className='admin-tabpanel-head-left'></Box>
          <Box className='admin-tabpanel-head-right'>
            <TablePagination
              component='div'
              className='user-list-pagination'
              count={100}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />


          </Box>
        </Box>


        {/* <BulkUserEdit {...props} checkedUser={checkedUser} resetListing={resetListing} /> */}


        <Box className='okr-list-panel-head letter-list-panel-head'>
          <List component='ul'>
            <ListItem className='letter-col1'>
              <FormControlLabel value='end' control={<Checkbox color='primary' />} label='' labelPlacement='end' />
              <Typography className='txt-wrap'>Name</Typography>
            </ListItem>

            <ListItem className='letter-col2'>
              <Typography variant='h4' className='txt-wrap'>
                Emp ID
              </Typography>
            </ListItem>

            <ListItem className='letter-col3'>
              <Typography variant='h4' className='txt-wrap'>
                Letter Generated
              </Typography>
            </ListItem>
          </List>
        </Box>

        <Box className='letter-listing-area user-listing-area'>
          <Box className='letter-listing-content user-listing-content'>
            <List component='ul'>
              <ListItem className='letter-col1'>
                <Box className='letter-col1-left'>
                  <FormControlLabel value='end' control={
                    <Checkbox color='primary'  />
                  }
                    label='' labelPlacement='end'
                  />

                  <Box className='letter-info'>
                    <Box className='user-img'>
                      <Avatar></Avatar>
                    </Box>
                    <Box className='user-info-details'>
                      <Typography variant='h4'>Priti Tripathi</Typography>
                      <Typography variant='subtitle2'>Sr. UI Developer</Typography>
                      <Typography className='subtitle3'>priti@infoprolearning.com</Typography>
                    </Box>
                  </Box>
                </Box>

                <Box className='letter-actions'>
                  <OKRButton className='user-edit-icon' icon={<EditIcon />} title='Preview' id='1' />
                  <PopperMenu
                    className={'user-menu-btn'}
                    includeKebabMenu={true}
                    menuClicked={popperMenuClicked}
                    setPopperMenuClicked={setPopperMenuClicked}
                  >
                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <EditUserIcon />
                      </ListItemAvatar>
                      <ListItemText primary='Generate Letter' />
                    </ListItem>

                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <InviteUserIcon />
                      </ListItemAvatar>

                      <ListItemText primary='Send Email' />
                    </ListItem>

                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <DeleteIcon />
                      </ListItemAvatar>
                      <ListItemText primary='Delete' />
                    </ListItem>
                  </PopperMenu>
                </Box>
              </ListItem>

              <ListItem className='letter-col2'>
                <Box>
                  <Typography variant='h4'>14743</Typography>
                </Box>
              </ListItem>

              <ListItem className='letter-col3'>

                <Chip size='small' label='Promotion Letter' />
                <Chip size='small' label='Salary Revision Letter' />
              </ListItem>
            </List>
          </Box>

          <Box className='letter-listing-content user-listing-content'>
            <List component='ul'>
              <ListItem className='letter-col1'>
                <Box className='letter-col1-left'>
                  <FormControlLabel value='end' control={<Checkbox color='primary' />} label='' labelPlacement='end' />

                  <Box className='letter-info'>
                    <Box className='user-img'>
                      <Avatar></Avatar>
                    </Box>
                    <Box className='user-info-details'>
                      <Typography variant='h4'>Priti Tripathi</Typography>
                      <Typography variant='subtitle2'>Sr. UI Developer</Typography>
                      <Typography className='subtitle3'>priti@infoprolearning.com</Typography>
                    </Box>
                  </Box>
                </Box>

                <Box className='letter-actions'>
                  <OKRButton className='user-edit-icon' icon={<EditIcon />} title='Preview' id='1' />
                  <PopperMenu
                    className={'user-menu-btn'}
                    includeKebabMenu={true}
                    menuClicked={popperMenuClicked}
                    setPopperMenuClicked={setPopperMenuClicked}
                  >
                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <EditUserIcon />
                      </ListItemAvatar>
                      <ListItemText primary='Generate Letter' />
                    </ListItem>

                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <InviteUserIcon />
                      </ListItemAvatar>

                      <ListItemText primary='Send Email' />
                    </ListItem>

                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <DeleteIcon />
                      </ListItemAvatar>
                      <ListItemText primary='Delete' />
                    </ListItem>
                  </PopperMenu>
                </Box>
              </ListItem>

              <ListItem className='letter-col2'>
                <Box>
                  <Typography variant='h4'>14743</Typography>
                </Box>
              </ListItem>

              <ListItem className='letter-col3'>
                <Chip size='small' label='Promotion Letter' />
                <Chip size='small' label='Salary Revision Letter' />
              </ListItem>
            </List>
          </Box>

          <Box className='letter-listing-content user-listing-content'>
            <List component='ul'>
              <ListItem className='letter-col1'>
                <Box className='letter-col1-left'>
                  <FormControlLabel value='end' control={<Checkbox color='primary' />} label='' labelPlacement='end' />

                  <Box className='letter-info'>
                    <Box className='user-img'>
                      <Avatar></Avatar>
                    </Box>
                    <Box className='user-info-details'>
                      <Typography variant='h4'>Priti Tripathi</Typography>
                      <Typography variant='subtitle2'>Sr. UI Developer</Typography>
                      <Typography className='subtitle3'>priti@infoprolearning.com</Typography>
                    </Box>
                  </Box>
                </Box>

                <Box className='letter-actions'>
                  <OKRButton className='user-edit-icon' icon={<EditIcon />} title='Preview' id='1' />
                  <PopperMenu
                    className={'user-menu-btn'}
                    includeKebabMenu={true}
                    menuClicked={popperMenuClicked}
                    setPopperMenuClicked={setPopperMenuClicked}
                  >
                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <EditUserIcon />
                      </ListItemAvatar>
                      <ListItemText primary='Generate Letter' />
                    </ListItem>

                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <InviteUserIcon />
                      </ListItemAvatar>

                      <ListItemText primary='Send Email' />
                    </ListItem>

                    <ListItem
                      onClick={(e) => {
                        setPopperMenuClicked(!popperMenuClicked);
                      }}
                    >
                      <ListItemAvatar>
                        <DeleteIcon />
                      </ListItemAvatar>
                      <ListItemText primary='Delete' />
                    </ListItem>
                  </PopperMenu>
                </Box>
              </ListItem>

              <ListItem className='letter-col2'>
                <Box>
                  <Typography variant='h4'>14743</Typography>
                </Box>
              </ListItem>

              <ListItem className='letter-col3'>
                <Chip size='small' label='Promotion Letter' />
                <Chip size='small' label='Salary Revision Letter' />
              </ListItem>
            </List>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default LetterTable;
