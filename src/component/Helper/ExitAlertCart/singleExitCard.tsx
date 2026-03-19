import React, { ReactElement } from "react";
import "./ExitCart.css";

interface Props {
  closeCard: () => void;
  msgOne: string;
  msgTwo: string;
  msgThree: string;
  styleHeights?: {
    container?: string,
    topContainer?: string,
    topContainerChild?: string,
    bottomContainer?: string
  },
  containerStyle?: object,
  topContainerStyle?: object,
  topContainerChildStyle?: object,
  bottomContainerStyle?: object,
  Children?:ReactElement
}

const SingleExitCard = ({ closeCard, msgOne, msgTwo, msgThree, styleHeights = {},
  containerStyle = {},
  topContainerStyle = {},
  topContainerChildStyle = {},
  bottomContainerStyle = {},Children }: Props) => {
  const {
    container = '510px',
    topContainer = "375px",
    topContainerChild = '367px',
    bottomContainer = "125px"
  } = styleHeights;
  const containerHeight = {
    height: container,
  }
  const tobContainerParentDiv = {
    height: topContainerChild,
    ...topContainerChildStyle
  }
  const tobContainerParent = {
    height: topContainer
  }
  const bottomContainerParent = {
    height: bottomContainer
  }
  return (
    <div className="singleExit_container" style={containerHeight}>
      <div className="top_container_bottom_container_singleExit" style={tobContainerParent}>
        <div style={tobContainerParentDiv}>
          <h3>{msgOne}</h3>
          <p>{msgTwo}</p>
          <p>{msgThree}</p>
        </div>
      </div>
      <div className="bottom_container_singleExit" style={bottomContainerParent}>
          {Children && Children}
        <div className="singleExit_buttons">
          <button className="exit" onClick={closeCard}>
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleExitCard;
