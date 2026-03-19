import { Tooltip } from "antd";
import React, { useRef, useCallback } from "react";
import Pensil from "../successTickMark/pensil";
import "./DocList.css";

interface Props {
  input: any;
  businessData: any;
  lineHeight?: string;
  cllBack?: any;
  assentingOrder?: boolean
  visibleCheck?: any
  toolTip?: Boolean;
  toolTipVisible?:Boolean;
}


export const DocList = ({ lineHeight, businessData, cllBack, visibleCheck = false, assentingOrder = false,toolTipVisible=false }: Props) => {
  let Height = lineHeight === "large" ? "lineHeightMore" : "";

  let accentingData = assentingOrder ? businessData.sort((a: any, b: any): any => {

    if (a.props.children[0]['props']['children'] < b.props.children[0]['props']['children']) {
      return -1;
    }
    if (a.props.children[0]['props']['children'] > b.props.children[0]['props']['children']) {
      return 1;
    }
    return 0;
  }) : businessData;
  let accentingDataRemoveEmpty = accentingData.filter((list: any) => list !== '')

  const observer = useRef<any>()
  const callBackHandler = useCallback((element: any) => {
    if (!accentingDataRemoveEmpty.length || !visibleCheck) return;
    if (observer.current) observer.current.disconnect()
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) visibleCheck()
    })
    if (element) observer.current.observe(element)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="docListContainer sm-mobileView">
      <ul style={{ listStyle: "none" }}>
        {accentingDataRemoveEmpty.map((val: any, index: any) => {
          let addPensilIcon =
            val.props && val.props.children && val.props.children[0].type === "b" ? true : false;
          const toolShow = toolTipVisible&&val.props.children.length ===3&&!val.props.children.includes('') ?true:false;
          if (accentingDataRemoveEmpty.length === index + 1) {
            return (

              <li className={`docList ${Height}`} key={index} ref={callBackHandler}>
                <div className="DocList_content">
                  <p>{val}</p>
                  
                  <p onClick={() => cllBack(val,index)}>{addPensilIcon ? <Pensil /> : ""}</p>

                </div>{" "}
                <div className="businessType_double_circle">
                  <span>
                    <span></span>
                  </span>
                </div>
              </li>

            );
          } else {

            return (
              <li className={`docList ${Height} ${toolShow?'showToolTip':''}`} key={index} >
                <div className="DocList_content">
                  <p>{val}</p>
                  <Tooltip placement="topRight" title={toolShow?'Tap on icon to edit information':''}visible={toolShow?true:false}>
                  <p onClick={() => cllBack(val,index)} >{addPensilIcon ? <Pensil /> : ""}</p>
                  </Tooltip>
                </div>{" "}
                <div className="businessType_double_circle">
                  <span>
                    <span></span>
                  </span>
                </div>
              </li>

            );
          }
        })}
      </ul>
    </div>
  );
};
