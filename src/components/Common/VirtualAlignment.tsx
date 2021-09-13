import { Box, List, ListItem, Typography, Avatar } from '@material-ui/core';
import * as React from 'react';
import { OKRButton } from './OKRButton';
import _ from 'lodash';
import { getMonthDate } from '../../config/utils';

export const VirtualAlignment: React.FC<any> = (props) => {
    const { virtualAlignmentList, t, okr, sortVirtualAlignmentList, sortingColumn, sortOrder } = props;

    return (
        <Box className='vitualAlignment'>
            <Box className='objectiveName'>
                <Typography>Looks like we got some work to do, so let’s get cracking</Typography>
                <Box className='tags'>
                    <OKRButton
                        className='button-gray-kr'
                        text={'Key Result'}
                    />
                    <OKRButton
                        className='button-gray-kr'
                        text={'Team Tag'}
                    />
                </Box>
            </Box>

            <Box className='alignmentListWrapper'>
                <Box className='tableHeader user-listing-head'>
                    <List component='ul'>
                        <ListItem className='user-col4'>
                            <Typography
                                variant='body2'
                                className={sortingColumn === 'firstName' ? `sortTitle ${sortOrder}` : 'sortTitle asc'}
                                onClick={(e) => sortVirtualAlignmentList(e, 'firstName')}
                                >
                                Name
                            </Typography>
                        </ListItem>
                        <ListItem className='user-col6'>
                            <Typography
                                variant='body2'
                                onClick={(e) => sortVirtualAlignmentList(e, 'designation')}>
                                <span className='sortable-label'>
                                    <span className='txt-wrap'>{t('Objective')}</span>
                                </span>
                            </Typography>
                        </ListItem>
                        <ListItem className='user-col2'>
                            <Typography
                                variant='body2'
                                onClick={(e) => sortVirtualAlignmentList(e, 'dueDate')}>
                                Due Date
                            </Typography>
                        </ListItem>
                    </List>
                </Box>
                <Box className='alignmentList user-listing-area'>
                    {virtualAlignmentList?.length && virtualAlignmentList.map((item:any, index:number) => (
                        <Box className='user-listing-content'>
                            <List component='ul'>
                                <ListItem className='user-col4'>
                                    <div className='user-details'>
                                        {/* {item.imagePath && */}
                                            <Avatar src={item.imagePath} />
                                        {/* } */}
                                        <div className='user-details-content'>
                                            <Typography variant='h4'>{item.firstName} {item.lastName}</Typography>
                                            <Typography variant='body2'>{item.designation}</Typography>
                                        </div>
                                    </div>
                                </ListItem>
                                <ListItem className='user-col6'>
                                    {item.objectiveName}
                                </ListItem>
                                <ListItem className='user-col2'>
                                    <div>
                                        <div className='calender-date'>{getMonthDate(item.dueDate)}</div>
                                        <Typography variant='body2'>{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}</Typography>
                                    </div>
                                </ListItem>
                            </List>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    )
}