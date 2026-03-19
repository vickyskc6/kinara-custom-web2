import React, { Component } from "react";
import Header from "../../Helper/header/Header";
import { connect } from "react-redux";
import { withRouter, Route } from "react-router";
import { allProcessVarUpdateHandler, isMobileDevice } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection';
import { addMobileCssStyles } from '../../../chatBot'
import MachineListSelection from "./MachineListSelection";
import { yesNoData, machineProofData } from '../../../mapingValue/mapingValue'
import {
  FormSection,
  getFormValues,
  reduxForm,

  getFormSyncErrors,
  //   isValid
} from "redux-form";
import SliderStatus from "../../Helper/statusBar/Slider";
import IncomeVerificationFooter from "../IncomeVerificationFooter.jsx";

import MachineOtherSelected from "./MachineOtherSelected";
import MachinePriceAndManufactor from "./MachinePriceAndManufactor";
// import MachineOwnershipProof from "./MachineOwnershipProof";
// import MachineUpload from "./MachineUpload";
import { MachineText } from "../../../assets/languageStrings/MachineDetails/Machine";
import { circleValueShow, cardComponent, inputField, uploaderComponent } from '../Helper/commonField'
import { a8GetFunction } from '../Helper/helper';
import { IncomeText } from '../../../assets/languageStrings/IncomeVerification/incomeText';
import { imageUpdateFormateHandler } from '../../BusinessDetails/businessDetailsServices/BusinessDetailsServices.ts'
// import {
//   processVariableUpdate,
//   documentProofDataUpdateHandler,
// } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
// import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import {
  updateMachineCount,
  DecreaseMachineCount,
  setMachineReachedStatus,
  setMachineHypothecatedCount,
  calculateHypothecatedCount,
  setInitialCount, needtoIncreaseCount
} from "../../../store/actions/MachineActionCreator.js";
import { setinitialPropertyCount } from "../../../store/actions/PropertyActionCreator.js";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { sectionpopulatore } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { machineDetails } from "../../../mapingValue/mapingValue";
import { message } from "antd";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";
export class NumberOfMachinesIndex extends Component {
  constructor(props) {
    super(props);
    this.state = {
      numberOfMachine: this.props.machine.count || 1,
      overAllMachineCount: 1,

      hideButton: false ,
      disableButton: this.props.location.pathname === '/machineDetails/machineSelectionList/cntUniqueMachine' ? false : true,
      machineryTypeValue: "",
      toCalculateHypothecate: "",
      showSuccessIcon: false,
      currentpath: '',
      instanceId: a8GetFunction({ object: this.props, path: `loginReg.instanceID`, defValue: null }),
      machineAllTypes: [
        "CNC",
        "VMC",
        "Lathe",
        "Pressing",
        "Power Loom",
        "Milling",
        "InjectionMoulding",
        "Printing",
        "Furnace",
        "Cutting",
        // "Others",
      ],
      hypothecateCountToBeReduced: "",
    };
  }

  setLocation = () => {
    let path = this.props.loginReg.webLast_accessed_screen;
    if (path !== this.props.location.pathname) {
      this.props.webLastAccessedScreen(this.props.location.pathname);
    }
  };
  updateFooterStatus = ({ required = [], type = '' }) => {
    const errorArray = Object.keys((this.props.syncErrors && this.props.syncErrors.machines) || {});
    // const isValueValid = 
    const data = a8GetFunction({ object: this.props, path: 'machineList.machines', defValue: null });
    const isValueAvailable = type === 'img' ? required.every((variable) => data && data[variable] && data[variable].type) : required.every((variable) => data && data[variable] && data[variable].value);
    const isError = errorArray.length && errorArray.some(v => required.includes(v)) ? true : false;
    this.setState({ showSuccessIcon: isError, disableButton: !isError && isValueAvailable ? false : true })
  }

  machineListButtonDisable = () => {
    const getMachineDetails = a8GetFunction({ object: this.props, path: `machineList.machines.machineType_${this.state.numberOfMachine}`, defValue: null })
    if (getMachineDetails) {
      this.setState({
        disableButton: getMachineDetails.value !== "" ? false : true,
      });
    }
  }

  componentDidMount() {
    
    if (this.props.machineCount) {
      if (this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount) {
        if (
          this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year !==
          0
        ) {
          this.setState({
            overAllMachineCount: this.props.machineCount.machineAndPropertyDetails
              .machineHypothecatedCount.value.Year,
          });
        }
      }
    }

    if (this.props.machine) {
      if (this.props.machineList !== undefined) {
        if (this.props.machineList.machines) {
          this.setState({ numberOfMachine: this.props.machine.count });
          switch (this.props.location.pathname) {
            case '/machineDetails/+/':
              this.setLocation();
              this.updateFooterStatus({ required: [`machineType_${this.state.numberOfMachine}`] })
              break;
            case '/machineDetails/machineSelectionList/wantToCopyMachineData':
              this.setLocation();
              this.updateFooterStatus({ required: [`copyData_${this.state.numberOfMachine}`] })
              break;
            case '/machineDetails/machineSelectionList/selectMachineForCopy':
              this.setLocation();
              this.updateFooterStatus({ required: [`copyMachineIndex_${this.state.numberOfMachine}`] });
              break;
            case '/machineDetails/machineSelectionList/machineImage':
              this.setLocation();
              this.updateFooterStatus({ required: [`machineImage_${this.state.numberOfMachine}`], type: 'img' });
              break;
            case "/machineDetails/machineSelectionList/machineDocs":
              this.setLocation();
              this.updateFooterStatus({ required: [`machineProofTypeImage_${this.state.numberOfMachine}`], type: 'img' })
              break;
            case "/machineDetails/machineSelectionList/":
              this.setLocation();
              this.machineListButtonDisable();
              // if (this.props.machineList.machines) {
              //   if (this.props.machineList.machines[`machineryType-${this.props.machine.count}`]) {
              //     this.setState({
              //       disableButton:
              //         this.props.machineList.machines[`machineryType-${this.props.machine.count}`]
              //           .value !== ""
              //           ? false
              //           : true,
              //     });
              //   }
              // }
              if (this.props.machineCount !== undefined) {
                if (this.props.machineCount.machineAndPropertyDetails) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !==
                    undefined
                  ) {
                    if (
                      this.props.machine.count ===
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      this.setState({
                        numberOfMachine: this.props.machine.count,
                      });
                    } else if (
                      this.props.machine.count <=
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      if (this.props.machine.statusForMachineReached === false) {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      } else {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      }
                    }
                  }
                }
              } else {
                this.setState({ numberOfMachine: this.props.machine.count });
              }
              break;
            case "/machineDetails/machineOthersSelected/":
              this.setLocation();
              if (
                this.props.machineList.machines[`machineryOthersType-${this.props.machine.count}`]
              ) {
                this.setState({
                  disableButton:
                    this.props.machineList.machines[
                      `machineryOthersType-${this.props.machine.count}`
                    ].value !== ""
                      ? false
                      : true,
                });
              }
              if (this.props.machineCount !== undefined) {
                if (this.props.machineCount.machineAndPropertyDetails) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !==
                    undefined
                  ) {
                    if (
                      this.props.machine.count ===
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      this.setState({
                        numberOfMachine: this.props.machine.count,
                      });
                    } else if (
                      this.props.machine.count <=
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      if (this.props.machine.statusForMachineReached === false) {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      } else {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      }
                    }
                  }
                }
              } else {
                this.setState({
                  numberOfMachine: this.props.machine.count,
                });
              }
              break;
            case "/machineDetails/machinePrice/":
              this.setLocation();
              if (
                this.props.machineList.machines[`machinePrice-${this.props.machine.count}`] &&
                this.props.machineList.machines[`machineManufacturer-${this.props.machine.count}`]
              ) {

                this.setState({
                  disableButton:
                    this.props.machineList.machines[`machinePrice-${this.props.machine.count}`]
                      .value !== "" &&
                      this.props.machineList.machines[
                        `machineManufacturer-${this.props.machine.count}`
                      ].value !== ""
                      ? false
                      : true,
                });
              }
              if (this.props.machineCount !== undefined) {
                if (this.props.machineCount.machineAndPropertyDetails) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !==
                    undefined
                  ) {
                    if (
                      this.props.machine.count ===
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      this.setState({
                        numberOfMachine: this.props.machine.count,
                      });
                    } else if (
                      this.props.machine.count <=
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      if (this.props.machine.statusForMachineReached === false) {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      } else {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      }
                    }
                  }
                }
              } else {
                this.setState({
                  numberOfMachine: this.props.machine.count,
                });
              }
              break;

            case "/machineDetails/machineProof/":
              this.setLocation()
              if (this.props.machineList.machines[`machineOwnerShip-${this.props.machine.count}`]) {
                this.setState({
                  disableButton:
                    this.props.machineList.machines[`machineOwnerShip-${this.props.machine.count}`]
                      .value !== ""
                      ? false
                      : true,
                })
              }
              if (this.props.machineCount !== undefined) {
                if (this.props.machineCount.machineAndPropertyDetails) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !==
                    undefined
                  ) {
                    if (
                      this.props.machine.count ===
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      this.setState({
                        numberOfMachine: this.props.machine.count,
                      });
                    } else if (
                      this.props.machine.count <=
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      if (this.props.machine.statusForMachineReached === false) {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      } else {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      }
                    }
                  }
                }
              } else {
                this.setState({
                  numberOfMachine: this.props.machine.count,
                });
              }
              break;
            case "/machineDetails/upload/":
              this.setLocation();

              if (this.props.machineList.machines[`Machine-${this.props.machine.count}-upload`]) {
                this.setState({
                  showSuccessIcon: true,
                  disableButton:
                    this.props.machineList.machines[`Machine-${this.props.machine.count}-upload`]
                      .value !== ""
                      ? false
                      : true,
                });
              }

              if (this.props.machineCount !== undefined) {
                if (this.props.machineCount.machineAndPropertyDetails) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !==
                    undefined
                  ) {
                    if (
                      this.props.machine.count ===
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      this.setState({
                        numberOfMachine: this.props.machine.count,
                      });
                    } else if (
                      this.props.machine.count <=
                      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount
                        .value.Year
                    ) {
                      if (this.props.machine.statusForMachineReached === false) {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      } else {
                        this.setState({
                          numberOfMachine: this.props.machine.count,
                        });
                      }
                    }
                  }
                }
              } else {
                this.setState({
                  numberOfMachine: this.props.machine.count,
                });
              }
              break;
            case '/machineDetails/machineSelectionList/modelNumber':
              this.setLocation();
              this.updateFooterStatus({ required: [`model_${this.state.numberOfMachine}`, `yearofManufacture_${this.state.numberOfMachine}`] })
              break;
            case '/machineDetails/machineSelectionList/machineCondition':
              this.setLocation();
              this.updateFooterStatus({ required: [`machineCondition_${this.state.numberOfMachine}`, `machineFunctionality_${this.state.numberOfMachine}`] })
              break;
            case '/machineDetails/machineSelectionList/machineryProof':
              this.setLocation();
              this.updateFooterStatus({ required: [`machineProofType_${this.state.numberOfMachine}`] })
              break;
            default:
              const getCount = a8GetFunction({ object: this.props, path: 'machine.count', defValue: 0 });
              this.setLocation();
              this.setState({ numberOfMachine: getCount })
              return;
          }
        }
      } else {
        this.setLocation();
        this.setState({
          numberOfMachine: this.props.machine.count,
        });
      }
    }
    //exising customer values pre populator
    if (this.props.exitingMachineCount) {
      if (!this.props.machineCount || !this.props.machineList) this.props.initialize({ machines: {} });


      if (this.props.exitingMachineCount.machineDetails) {
        let machineCountValue = this.props.exitingMachineCount.machineDetails;
        machineCountValue.map((processVarName) => {
          return Object.keys(processVarName).map((dynamicProcVarName) => {
            if (dynamicProcVarName === "machineType" || dynamicProcVarName === "manufacturerName") {
              let currentManchineCount = this.props.machine.count;
              let fiedlValue = processVarName[dynamicProcVarName],
                varName = machineDetails[dynamicProcVarName];
              varName = `machineryOthersType-${currentManchineCount}`;

              if (dynamicProcVarName === "manufacturerName")
                varName = `machineManufacturer-${currentManchineCount}`;

              sectionpopulatore(
                "machines",
                {
                  [varName]: {
                    value: fiedlValue,
                    type: "String",
                    valueInfo: {},
                  },
                },
                this.props
              );
              if (fiedlValue.localeCompare("Other") && this.props.history.location.pathname === "/machineDetails/machineSelectionList/")
                this.props.history.push("/machineDetails/machineOthersSelected/");
            }
            return "";
          });
        });
      }
    }
  }
  componentDidUpdate(prevProps) {
    const machineCount = this.state.numberOfMachine;
    if ((prevProps.machineList !== this.props.machineList) || prevProps.location.pathname !== this.props.location.pathname) {
      switch (this.props.location.pathname) {
        case '/machineDetails/machineSelectionList/':
          this.updateFooterStatus({ required: [`machineType_${this.state.numberOfMachine}`] })
          break;
        case '/machineDetails/machineSelectionList/wantToCopyMachineData':
          this.updateFooterStatus({ required: [`copyData_${this.state.numberOfMachine}`] })
          break;
        case '/machineDetails/machineSelectionList/selectMachineForCopy':
          this.updateFooterStatus({ required: [`copyMachineIndex_${this.state.numberOfMachine}`] });
          break;
        case "/machineDetails/machineSelectionList/":
          this.machineListButtonDisable();
          break;
        case "/machineDetails/machineOthersSelected/":
          const otherMachineType = a8GetFunction({ object: this.props, path: `machineList.machines.otherMachineType_${machineCount}`, defValue: null })
          if (otherMachineType) {
            this.setState({
              disableButton: otherMachineType.value !== "" ? false : true,
            });
          }
          break;
        case '/machineDetails/machineSelectionList/modelNumber':
          this.updateFooterStatus({ required: [`model_${machineCount}`, `yearofManufacture_${machineCount}`] })
          break;
        case '/machineDetails/machineSelectionList/machineCondition':
          this.updateFooterStatus({ required: [`machineCondition_${machineCount}`, `machineFunctionality_${machineCount}`] })

          break;
        case "/machineDetails/machinePrice/":
          if (
            this.props.machineList.machines[`machinePrice-${this.props.machine.count}`] &&
            this.props.machineList.machines[`machineManufacturer-${this.props.machine.count}`]
          ) {

            this.setState({
              disableButton:
                this.props.machineList.machines[`machinePrice-${this.props.machine.count}`]
                  .value !== "" &&
                  this.props.machineList.machines[`machinePrice-${this.props.machine.count}`].value
                    .length > 3 &&
                  this.props.machineList.machines[`machineManufacturer-${this.props.machine.count}`]
                    .value !== "" && (
                    !this.props.machineList.machines['total-OtherMachine-Count'] || this.props.machineList.machines['total-OtherMachine-Count'].value
                  ) &&
                  this.props.machineList.machines[`machineManufacturer-${this.props.machine.count}`]
                    .value.length > 3 ? false : true
            });
          }
          break;
        case "/machineDetails/machineProof/":
          if (this.props.machineList.machines[`machineOwnerShip-${this.props.machine.count}`]) {
            this.setState({
              disableButton:
                this.props.machineList.machines[`machineOwnerShip-${this.props.machine.count}`]
                  .value !== ""
                  ? false
                  : true,
            })
          }

          break;
        case "/machineDetails/upload/":
          this.setLocation();

          if (this.props.machineList.machines[`Machine-${this.state.numberOfMachine}-upload`]) {
            this.setState({
              showSuccessIcon: true,
              disableButton:
                this.props.machineList.machines[`Machine-${this.state.numberOfMachine}-upload`]
                  .value !== ""
                  ? false
                  : true,
            });
          }
          break;
        case '/machineDetails/machineSelectionList/machineryProof':
          this.updateFooterStatus({ required: [`machineProofType_${this.state.numberOfMachine}`] })
          break;
        case "/machineDetails/machineSelectionList/machineDocs":
          this.updateFooterStatus({ required: [`machineProofTypeImage_${this.state.numberOfMachine}`], type: 'img' })
          break;
        case '/machineDetails/machineSelectionList/machineImage':
          this.updateFooterStatus({ required: [`machineImage_${this.state.numberOfMachine}`], type: 'img' });
          break;
        default:
          const errorArray = Object.keys(this.props.syncErrors);
          const isError = errorArray.length ? true : false;
          const isErrorCheck = this.props.location.pathname === '/machineDetails/machineSelectionList/cntUniqueMachine' ? false : isError;
          this.setState({ showSuccessIcon: isErrorCheck, disableButton: isErrorCheck });
          return;
      }
    }
  }
  gotoPreviousPage = () => {
    this.setState((prevState) => { return { ...prevState, currentpath: this.props.location.pathname } })
    switch (this.props.location.pathname) {
      case '/machineDetails/machineSelectionList/machineImage':
        // this.props.setInitialCount(this.props.machine.count - 1);
        this.props.history.goBack();
        break;
      case "/machineDetails/machineSelectionList/":
      case "/machineDetails/machineSelectionList":
        if (this.state.overAllMachineCount) {
          if (this.state.numberOfMachine) {
            if (this.state.numberOfMachine !== 0) {
              if (this.state.numberOfMachine <= this.state.overAllMachineCount) {
                if (
                  (this.props.machine.count === 1 && this.state.numberOfMachine === 1) ||
                  this.props.machine.count === 0
                ) {
                  // this.props.history.push("/machineDetails/notHypothecated/");
                  this.props.history.goBack();
                } else {
                  // this.props.decreaseCount(this.props.machine.count);
                  this.props.history.goBack();
                  // this.props.history.push("/machineDetails/upload/");
                }
              }
            }
          }
        }


        break;
      case '/machineDetails/machineSelectionList/wantToCopyMachineData':
        this.props.decreaseCount(this.props.machine.count);
        this.props.history.goBack();
        this.setState((prevState) => { return { ...prevState, numberOfMachine: --prevState.numberOfMachine } })

        break;
      case "/machineDetails/machineOthersSelected/":
        if (this.props.exitingMachineCount)
          this.props.history.push("/machineDetails/notHypothecated/");
        else this.props.history.push("/machineDetails/machineSelectionList/");
        break;
      case "/machineDetails/machinePrice/":
        this.props.history.goBack();
        if (this.props.machineList) {
          if (this.props.machineList.machines !== undefined) {
            if (
              this.props.machineList.machines[
              `machineryOthersType-${this.state.numberOfMachine}`
              ] !== undefined
            ) {
              // this.props.history.push("/machineDetails/machineOthersSelected/");
              this.props.history.push("/machineDetails/machineSelectionList/");
            } else if (
              this.props.machineList.machines[`machineryType-${this.state.numberOfMachine}`] !==
              undefined
            ) {
              this.props.history.push("/machineDetails/machineSelectionList/");
            }
          }
        }


        break;
      case '/machineDetails/machineProof/':
        this.props.history.push("/machineDetails/machinePrice/");

        break;
      case "/machineDetails/upload/":
        this.props.history.push("/machineDetails/machineProof/");
        break;
      default:
        return this.props.history.goBack();
    }
  };

  calculateHypothecatedValue = (data) => {
    this.setState({
      toCalculateHypothecate: data,
    });
  };

  updateHypothecatedCount = (data) => {
    if (data !== "") {
      this.setState({
        hypothecateCountToBeReduced: parseInt(data),
      });
    }
  };
  pushDataToNext = (path) => this.props.history.push(path);
  machineImageNextBtn = () => {
    // this.pushDataToNext('/machineDetails/machineSelectionList/cntUniqueMachine')
  }
  goTomachineListPage = (lastCnt = false) => {
    if (!lastCnt) this.props.history.push("/machineDetails/machineSelectionList/");
    else this.props.history.push("/propertyDetails");
    return;
    // if (this.state.overAllMachineCount && this.state.numberOfMachine) {

    //   if (this.state.numberOfMachine <= this.state.overAllMachineCount) {



    //   } else {

    //     this.props.setinitialPropertyCount(0);
    //     this.props.history.push("/propertyDetails");
    //   }

    // }
  }
  updateProcessVariabe = async () => {
    const getFormData = Object.entries(this.props.machineList.machines);
    // currentMarketValue_
    //machineManufacturer_
    const variableList = {
      [`noMachineCount_${this.state.numberOfMachine}`]: { value: '1', type: 'string', valueInfo: {} },
    };
    console.log({ variableList })
    for (let [key, value] of getFormData) {

      variableList[key] = { value: value?.valueInfo?.value || value.value, type: "string", valueInfo: {} };
      if (key.includes("machinePrice-")) variableList[key.replace('machinePrice-', 'currentMarketValue_')] = { ...value, type: "string" };
      if (key.includes("machineManufacturer-")) variableList[key.replace('machineManufacturer-', 'machineManufacturer_')] = { ...value, type: 'String' };
      if (key.includes("machineType-") &&value&& value.value) variableList[key.replace('machineType-', 'machineType_')] = { ...value, type: 'String' };

      if (key.includes('machineImage') || key.includes('machineProofTypeImage')) {
        let imageData = imageUpdateFormateHandler(value);
        if (imageData) variableList[key] = { value: imageData, type: 'String', valueInfo: {} };
      }
    }
    const updateResp = await allProcessVarUpdateHandler(this.state.instanceId, variableList);
    return updateResp;
  }
  gotoNextPage = async () => {
    this.setState((prevState) => { return { ...prevState, currentpath: this.props.location.pathname } })
    switch (this.props.location.pathname) {

      case "/machineDetails/machineSelectionList/":
        // this.props.history.push({
        //   pathname: "/machineDetails/machinePrice/",
        // });
        sectionpopulatore('machines',{[`machineType-${this.state.numberOfMachine}`]:{}},this.props)
        this.pushDataToNext('/machineDetails/machineSelectionList/cntUniqueMachine');
        break;
      case '/machineDetails/machineSelectionList/cntUniqueMachine':
        this.pushDataToNext("/machineDetails/machinePrice/")
        break;
      case '/machineDetails/machinePrice/':
        const machineTypeVal = customeGet(this.props.machineList, `machines.machineType_${this.state.numberOfMachine}.value`, null);
        if (!machineTypeVal) sectionpopulatore('machines', { [`machineType-${this.state.numberOfMachine}`]: { value: 'OtherMachine', type: 'String', valueInfo: {} } }, this.props);
        this.pushDataToNext('/machineDetails/machineSelectionList/modelNumber')
        break;
      case '/machineDetails/machineSelectionList/modelNumber':
        this.pushDataToNext('/machineDetails/machineSelectionList/machineCondition')
        break;
      case '/machineDetails/machineSelectionList/machineCondition':
        this.pushDataToNext('/machineDetails/machineSelectionList/machineryProof')
        break;
      case '/machineDetails/machineSelectionList/machineryProof':
        this.pushDataToNext("/machineDetails/machineSelectionList/machineDocs")
        break;
      case "/machineDetails/machineSelectionList/machineDocs":
        this.pushDataToNext('/machineDetails/machineSelectionList/machineImage')
        break;
      case "/machineDetails/machineOthersSelected/":
        this.props.history.push({
          pathname: "/machineDetails/machinePrice/",
        });
        break;
      case "/machineDetails/machinePrice/":
        if (this.state.hypothecateCountToBeReduced !== "") {
          this.props.setMachineHypothecatedCount(
            this.props.machine.HypothecatedCount - this.state.hypothecateCountToBeReduced
          );
        }
        this.props.history.push("/machineDetails/machineProof/");

        break;

      case "/machineDetails/machineProof/":
        this.props.history.push("/machineDetails/upload/");

        break;
      case "/machineDetails/upload/":
      case '/machineDetails/machineSelectionList/machineImage':
        const status = await this.updateProcessVariabe();
        if (!status) return message.info('Something went wrong');
        if (this.state.numberOfMachine < this.props.machine.willingToHypothicate) {

          this.setState((prevState) => { return { ...prevState, numberOfMachine: ++prevState.numberOfMachine } })
          this.props.setInitialCount(this.state.numberOfMachine);
          // this.props.needtoIncrease(++this.state.numberOfMachine, 'inc');
          this.pushDataToNext('/machineDetails/machineSelectionList/wantToCopyMachineData');
        } else this.goTomachineListPage(true);
        break;
      case '/machineDetails/machineSelectionList/wantToCopyMachineData':
        const get_Decision = a8GetFunction({ object: this.props, path: `machineList.machines.copyData_${this.state.numberOfMachine}.value` });
        if (get_Decision.toUpperCase() === 'YES') this.pushDataToNext('/machineDetails/machineSelectionList/selectMachineForCopy');
        else this.goTomachineListPage();
        break;
      case '/machineDetails/machineSelectionList/selectMachineForCopy':

        const selectmachine = a8GetFunction({ object: this.props, path: `machineList.machines.copyMachineIndex_${this.state.numberOfMachine}.valueInfo.value`, defValue: '0 - 1' }).split('-')[1].trim();
        let updateData = {};
        for (let [key, value] of Object.entries(this.props.machineList.machines)) {
          if (`_${key.endsWith(selectmachine)}` || `-${key.endsWith(selectmachine)}`) {
            // const updateInd = parseInt(selectmachine);
            const replaceKey = key.replace(selectmachine, parseInt(this.state.numberOfMachine));
            updateData[replaceKey] = value;
          }
        }
        console.log({ updateData })
        sectionpopulatore("machines", { ...updateData }, this.props)
        this.goTomachineListPage();
        break;
      default:
        return null;
    }
  };
  hideNext = (e) => {
    this.setState({
      hideButton: e,
    });
  };
  render() {
    const pathname = this.props.location.pathname;
    const mobileDevice = isMobileDevice();
    const getLanguage = a8GetFunction({ object: this.props, path: 'loginReg.selectLanguage.valueInfo.currentLanguage', defValue: '' });
    const incomelanguagestr = IncomeText[getLanguage].IncomeVerificationWelcome.ownershipProofForMachine;
    console.log(incomelanguagestr)
    const { machineStokeLabels: languageStr, NumberOfMachineIndex: { machine, details } } = MachineText[getLanguage];
    addMobileCssStyles(mobileDevice)
    let languageSelection = {};
    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          languageSelection =
            MachineText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage][
            "NumberOfMachineIndex"
            ];
        }
      }
    }
    console.log(languageSelection)
    // let headerForTypeOfMachine = languageSelection["selectMachine"].replace(
    //   "X",
    //   `${this.state.numberOfMachine}`

    // );
    const data = a8GetFunction({ object: this.props, path: 'machineList.machines', defValue: null });
    function updateDocProof(v) {
      this.updateFooterStatus({ required: [`machineProofType_${this.state.numberOfMachine}`] });
      if (this.state.numberOfMachine <= 1) return;
      const copyData = data[`copyData_${this.state.numberOfMachine}`].value;
      const chooseDiffProof = a8GetFunction({ object: data, path: `changeProofType_${this.state.numberOfMachine - 1}.value`, defValue: null });
      const imgProof1 = a8GetFunction({ object: data, path: `machineProofType_${this.state.numberOfMachine - 1}.value`, defValue: null });
      if (copyData.toUpperCase() === 'YES' && !chooseDiffProof && imgProof1 !== v.label) {
        const newData = {
          [`changeProofType_${this.state.numberOfMachine - 1}`]: { value: true, valueInfo: {}, type: 'Boolean' },
          [`machineProofTypeImage_${this.state.numberOfMachine}`]: {},
          [`machineImage_${this.state.numberOfMachine}`]: {}

        }
        sectionpopulatore("machines", { ...newData }, this.props)
        this.setState((prevState) => { return { ...prevState } })
      }

    }
    const machineryProofParam = { centerAlign: false, spaceBetween: false, callBackHandler: updateDocProof.bind(this), name: `machineProofType_${this.state.numberOfMachine}`, labelOne: '', labelTwo: incomelanguagestr, sizeCard: 'lg-card', data: machineProofData }
    // const homePage = path === "/machineDetails/notHypothecated/" ? true : false;
    const machineModelParams = { rmClassName: true, labelOne: '', labelTwo: languageStr.modelNumber, name: `model_${this.state.numberOfMachine}`, type: 'text', placeholder: 'Type here', maxLength: 100, minLength: 4, smText: false,removeSpecialChar:true };
    const yearOfmanufacture = { rmClassName: true, maxVal: new Date().getFullYear(), errorMsg: 'Please provide valid year', labelOne: '', labelTwo: languageStr.yearOfManufacture, name: `yearofManufacture_${this.state.numberOfMachine}`, type: 'number', placeholder: 'Type here', maxLength: 4, minLength: 4, smText: false };
    const machineConditionInput = { labelOne: '', labelTwo: languageStr.functionalityOfMachine, name: `machineFunctionality_${this.state.numberOfMachine}`, type: 'text', placeholder: 'Type here', maxLength: 55, minLength: 4, smText: false };
    const machineConditionCard = { centerAlign: true, spaceBetween: false, callBackHandler: () => { }, name: `machineCondition_${this.state.numberOfMachine}`, labelOne: '', labelTwo: languageStr.machineWorkingCnt, sizeCard: 'xs-card', data: yesNoData, minLength: 3, maxLength: 3 };
    const gePreviousMachineCnt = this.state.numberOfMachine ? new Array(parseInt(this.state.numberOfMachine) - 1).fill(0).map((val, index) => {

      let getPrevmachineType = a8GetFunction({ object: this.props, path: `machineList.machines.machineType_${index + 1}.value`, defValue: 'Copy data from previous machine' });
      getPrevmachineType = !getPrevmachineType || getPrevmachineType === 'OtherMachine' ? a8GetFunction({ object: this.props, path: `machineList.machines.otherMachineType_${index + 1}.value`, defValue: 'Copy data from previous machine' }) : getPrevmachineType;

      const copyVal = `Machine - ${index + 1}`
      return { label: `${copyVal} - ${getPrevmachineType}`, value: copyVal }
    }) : [];
    const getModelYearInput = () => {
      return (
        <div className="md-height sm-mobileView">
          {inputField(machineModelParams)}
          {inputField(yearOfmanufacture)}
        </div>
      )

    }
    function machineCondition() {
      return (
        <div className="md-height sm-mobileView">
          {inputField(machineConditionInput)}
          {cardComponent(machineConditionCard)}
        </div>
      )
    }

    //`copyData_${val + 1}`
    //copyMachineIndex_${val + 1}
    // console.log(MachineText.English['secureSemiSecure'],'secureSemiSecure);
    const selectedProofType = a8GetFunction({ object: this.props, path: `machineList.machines.machineProofType_${this.state.numberOfMachine}.valueInfo.rest`, defValue: null })
    const machineLabel = a8GetFunction({ object: MachineText, path: `${getLanguage}.secureSemiSecure.${selectedProofType}`, defValue: { labelOne: 'Upload Your', labelTwo: 'Machine Proof' } });
    const secureSemiSecureObj = MachineText[getLanguage].secureSemiSecure;
    const machineDoc = { name: `machineProofTypeImage_${this.state.numberOfMachine}`, type: 'withoutParser', labelOne: machineLabel && machineLabel.labelOne, labelTwo: machineLabel && machineLabel.labelTwo, sizeCard: 'md-box' }
    const machineProofImage = { name: `machineImage_${this.state.numberOfMachine}`, type: 'withoutParser', labelOne: '', labelTwo: IncomeText[getLanguage].IncomeVerificationWelcome.photograph_doc, sizeCard: 'md-box' }
    const wantToCopyDataObj = { centerAlign: false, spaceBetween: false, callBackHandler: () => { this.updateFooterStatus({ required: [`copyData_${this.state.numberOfMachine}`] }) }, name: `copyData_${this.state.numberOfMachine}`, labelOne: '', labelTwo: secureSemiSecureObj.copyDataFrPrevMc, sizeCard: 'xs-card', data: yesNoData };
    const selectCopyMachine = { smallText: true, centerAlign: false, spaceBetween: false, callBackHandler: () => { this.updateFooterStatus({ required: [`copyMachineIndex_${this.state.numberOfMachine}`] }) }, name: `copyMachineIndex_${this.state.numberOfMachine}`, labelOne: '', labelTwo: secureSemiSecureObj.fromWhichMc, sizeCard: 'md-card', data: gePreviousMachineCnt };
    const { mcProofTitle, machineryHypothicationTitle } = languageStr;
    let title = mcProofTitle.replace(40, this.state.numberOfMachine);
    if (['/machineDetails/machineSelectionList/cntUniqueMachine',
      "/machineDetails/machineSelectionList/wantToCopyMachineData",
      "/machineDetails/machineSelectionList/selectMachineForCopy"].includes(pathname)) title = machineryHypothicationTitle;
    // if()
    if (['/machineDetails/machineSelectionList/', '/machineDetails/machinePrice/'].includes(pathname)) title = `${machine} ${this.state.numberOfMachine} ${details}`
    const cntUniqueMachinePath = this.props.location.pathname === '/machineDetails/machineSelectionList/cntUniqueMachine' ? true : false;
    return (

      <div>
        <Header
          title={title}
          phoneICon={true}
        />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>


          <form>
            <FormSection name="machines">
              {this.props.location.pathname === "/machineDetails/machineSelectionList/" && (
                <>
                  <MachineListSelection
                    hidingNextButton={this.hideNext}
                    types={this.state.machineAllTypes}
                    parentProps={this.props}
                  />
                </>
              )}
              {this.props.location.pathname === "/machineDetails/machineOthersSelected/" && (
                <MachineOtherSelected />
              )}


              <Route exact path={'/machineDetails/machineSelectionList/cntUniqueMachine'} render={() => circleValueShow({ label: languageStr.countUniqueMachine, number: 1 })} />
              <Route exact path={'/machineDetails/machineSelectionList/modelNumber'} render={() => getModelYearInput()} />
              <Route exact path={"/machineDetails/machineSelectionList/machineCondition"} render={() => machineCondition()} />
              <Route exact path={"/machineDetails/machineSelectionList/machineryProof"} render={() => cardComponent(machineryProofParam)} />
              <Route exact path={"/machineDetails/machineSelectionList/wantToCopyMachineData"} render={() => cardComponent(wantToCopyDataObj)} />
              <Route exact path={"/machineDetails/machineSelectionList/selectMachineForCopy"} render={() => cardComponent(selectCopyMachine)} />
              <Route exact path={"/machineDetails/machineSelectionList/machineDocs"} render={() => uploaderComponent(machineDoc)} />
              <Route exact path={"/machineDetails/machineSelectionList/machineImage"} render={() => uploaderComponent(machineProofImage)} />
              <Route exact path={"/machineDetails/machinePrice/"} render={() => <MachinePriceAndManufactor
                calculateHypothecated={this.calculateHypothecatedValue}
                updatehypocount={this.updateHypothecatedCount}
              />} />
              {/* {this.props.location.pathname === "/machineDetails/machinePrice/" && (
                <MachinePriceAndManufactor
                  calculateHypothecated={this.calculateHypothecatedValue}
                  updatehypocount={this.updateHypothecatedCount}
                />
              )}
              {this.props.location.pathname === "/machineDetails/machineProof/" &&
                <MachineOwnershipProof />

              }
              {this.props.location.pathname === "/machineDetails/upload/" && (
                <MachineUpload showIcon={this.state.showSuccessIcon} />
              )} */}
            </FormSection>
          </form>
        </div>

        {/* {this.props.location.pathname === "/machineDetails/machineSelectionList/" && ( */}
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={cntUniqueMachinePath ?false :this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={45}
          />
        </div>
        {/* )} */}
        {/* {this.props.location.pathname === "/machineDetails/machineOthersSelected/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={45}
            />
          </div>
        )}
        {this.props.location.pathname === "/machineDetails/machinePrice/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={45}
            />
          </div>
        )}
        {this.props.location.pathname === "/machineDetails/machineProof/" &&
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={45}
            />
          </div>

        }
        {this.props.location.pathname === "/machineDetails/upload/" && (
          <div className="hell">
            <IncomeVerificationFooter
              hideButton={this.state.hideButton}
              disableButton={this.state.disableButton}
              gotoNextPage={this.gotoNextPage}
              gotoPreviousPage={this.gotoPreviousPage}
              footerValue={45}
            />
          </div>
        )} */}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    formValue: getFormValues("GstUserDetails")(state),
    syncErrors: getFormSyncErrors("machines")(state),
    exitingMachineCount: state.eligibilityContainer.existingCustomerValue,
    gstNumber: getFormValues("GstDetails")(state),
    bankCounts: getFormValues("bankDetails")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machineList: getFormValues("machines")(state),
    machine: state.machine,
    loginReg: state.loginReg,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    //   gstBasedLogin: data => dispatch(GstLogin(data))
    updateCount: (data) => dispatch(updateMachineCount(data)),
    decreaseCount: (data) => dispatch(DecreaseMachineCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    setMachineReachedStatus: (data) => dispatch(setMachineReachedStatus(data)),
    setInitialCount: (data) => dispatch(setInitialCount(data)),
    needtoIncrease: (data, operation) => dispatch(needtoIncreaseCount(data, operation)),
    setinitialPropertyCount: (data) => dispatch(setinitialPropertyCount(data)),
    calculateHypothecatedCount: (data) => dispatch(calculateHypothecatedCount(data)),
    setMachineHypothecatedCount: (data) => dispatch(setMachineHypothecatedCount(data)),
    // webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let machinTypeWraper = connect(mapStateToProps, mapDispatchToProps)(NumberOfMachinesIndex);

//redux form
const machineWraper = reduxForm({
  form: "machines",
  destroyOnUnmount: false,
})(machinTypeWraper);

export default withRouter(machineWraper);
