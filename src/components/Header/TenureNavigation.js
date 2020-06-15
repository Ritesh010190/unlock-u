import React, { useState } from 'react';
import { MobileStepper, Typography, Button, Drawer, ExpansionPanel, ExpansionPanelSummary, 
    ExpansionPanelDetails, List, ListItem, ListItemText } from '@material-ui/core';
import { LeftArrowIcon, RightArrowIcon } from '../../config/svg/TenureSvg';
import { getTenure } from '../../config/utils';



const TenureStepper = (props) => {

    let currentYear = new Date().getFullYear();
    const tenures = getTenure();

    const [activeStep, setActiveStep] = useState(0);
    const maxSteps = tenures[currentYear].length;
    const theme = '';
    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };
    return (
        <div className="tenure-stepper">
            <Button variant="contained" className="tenure-stepper-text" onClick={props.handleTenureList}>
                { tenures[currentYear][activeStep].label }
            </Button>
            <MobileStepper
                steps={maxSteps}
                position="static"
                variant=""
                activeStep={activeStep}
                nextButton={
                    <Button className="tenure-next" size="small" onClick={handleNext} disabled={activeStep === maxSteps - 1}>
                        {theme.direction === 'rtl' ? <LeftArrowIcon /> : <RightArrowIcon />}
                    </Button>
                }
                backButton={
                    <Button className="tenure-previous" size="small" onClick={handleBack} disabled={activeStep === 0}>
                        {theme.direction === 'rtl' ? <RightArrowIcon /> : <LeftArrowIcon />}
                    </Button>
                }
            />
        </div>
    );
}

export default function TenureNavigation(props) {

    const tenures = getTenure();
    console.log('tenures', tenures);
    const [openTenureList, setOpenTenureList] = useState(false);
    const [expanded, setExpanded] = useState(false);

    const handleTenureList = () => {
        setOpenTenureList(true);
    }
    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };
    const handleDrawerClose = () => {
        setOpenTenureList(false);
    }
    return (
        <div className="tenure-navigation">
            <TenureStepper handleTenureList={handleTenureList} />
            <Drawer
                className="tenure-drawer"
                anchor="top"
                open={openTenureList}
                onEscapeKeyDown={handleDrawerClose}
                onBackdropClick={handleDrawerClose}
            >
                <TenureStepper handleTenureList={handleTenureList} />
                <div className="tenure-list">
                    {
                        tenures && Object.keys(tenures).map((keys, idx) => (
                            <ExpansionPanel expanded={expanded === keys} onChange={handleChange(keys)}>
                                <ExpansionPanelSummary
                                    expandIcon={<RightArrowIcon />}
                                    aria-controls="panel1a-content"
                                    id="panel1a-header"
                                    key={keys}
                                >
                                    <Typography>Year {keys}</Typography>
                                </ExpansionPanelSummary>
                                <ExpansionPanelDetails>
                                    <List component="nav" aria-label="tenure list">
                                    {
                                        tenures[keys].map((quarter, idx) => (
                                            <ListItem button>
                                                <ListItemText primary={quarter.label} />
                                            </ListItem>
                                        ))
                                    }
                                    </List>
                                </ExpansionPanelDetails>
                            </ExpansionPanel>
                        ))
                    }
                </div>
            </Drawer>
        </div>
    );
}
