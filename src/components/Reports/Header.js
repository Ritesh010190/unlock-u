import React, { Fragment, useRef } from "react";
import { Link, Typography, Button } from "@material-ui/core";
import { DownloadIcon, AddIconWhite } from "../../config/svg/MyGoalSvg";

const Header = (props) => {
  const { listOkrResult } = props;
  const anchorRef = useRef(null);

  return (
    <div className="global-head-info">
      <Fragment>
        <div className="global-head-title">
          <Typography variant="h2">Reports</Typography>
        </div>
        <div className="global-head-link">
          <Link onClick={props.expandAllObjective}>
            <DownloadIcon />
          </Link>
          <Button
            aria-describedby={"Add Reports"}
            className={"add-btn"}
            color="primary"
            ref={anchorRef}
            onClick={() => {}}
          >
            <AddIconWhite />
          </Button>
        </div>
      </Fragment>
    </div>
  );
};

export default Header;
