import React, { useState, Fragment } from 'react';
import { ClickAwayListener, MobileStepper, Typography, Button, Drawer, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, List, ListItem, ListItemText } from '@material-ui/core';
import { LeftArrowIcon, RightArrowIcon, ExpandLessIcon } from '../../config/svg/TenureSvg';

const tenureSteps = [
    {
        label: 'Q1 2020',
    },
    {
        label: 'Q2 2020',
    },
    {
        label: 'Q3 2020',
    },
    {
        label: 'Q4 2020',
    },
];

const TenureStepper = (props) => {

    const [activeStep, setActiveStep] = useState(0);
    const maxSteps = tenureSteps.length;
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
                {tenureSteps[activeStep].label}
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
                    <ExpansionPanel expanded={expanded === 'panel1'} onChange={handleChange('panel1')}>
                        <ExpansionPanelSummary
                            expandIcon={<RightArrowIcon />}
                            aria-controls="panel1a-content"
                            id="panel1a-header"
                        >
                            <Typography>Year 2020</Typography>
                        </ExpansionPanelSummary>
                        <ExpansionPanelDetails>
                            <List component="nav" aria-label="tenure list">
                                <ListItem button>
                                    <ListItemText primary="Q4 2020" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q3 2020" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q2 2020" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q1 2020" />
                                </ListItem>
                            </List>
                        </ExpansionPanelDetails>
                    </ExpansionPanel>
                    <ExpansionPanel expanded={expanded === 'panel2'} onChange={handleChange('panel2')}>
                        <ExpansionPanelSummary
                            expandIcon={<RightArrowIcon />}
                            aria-controls="panel2a-content"
                            id="panel2a-header">
                            <Typography>Year 2019</Typography>
                        </ExpansionPanelSummary>
                        <ExpansionPanelDetails>
                            <List component="nav" aria-label="tenure list">
                                <ListItem button>
                                    <ListItemText primary="Q4 2019" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q3 2019" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q2 2019" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q1 2019" />
                                </ListItem>
                            </List>
                        </ExpansionPanelDetails>
                    </ExpansionPanel>
                    <ExpansionPanel expanded={expanded === 'panel3'} onChange={handleChange('panel3')}>
                        <ExpansionPanelSummary
                            expandIcon={<RightArrowIcon />}
                            aria-controls="panel3a-content"
                            id="panel3a-header"
                        >
                            <Typography>Year 2018</Typography>
                        </ExpansionPanelSummary>
                        <ExpansionPanelDetails>
                            <List component="nav" aria-label="tenure list">
                                <ListItem button>
                                    <ListItemText primary="Q4 2018" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q3 2018" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q2 2018" />
                                </ListItem>
                                <ListItem button>
                                    <ListItemText primary="Q1 2018" />
                                </ListItem>
                            </List>
                        </ExpansionPanelDetails>
                    </ExpansionPanel>
                </div>
            </Drawer>
        </div>
    );
}
