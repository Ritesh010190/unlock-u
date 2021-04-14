import React from 'react';
import PropTypes from 'prop-types';
import { Box, ButtonGroup, List, ListItem} from '@material-ui/core';
import { AllOkrsIcon, CompactIcon, ExpandIcon, RelaxedIcon, TeamIcon, UltraCompactIcon } from '../../../config/svg/MyGoalSvg';
import { OKRButton } from '../../Common/OKRButton';
  
export const AlignmentMapSecondaryTabs: React.FC<any> = (props) => {
    const { tabValue, handleTabChange } = props;
    
    return (
        <Box className='tabs-secondary' id="secondary-tab">
							 <List className='secondary-filters'>
							      <ListItem className='active'>
								         <OKRButton icon={<RelaxedIcon/>} title={'Relaxed'}></OKRButton>
								  </ListItem>
								  <ListItem>
								         <OKRButton icon={<CompactIcon/>} title={'Compact'}></OKRButton>
								  </ListItem>
								  <ListItem>
								         <OKRButton icon={<UltraCompactIcon/>} title={'Ultra Compact'}></OKRButton>
								  </ListItem> 
								  <ListItem>
								         <OKRButton icon={<ExpandIcon/>} title={'Expand All'}></OKRButton>
								  </ListItem>
                                  <ListItem className='active-color'>

                                  </ListItem>
							 </List>
							 <ButtonGroup className='tab-btn-group' disableElevation variant='contained' color='primary'>
								
									<OKRButton
										key='okrView'
										className='active'
										text='OkR View'
									/>
									<OKRButton
										key='peopleView'
										className=''
										text='People View'
									/>
						
							</ButtonGroup>
						 </Box>
    );
};