import React, { Component } from "react";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter } from "react-router";
import {
  FormSection,
  getFormValues,
  reduxForm,

  //   getFormSyncErrors,
  //   isValid
} from "redux-form";
import PropertyListSelection from "./PropertyListSelection.jsx";
import PropertyPrice from "./PropertyPrice.jsx";
import IncomeVerificationFooter from "../IncomeVerificationFooter.jsx";
import {
  updatePropertyCount,
  DecreasePropertyCount,
  setinitialPropertyCount,
  setPropertyReachedStatus,
} from "../../../store/actions/PropertyActionCreator.js";
import {
  processVariableUpdate,
//   documentProofDataUpdateHandler,
} from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import PropertyMortgaged from "./propertyMortgaged";
import PropertyOwnerShipProof from "./PropertyOwnerShipProof";
import PropertyUpload from "./PropertyUpload";
import SliderStatus from "../../Helper/statusBar/Slider";
import { LanguageCheck } from "../LanguageCheck";
import "../index.css";
import { message } from "antd";
export class IndexPropertyDetails extends Component {
  constructor(props) {
 
    super(props);
    this.state = {
      numberOfProperty: 0,
      overAllPropertyCount: 0,
      showTickMark:false,
      hideButton: false,
      disableButton: true,
    };
  }

  setLocation = () => {
    let path = this.props.loginReg.webLast_accessed_screen;
    if (path !== this.props.location.pathname) {
      this.props.webLastAccessedScreen(this.props.location.pathname);
    }
  };
  componentDidMount() {
  
     
    
    if (this.props.machineCount) {
      if (this.props.machineCount.machineAndPropertyDetails.PropertyCount) {
        if (this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year !== 0) {
          this.setState({
            overAllPropertyCount: this.props.machineCount.machineAndPropertyDetails.PropertyCount
              .value.Year,
          });
        }
      }
    }
    if (this.props.property) {
      this.setState({
        numberOfProperty: this.props.property.count,
      });
    }

    if (this.props.property) {
      if (this.props.propertyList !== undefined) {
        if (this.props.propertyList.property) {
          switch (this.props.location.pathname) {
            case "/propertyDetails/propertySelectionList/":
              this.props.history.listen((newLocation, action) => {
                if (action === "POP") {
                  this.props.history.go(1);
          
                }
              });
              this.setLocation();
              this.setState({
                hideButton: true,
              });

              break;
            case "/propertyDetails/propertySelectionList/propertyPrice/":
              this.props.history.listen((newLocation, action) => {
                if (action === "POP") {
                  this.props.history.go(1);
          
                }
              });

              this.setLocation();
              if (this.props.property.propertyName) {
                if (
                  this.props.propertyList.property[
                    `property-${
                      this.props.property.propertyName[
                        `property-Price-${this.props.property.count}`
                      ]
                    }-Price-${this.props.property.count}`
                  ]
                ) {
                  this.setState({
                    hideButton: false,
                    disableButton:
                      this.props.propertyList.property[
                        `property-${
                          this.props.property.propertyName[
                            `property-Price-${this.props.property.count}`
                          ]
                        }-Price-${this.props.property.count}`
                      ].value !== ""
                        ? false
                        : true,
                  });
                }
              }
              break;
            case "/propertyDetails/propertyMortgaged/":
              this.props.history.listen((newLocation, action) => {
                if (action === "POP") {
                  this.props.history.go(1);
          
                }
              });
              this.setLocation();
              if (
                this.props.propertyList.property[`propertyMortgaged-${this.props.property.count}`]
              ) {
                this.setState({
                  hideButton: false,
                  disableButton:
                    this.props.propertyList.property[
                      `propertyMortgaged-${this.props.property.count}`
                    ].value !== ""
                      ? false
                      : true,
                });
              }
              break;
              case "/propertyDetails/ownershipProof/":
                if (
                  this.props.propertyList.property[`propertyOwnerShip-${this.props.property.count}`]
                ) {
                  this.setState({
                    hideButton: false,
                    disableButton:
                      this.props.propertyList.property[
                        `propertyOwnerShip-${this.props.property.count}`
                      ].value !== ""
                        ? false
                        : true,
                  });
                }
                break;
              case "/propertyDetails/upload/":
                this.props.history.listen((newLocation, action) => {
                  if (action === "POP") {
                    this.props.history.go(1);
            
                  }
                });
                this.setLocation();
                if (
                  this.props.propertyList.property[`Property-${this.props.property.count}-upload`]
                ) {
                  this.setState({
                    hideButton: false,
                    showTickMark:true,
                    disableButton:
                      this.props.propertyList.property[
                        `Property-${this.props.property.count}-upload`
                      ].value !== ""
                        ? false
                        : true,
                  });
                }
                break;

            default:
              return null;
          }
        }
      }
    }
  }
  componentDidUpdate(prevProps) {
  
    if (prevProps.propertyList !== this.props.propertyList) {
      if (this.props.propertyList) {
        if (this.props.propertyList.property) {
          switch (this.props.location.pathname) {
            case "/propertyDetails/propertySelectionList/":
              this.setState({
                hideButton: true,
              });
             

              break;
            case "/propertyDetails/propertySelectionList/propertyPrice/":
            
              if (this.props.property.propertyName) {
                if (
                  this.props.propertyList.property[
                    `property-${
                      this.props.property.propertyName[
                        `property-Price-${this.state.numberOfProperty}`
                      ]
                    }-Price-${this.state.numberOfProperty}`
                  ]
                ) {
                  this.setState({
                    hideButton: false,
                    disableButton:
                      this.props.propertyList.property[
                        `property-${
                          this.props.property.propertyName[
                            `property-Price-${this.state.numberOfProperty}`
                          ]
                        }-Price-${this.state.numberOfProperty}`
                      ].value !== ""&&this.props.propertyList.property[
                        `property-${
                          this.props.property.propertyName[
                            `property-Price-${this.state.numberOfProperty}`
                          ]
                        }-Price-${this.state.numberOfProperty}`
                      ].value.length >=4
                        ? false
                        : true,
                  });
                }
              }
              break;
            case "/propertyDetails/propertyMortgaged/":
            
              if (
                this.props.propertyList.property[`propertyMortgaged-${this.state.numberOfProperty}`]
              ) {
                this.setState({
                  hideButton: false,
                  disableButton:
                    this.props.propertyList.property[
                      `propertyMortgaged-${this.state.numberOfProperty}`
                    ].value !== ""
                      ? false
                      : true,
                });
              }
              break;
              case "/propertyDetails/ownershipProof/":
                if (
                  this.props.propertyList.property[`propertyOwnerShip-${this.state.numberOfProperty}`]
                ) {
                  this.setState({
                    hideButton: false,
                    disableButton:
                      this.props.propertyList.property[
                        `propertyOwnerShip-${this.state.numberOfProperty}`
                      ].value !== ""
                        ? false
                        : true,
                  });
                }
                break;
              case "/propertyDetails/upload/":
               
                if (
                  this.props.propertyList.property[`Property-${this.state.numberOfProperty}-upload`]
                ) {
                  this.setState({
                    hideButton: false,
                    showTickMark:true,
                    disableButton:
                      this.props.propertyList.property[
                        `Property-${this.state.numberOfProperty}-upload`
                      ].value !== ""
                        ? false
                        : true,
                  });
                }
                break;
            default:
              return null;
          }
        }
      }
    }

  }

  hideNext = (e) => {
    this.setState({
      hideButton: e,
    });
  };
  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/propertyDetails/propertySelectionList/propertyPrice/":
        // validatePropertyTypeSelect;
       const resp =  await processVariableUpdate(this.props.loginReg.instanceID,'validatePropertyTypeSelect','true')

       if(resp)  this.props.history.push("/propertyDetails/propertyMortgaged/");
       else message.info('Something went wrong please try again later !')
        break;
      case "/propertyDetails/propertyMortgaged/":
        this.props.history.push('/propertyDetails/ownershipProof/')
        break;
      case "/propertyDetails/ownershipProof/":
        this.props.history.push("/propertyDetails/upload/");
        break;
      case "/propertyDetails/upload/":
        if (this.state.overAllPropertyCount) {
          if (this.state.numberOfProperty) {
            if (this.state.numberOfProperty < this.state.overAllPropertyCount) {
            
              if (this.state.numberOfProperty < this.state.overAllPropertyCount) {
                this.props.setinitialPropertyCount(this.state.numberOfProperty + 1);
              }
              this.props.history.push("/propertyDetails/propertySelectionList/");
            } else {
              // let AssetsOwned = [];

              // let AssetPropertyType = [];
              // let AssetPropertyPrice = [];
              // let AssetPropertyMortgaged = [];
              // let AssetPropertyUpload = [];
              // if (this.props.propertyList) {
              //   if (this.props.propertyList.property) {
              //     for (let i = 1; i <= this.state.overAllPropertyCount; i++) {
              //       if (this.props.propertyList.property[`propertyType-${i}`]) {
              //         AssetPropertyType.push(
              //           this.props.propertyList.property[`propertyType-${i}`].value
              //         );
              //       }
              //       if (
              //         this.props.propertyList.property[
              //           `property-${
              //             this.props.propertyList.property[`propertyType-${i}`].value
              //           }-Price-${i}`
              //         ]
              //       ) {
              //         AssetPropertyPrice.push(
              //           this.props.propertyList.property[
              //             `property-${
              //               this.props.propertyList.property[`propertyType-${i}`].value
              //             }-Price-${i}`
              //           ].value
              //         );
              //       }
              //       if (this.props.propertyList.property[`propertyMortgaged-${i}`]) {
              //         AssetPropertyMortgaged.push(
              //           this.props.propertyList.property[`propertyMortgaged-${i}`].value
              //         );
              //       }
              //       if (this.props.propertyList.property[`Property-${i}-upload`]) {
              //         AssetPropertyUpload.push(
              //           this.props.propertyList.property[`Property-${i}-upload`]
              //         );
              //       }
              //     }
              //   }
              //   if (this.props.getMachinesDetails) {
              //     if (this.props.getMachinesDetails.machines !== undefined) {
              //       AssetsOwned.push("MACHINE", "PROPERTY");
              //     }
              //   } else {
              //     console.log("no prop present in indexPropDetails.jsx");
              //   }
              // }

              // if (this.props.loginReg) {
              //   if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
              //     if (AssetPropertyType.length !== 0) {
              //       processVariableUpdate(
              //         this.props.loginReg.instanceID,
              //         "AssetPropertyType",
              //         JSON.stringify(AssetPropertyType),
              //         this.props.loginReg.data
              //       );
              //       processVariableUpdate(
              //         this.props.loginReg.instanceID,
              //         "assetsOwned",
              //         JSON.stringify(AssetsOwned),
              //         this.props.loginReg.data
              //       );
              //     }
              //     if (AssetPropertyPrice.length !== 0) {
              //       for (let i = 0; i < AssetPropertyType.length; i++) {
              //         processVariableUpdate(
              //           this.props.loginReg.instanceID,
              //           `${AssetPropertyType[i]}_currentMarketValue`,
              //           AssetPropertyPrice[i],
              //           this.props.loginReg.data
              //         );
              //       }
              //     }

              //     if (AssetPropertyMortgaged.length !== 0) {
              //       for (let i = 0; i < AssetPropertyType.length; i++) {
              //         processVariableUpdate(
              //           this.props.loginReg.instanceID,
              //           `${AssetPropertyType[i]}_isPropertyMortgaged`,
              //           AssetPropertyMortgaged[i],
              //           this.props.loginReg.data
              //         );
              //       }
              //     }
              //     if (AssetPropertyUpload.length !== 0) {
              //       for (let i = 0; i < AssetPropertyType.length; i++) {
              //         documentProofDataUpdateHandler(
              //           this.props.loginReg.instanceID,
              //           `${AssetPropertyType[i]}_saleAgreementImg`,
              //           AssetPropertyUpload[i],
              //           this.props.loginReg.data
              //         );
              //       }
              //     }
              //   }
              // }
              this.props.setPropertyReachedStatus(true);
              this.props.history.push("/stockDetails");
            }
          }
        }
        break;
      default:
        return null;
    }
  };

  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/propertyDetails/propertySelectionList/":
        if (this.state.overAllPropertyCount) {
          if (this.state.numberOfProperty) {
            if (this.state.numberOfProperty !== 0) {
              if (this.state.numberOfProperty <= this.state.overAllPropertyCount) {
                if (this.props.property.count === 1) {
                  this.props.history.push("/propertyDetails");
                } else {
                  this.props.decreasePropertyCount(this.props.property.count);
                  this.props.history.push("/propertyDetails/upload/");
                }
              }
            }
          }
        }
        // this.props.history.goBack()
        break;
      case "/propertyDetails/propertySelectionList/propertyPrice/":
        this.props.history.push("/propertyDetails/propertySelectionList/");
        break;
      case "/propertyDetails/propertyMortgaged/":
        this.props.history.push("/propertyDetails/propertySelectionList/propertyPrice/");
        break;
      case "/propertyDetails/ownershipProof/":
        this.props.history.push("/propertyDetails/propertyMortgaged/");

        break;  
      case "/propertyDetails/upload/":
        this.props.history.push("/propertyDetails/ownershipProof/");

        break;
      default:
        return null;
    }
  };
  render() {
    let language = LanguageCheck(this.props.loginReg,'NumberOfMachineIndex',"machine")
    let header = language["propertySelectionHeader"].replace("X",`${this.state.numberOfProperty}`)
    let propertyHeader = language["selectProperty"].replace("X",`${this.state.numberOfProperty}`)
    return (
      <div>
        <Header title={header} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            {this.props.location.pathname === "/propertyDetails/propertySelectionList/" && (
              <SliderStatus step={5} value={53} />
            )}
            {this.props.location.pathname ===
              "/propertyDetails/propertySelectionList/propertyPrice/" && (
              <SliderStatus step={5} value={55} />
            )}
            {this.props.location.pathname === "/propertyDetails/propertyMortgaged/" && (
              <SliderStatus step={5} value={60} />
            )}
            {
              this.props.location.pathname === "/propertyDetails/ownershipProof/" && 
              <SliderStatus step={5} value = {63}/>
            }
            {this.props.location.pathname === "/propertyDetails/upload/" && (
              <SliderStatus step={5} value={65} />
            )}
          </div>
          {this.props.location.pathname === "false" && (
            // purposely command this line
            <div
              style={{
                marginTop: "1%",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                width: "286px",
              }}
            > 
              {/* <span className="_two_header">Select Type of Property</span>  */}
              <span className="_two_header">{propertyHeader}</span>
            </div>
          )}
          <form>
            <FormSection name="property">
              {this.props.location.pathname === "/propertyDetails/propertySelectionList/" && (
                <PropertyListSelection hidingNextButton={this.hideNext}  title={propertyHeader}/>
              )}
              {this.props.location.pathname ===
                "/propertyDetails/propertySelectionList/propertyPrice/" && <PropertyPrice />}
              {this.props.location.pathname === "/propertyDetails/propertyMortgaged/" && (
                <PropertyMortgaged />
              )}
              {this.props.location.pathname === "/propertyDetails/ownershipProof/" && <PropertyOwnerShipProof/>}
              {this.props.location.pathname === "/propertyDetails/upload/" && <PropertyUpload tickMark={this.state.showTickMark}/>}
            </FormSection>
          </form>
        </div>
        {this.props.location.pathname === "/propertyDetails/propertySelectionList/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={53}
            />
          </div>
        )}
        {this.props.location.pathname ===
          "/propertyDetails/propertySelectionList/propertyPrice/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={55}
            />
          </div>
        )}
        {this.props.location.pathname === "/propertyDetails/propertyMortgaged/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={60}
            />
          </div>
        )}
        {this.props.location.pathname === "/propertyDetails/ownershipProof/" && 
        <div className="hell">
        <IncomeVerificationFooter
          hideButton={this.state.hideButton}
          disableButton={this.state.disableButton}
          gotoNextPage={this.gotoNextPage}
          gotoPreviousPage={this.gotoPreviousPage}
          footerValue={63}
        />
      </div>
        }
        {this.props.location.pathname === "/propertyDetails/upload/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={65}
            />
          </div>
        )}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    propertyList: getFormValues("property")(state),
    getMachinesDetails: getFormValues("machines")(state),
    property: state.property,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
    updatePropertyCount: (data) => dispatch(updatePropertyCount(data)),
    decreasePropertyCount: (data) => dispatch(DecreasePropertyCount(data)),
    setinitialPropertyCount: (data) => dispatch(setinitialPropertyCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    setPropertyReachedStatus: (data) => dispatch(setPropertyReachedStatus(data)),
  };
};

let PropertyTypeWraper = connect(mapStateToProps, mapDispatchToProps)(IndexPropertyDetails);

//redux form
const propertyWraper = reduxForm({
  form: "property",
  destroyOnUnmount: false,
})(PropertyTypeWraper);

export default withRouter(propertyWraper);
