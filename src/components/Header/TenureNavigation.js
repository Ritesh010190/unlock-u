import React, { useState } from 'react';
import { Typography, Button, Drawer, ExpansionPanel, ExpansionPanelSummary, ExpansionPanelDetails, List, ListItem, ListItemText } from '@material-ui/core';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';

export default function TenureNavigation() {
    const [openTenureList, setOpenTenureList] = useState(false);

    const handleTenureList = () => {
        setOpenTenureList(true); 
    }

    return (
        <div className="tenure-navigation">
            <Button variant="contained" onClick={handleTenureList}>Q2 2020</Button>
            <Drawer
                className="tenure-drawer"
                anchor="top"
                open={openTenureList}
            >
                <Button variant="contained" onClick={handleTenureList}>Q2 2020</Button>
                <div className="tenure-list">
                    <ExpansionPanel>
                        <ExpansionPanelSummary
                            expandIcon={<ExpandMoreIcon />}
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
                    <ExpansionPanel>
                        <ExpansionPanelSummary
                            expandIcon={<ExpandMoreIcon />}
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
                    <ExpansionPanel>
                        <ExpansionPanelSummary
                            expandIcon={<ExpandMoreIcon />}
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
