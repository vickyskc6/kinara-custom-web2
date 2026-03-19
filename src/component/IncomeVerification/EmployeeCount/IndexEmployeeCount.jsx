import React, { Component } from "react";
import Header from "../../Helper/header/Header";

import IncomeVerificationFooter from "../IncomeVerificationFooter.jsx";
import { connect } from "react-redux";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { withRouter } from "react-router";
import { FormSection, getFormValues, reduxForm } from "redux-form";
import EmployeTypes from "./EmployeeTypes.jsx";
import {
  processVariableUpdate,
  documentProofDataUpdateHandler,
} from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import {
  // assignTaskToFieldAgent,
  // currentStageUpdate,
  formSubmitTastCompletionReq,
  // getSpokeValues,
} from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import SliderStatus from "../../Helper/statusBar/Slider";
import { allShotUpdateVariable } from "../../../store/actions/IncomeVerificationActionCreator";
import { customeEventTillBusinessDetailsData } from "../../BusinessDetails/businessDetailsServices/BusinessDetailsServices";
import {
  eligibilityCheckTaskComplete,
  eligibilityCheckTaskCompleteUrl, pushDataDW, getAllValuesForParticularInstance
} from "../../../constant/Api";
import { setinitialPropertyCount } from "../../../store/actions/PropertyActionCreator";
import "./employee.css";
import "../index.css";
import { api, isStaging, serviceApi } from "../../../baseUrl/baseUrl";
import { CustomEventLogger } from "../../../CustomEventLogger/CustomEventLogger";
import { LanguageCheck } from '../LanguageCheck';
import { loanDecisionLink } from '../../../baseUrl/baseUrl';
import { allProcessVarUpdateHandler } from '../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection'
import { customeGet } from '../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant'
import { message } from "antd";

class IndexEmployeeCount extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hideButton: false,
      disableButton: false,
      overAllMachineCount: 0,
      overAllPropertyCount: 0,
    };
  }
  setLocation = () => {
    let path = this.props.loginReg.webLast_accessed_screen;
    if (path !== this.props.location.pathname) {
      this.props.webLastAccessedScreen(this.props.location.pathname);
    }
  };
  componentDidMount() {
    this.props.history.listen((newLocation, action) => {

      if (action === "POP" && newLocation.pathname !== "/propertyDocument" && !this.props.eligibilityContainer.existingCustomerValue.hasOwnProperty("businessEntity")) {
        // this.props.history.go(1);
      }
    });
    this.setLocation();
    if (
      this.props.machineCount &&
      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount &&
      this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year !== 0
    ) {
      this.setState({
        overAllMachineCount: this.props.machineCount.machineAndPropertyDetails
          .machineHypothecatedCount.value.Year,
      });
    }
    if (
      this.props.machineCount &&
      this.props.machineCount.machineAndPropertyDetails.PropertyCount &&
      this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year !== 0
    ) {
      this.setState({
        overAllPropertyCount: this.props.machineCount.machineAndPropertyDetails.PropertyCount.value
          .Year,
      });
    }
    // if (this.props.employeeCount) {
    //   if (this.props.employeeCount.maleEmployeeCount) {
    //     this.setState({
    //       disableButton: this.props.employeeCount.maleEmployeeCount.value.Year === 0 ? true : false,
    //     });
    //   } else if (this.props.employeeCount.femaleEmployeeCount) {
    //     this.setState({
    //       disableButton:
    //         this.props.employeeCount.femaleEmployeeCount.value.Year === 0 ? true : false,
    //     });
    //   }
    // }
  }

  componentDidUpdate(prevProps) {
    //   window.onpopstate = e => {
    //     //your code...
    //     // alert("no back")
    //     // this.props.history.push("/employeeCount")
    //  }
    if (prevProps.employeeCount !== this.props.employeeCount) {
      if (this.props.employeeCount.maleEmployeeCount) {
        if (this.props.employeeCount.maleEmployeeCount.value.Year === 0) {
          if (this.props.employeeCount.femaleEmployeeCount !== undefined) {
            if (this.props.employeeCount.femaleEmployeeCount.value.Year === 0) {
              if (this.props.employeeCount.otherEmployeeCount !== undefined) {
                if (this.props.employeeCount.otherEmployeeCount.value.Year === 0) {
                  this.setState({
                    disableButton: true,
                  });
                } else {
                  this.setState({
                    disableButton: false,
                  });
                }
              }
            } else {
              this.setState({
                disableButton: false,
              });
            }
          }
        } else if (this.props.employeeCount.maleEmployeeCount.value.Year !== 0) {
          this.setState({
            disableButton: false,
          });
        }
      } else if (this.props.employeeCount.femaleEmployeeCount) {
        this.setState({
          disableButton:
            this.props.employeeCount.femaleEmployeeCount.value.Year === 0 ? true : false,
        });
      } else if (this.props.employeeCount.otherEmployeeCount) {
        this.setState({
          disableButton:
            this.props.employeeCount.otherEmployeeCount.value.Year === 0 ? true : false,
        });
      }
    }
  }
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/employeeCount":
        const flowType = customeGet(this.props.eligibilityContainer, `processVariableUpdateList.customer_productType.value`, null) || customeGet(this.props.loginReg.discondinueCustomerData, `customer_productType.value`, null);
        const coAppCnt = customeGet(this.props.bankCounts, `bankDetails.coApplicant.value.Year`, null)
        if (flowType && flowType === 'stl') {
          if (coAppCnt) this.props.history.push('/bankDetails/coApplicant/bankCount/upload/conclude')
          else this.props.history.push('/bankDetails/coApplicant')
          return;
        }
        this.props.history.goBack();
        // return;

        if (customeGet(this.props, `machineCount.machineAndPropertyDetails.PropertyCount`, null)
        /*   this.props.machineCount !== undefined &&
          this.props.machineCount.machineAndPropertyDetails !== undefined &&
          this.props.machineCount.machineAndPropertyDetails.PropertyCount !== undefined
         */) {
          // if (this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year === 0) {
          //   this.props.history.push("/propertyDetails");
          // } else {
          //   this.props.history.push("/propertyDetails/upload/");
          // }
        } else {
          // this.props.history.push("/propertyDetails");
        }
        break;
      default:
        return null;
    }
  };

  fomrComplete = (data, type) => {
    try {
      let completeAPi = api.post(eligibilityCheckTaskCompleteUrl(data, type), {});
      console.log(completeAPi);
    } catch (error) {
      console.log(error.message);
    }
  };

  fomrSubmitHandler = async (data, type, business, process) => {
    if (this.props.loginReg !== undefined) {
      let submitFormResp = await formSubmitTastCompletionReq(data, type, business, process);
      if (submitFormResp) {
        // currentStageUpdate(this.props.loginReg.instanceID, "Document Upload");
        const getExitData = await api.get(getAllValuesForParticularInstance(this.props.loginReg.instanceID));
        serviceApi.post(pushDataDW, { ...getExitData.data });

      } else if (!submitFormResp) {
        //eligibility success and spoke value failed cased
        // setModalOpenHandler(false);
        // history.push(`${path}/kycOnProgress`);
      }
      return submitFormResp;
    }
  };

  populateFieldPopulator = (key, type, value) => {
    this.props.allShotUpdateVariable({ processVarName: key, type: type, value: value });
  };

  gotoNextPage = async () => {
    let { mainApplicantProcessVarList } = this.props.mainApplicant;
    let { processVariableUpdateList, taskCompletionStep } = this.props.eligibilityContainer;
    let { businessDetailsProcessVarList } = this.props.businessDetails;
    let { customeEventData, data, instanceID } = this.props.loginReg;

    switch (this.props.location.pathname) {
      case "/employeeCount":

        if (this.props.loginReg) {
          if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
            //machine

            // this part is to store process variable for AssetMachineType
            let AssetMachineType = [];
            let AssetMachinePrice = [];
            let AssetMachineManufact = [];
            let AssetMachinePhotos = [];

            let AssetsOwned = [];

            let AssetPropertyType = [];
            let AssetPropertyPrice = [];
            let AssetPropertyMortgaged = [];
            let AssetPropertyUpload = [];
            let NumberOfMachinesOwned = "";
            let NumberOfMachinesNotHypothecated = "";
            const machineCnt = customeGet(this.props.machineCount, 'machineAndPropertyDetails.machineryCount.value.Year', null);
            if (this.props?.stockDetails?.stockDetails?.hasOwnProperty('notHypothecatedStocks')) {
              AssetsOwned.push('STOCK')
              const isHypothicate = this.props?.stockDetails?.stockDetails?.notHypothecatedStocks.value.toUpperCase()
              processVariableUpdate(
                this.props.loginReg.instanceID,
                "notHypothecatedStock",
                isHypothicate,
                this.props.loginReg.data
              );
              processVariableUpdate(
                this.props.loginReg.instanceID,
                "willingToHypothecateStocks",
                isHypothicate,
                this.props.loginReg.data
              );
              if(isHypothicate === 'NO')processVariableUpdate(
                this.props.loginReg.instanceID,
                "stockDetailsCount",
                0,
                this.props.loginReg.data
              );
              

            }
            if (this.props.machineList) {
              if (this.props.machineList.machines !== undefined) {
                for (let i = 1; i <= this.state.overAllMachineCount; i++) {
                  if (this.props.machineList.machines[`machineryType-${i}`] !== undefined) {
                    AssetMachineType.push(
                      this.props.machineList.machines[`machineryType-${i}`].value
                    );
                  }

                  if (this.props.machineList.machines[`machineryOthersType-${i}`] !== undefined && this.props.machineList.machines[`machineryOthersType-${i}`].value !== (this.props.machineList.machines[`machineType_${i}`] && this.props.machineList.machines[`machineType_${i}`].value)) {
                    AssetMachineType.push(
                      this.props.machineList.machines[`machineryOthersType-${i}`].value
                    );
                  }
                  if (this.props.machineList.machines[`machinePrice-${i}`] !== undefined) {
                    AssetMachinePrice.push(
                      this.props.machineList.machines[`machinePrice-${i}`].value
                    );
                  }
                  if (this.props.machineList.machines[`machineManufacturer-${i}`] !== undefined) {
                    AssetMachineManufact.push(
                      this.props.machineList.machines[`machineManufacturer-${i}`].value
                    );
                  }
                  if (this.props.machineList.machines[`Machine-${i}-upload`] !== undefined) {
                    AssetMachinePhotos.push(this.props.machineList.machines[`Machine-${i}-upload`]);
                  }
                }
              }
            }
            if (this.props.machineCount !== undefined) {
              if (this.props.machineCount.machineAndPropertyDetails !== undefined) {
                if (
                  this.props.machineCount.machineAndPropertyDetails.machineryCount !== undefined
                ) {
                  NumberOfMachinesOwned = this.props.machineCount.machineAndPropertyDetails
                    .machineryCount.value.Year;
                } else {
                  NumberOfMachinesOwned = 0;
                }

                if (
                  this.props.machineCount.machineAndPropertyDetails.machineryCount !== undefined &&
                  this.props.machineCount.machineAndPropertyDetails.PropertyCount !== undefined
                ) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineryCount.value.Year !==
                    0 &&
                    this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year !== 0
                  ) {
                    AssetsOwned.push("MACHINE", "PROPERTY");
                  } else if (
                    this.props.machineCount.machineAndPropertyDetails.machineryCount.value.Year ===
                    0 &&
                    this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year !== 0
                  ) {
                    AssetsOwned.push("PROPERTY");
                  } else if (
                    this.props.machineCount.machineAndPropertyDetails.machineryCount.value.Year !==
                    0 &&
                    this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year === 0
                  ) {
                    AssetsOwned.push("MACHINE");
                  }
                } else if (
                  this.props.machineCount.machineAndPropertyDetails.machineryCount === undefined &&
                  this.props.machineCount.machineAndPropertyDetails.PropertyCount !== undefined
                ) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.PropertyCount.value.Year !== 0
                  ) {
                    AssetsOwned.push("PROPERTY");
                  } else if (
                    customeGet(this.props.machineCount, 'machineAndPropertyDetails.machineryCount.value.Year', null) === 0) {
                    AssetsOwned.push("MACHINE");
                  }
                } else if (
                  this.props.machineCount.machineAndPropertyDetails.machineryCount !== undefined &&
                  this.props.machineCount.machineAndPropertyDetails.PropertyCount === undefined
                ) {
                  if (
                    this.props.machineCount.machineAndPropertyDetails.machineryCount.value.Year !==
                    0
                  ) {
                    AssetsOwned.push("MACHINE");
                  }
                } else if (
                  this.props.machineCount.machineAndPropertyDetails.machineryCount === undefined &&
                  this.props.machineCount.machineAndPropertyDetails.PropertyCount === undefined
                ) {
                  AssetsOwned.push("MACHINE");
                }
                // above new change
                if (
                  this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !==
                  undefined
                ) {
                  NumberOfMachinesNotHypothecated = this.props.machineCount
                    .machineAndPropertyDetails.machineHypothecatedCount.value.Year;
                } else {
                  NumberOfMachinesNotHypothecated = 0;
                }
              }
            } else {

              if (machineCnt) AssetsOwned.push("MACHINE");
              NumberOfMachinesNotHypothecated = 0;
              NumberOfMachinesOwned = 0;
            }

            //propertyDetails

            if (this.props.propertyList) {
              if (this.props.propertyList.property) {
                for (let i = 1; i <= this.state.overAllPropertyCount; i++) {
                  if (this.props.propertyList.property[`propertyType-${i}`]) {
                    AssetPropertyType.push(
                      this.props.propertyList.property[`propertyType-${i}`].value
                    );
                  }
                  if (
                    this.props.propertyList.property[
                    `property-${this.props.propertyList.property[`propertyType-${i}`].value
                    }-Price-${i}`
                    ]
                  ) {
                    AssetPropertyPrice.push(
                      this.props.propertyList.property[
                        `property-${this.props.propertyList.property[`propertyType-${i}`].value
                        }-Price-${i}`
                      ].value
                    );
                  }
                  if (this.props.propertyList.property[`propertyMortgaged-${i}`]) {
                    AssetPropertyMortgaged.push(
                      this.props.propertyList.property[`propertyMortgaged-${i}`].value
                    );
                  }
                  if (this.props.propertyList.property[`Property-${i}-upload`]) {
                    AssetPropertyUpload.push(
                      this.props.propertyList.property[`Property-${i}-upload`]
                    );
                  }
                }
              }
            }

            if (this.props.loginReg) {
              if (this.props.loginReg.instanceID !== "" && this.props.loginReg.data !== "") {
                if (AssetMachineType.length !== 0) {
                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "AssetMachineType",
                    JSON.stringify(AssetMachineType),
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "AssetMachineType",
                    "String",
                    JSON.stringify(AssetMachineType)
                  );

                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "No_Machine_Owned",
                    NumberOfMachinesOwned,
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "No_Machine_Owned",
                    "String",
                    NumberOfMachinesOwned
                  );
                  let machineCount =
                   ( parseInt(NumberOfMachinesOwned) || 0) - (parseInt(NumberOfMachinesNotHypothecated) || 0);
                    console.log(machineCount)
                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "No_Machine_Hypothecated",
                    `${machineCount}`,
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "No_Machine_Hypothecated",
                    "String",
                    `${machineCount}`
                  );

                  processVariableUpdate(this.props.loginReg.instanceID, "assetsOwned", JSON.stringify(AssetsOwned), this.props.loginReg.data);
                  await this.populateFieldPopulator("assetsOwned", "String", JSON.stringify(AssetsOwned));
                } else {
                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "No_Machine_Owned",
                    `${NumberOfMachinesOwned}`,
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "No_Machine_Owned",
                    "String",
                    `${NumberOfMachinesOwned}`
                  );

                  const machineCount =
                    (parseInt(NumberOfMachinesOwned) || 0) - (parseInt(NumberOfMachinesNotHypothecated) || 0);
                    console.log(machineCount)
                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "No_Machine_Hypothecated",
                    `${machineCount}`,
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "No_Machine_Hypothecated",
                    "String",
                    `${machineCount}`
                  );

                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "assetsOwned",
                    JSON.stringify(AssetsOwned),
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "assetsOwned",
                    "String",
                    JSON.stringify(AssetsOwned)
                  );
                }
                if (AssetMachinePrice.length !== 0) {
                  for (let i = 0; i < AssetMachineType.length; i++) {
                    // console.log( AssetMachinePrice[i],`${AssetMachineType[i]}_currentMarketValue`, this.props.machineList.machines[`total-${AssetMachineType[i]}-Count`]
                    // .value,`${AssetMachineType[i]}_NoMachineCount`)
                    processVariableUpdate(
                      this.props.loginReg.instanceID,
                      `${AssetMachineType[i]}_currentMarketValue`,
                      AssetMachinePrice[i],
                      this.props.loginReg.data
                    );
                    await this.populateFieldPopulator(
                      `${AssetMachineType[i]}_currentMarketValue`,
                      "String",
                      AssetMachinePrice[i]
                    );

                    if (this.props.machineList.machines !== undefined && this.props.machineList.machines[`total-${AssetMachineType[i]}-Count`] && this.props.machineList.machines[`total-${AssetMachineType[i]}-Count`].value) {
                      processVariableUpdate(
                        this.props.loginReg.instanceID,
                        `${AssetMachineType[i]}_NoMachineCount`,
                        this.props.machineList.machines[`total-${AssetMachineType[i]}-Count`].value,
                        this.props.loginReg.data
                      );
                      await this.populateFieldPopulator(
                        `${AssetMachineType[i]}_NoMachineCount`,
                        "String",
                        this.props.machineList.machines[`total-${AssetMachineType[i]}-Count`].value
                      );
                    }
                  }
                }
                if (AssetMachineManufact.length !== 0) {
                  for (let i = 0; i < AssetMachineType.length; i++) {
                    // console.log(AssetMachineManufact[i], `${AssetMachineType[i]}_MachineManufacturer`)
                    processVariableUpdate(
                      this.props.loginReg.instanceID,
                      `${AssetMachineType[i]}_MachineManufacturer`,
                      AssetMachineManufact[i],
                      this.props.loginReg.data
                    );
                    await this.populateFieldPopulator(
                      `${AssetMachineType[i]}_MachineManufacturer`,
                      "String",
                      AssetMachineManufact[i]
                    );
                  }
                }
                if (AssetMachinePhotos.length !== 0) {
                  for (let i = 0; i < AssetMachineType.length; i++) {
                    console.log(AssetMachinePhotos[i], `${AssetMachineType[i]}_purchaseInvoiceImg`)
                    if (this.props.machineList && this.props.machineList.machines && this.props.machineList.machines[`machineOwnerShip-${i + 1}`]) {
                      let {
                        imageInfo: { imageType, imageName },
                        imageUrl,
                      } = AssetMachinePhotos[i]["valueInfo"];
                      let Imagevalue = JSON.stringify({
                        contentType: imageType,
                        fileName: imageName,
                        url: imageUrl,
                      })
                      if (this.props.machineList.machines[`machineOwnerShip-${i + 1}`].value === "Purchase Invoice") {

                        documentProofDataUpdateHandler(
                          this.props.loginReg.instanceID,
                          `${AssetMachineType[i]}_purchaseInvoiceImg`,
                          AssetMachinePhotos[i],
                          this.props.loginReg.data
                        );
                        await this.populateFieldPopulator(
                          `${AssetMachineType[i]}_purchaseInvoiceImg`,
                          "String",
                          Imagevalue
                        );
                      } else if (this.props.machineList.machines[`machineOwnerShip-${i + 1}`].value === "Sale Deed/Sale Agreement") {
                        documentProofDataUpdateHandler(
                          this.props.loginReg.instanceID,
                          `${AssetMachineType[i]}_saleAgreementImg`,
                          AssetMachinePhotos[i],
                          this.props.loginReg.data
                        );
                        await this.populateFieldPopulator(
                          `${AssetMachineType[i]}_saleAgreementImg`,
                          "String",
                          Imagevalue
                        );
                      }
                      else if (this.props.machineList.machines[`machineOwnerShip-${i + 1}`].value === "Photograph of Machinery") {
                        documentProofDataUpdateHandler(
                          this.props.loginReg.instanceID,
                          `${AssetMachineType[i]}_photographImg`,
                          AssetMachinePhotos[i],
                          this.props.loginReg.data
                        );
                        await this.populateFieldPopulator(
                          `${AssetMachineType[i]}_photographImg`,
                          "String",
                          Imagevalue
                        );
                      }
                    };
                  }
                }
                if (AssetPropertyType.length !== 0) {
                  let rmDuplicateAssetType = [];
                  new Set(AssetPropertyType).forEach((propName) =>
                    rmDuplicateAssetType.push(propName)
                  );
                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "AssetPropertyType",
                    JSON.stringify(rmDuplicateAssetType),
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "AssetPropertyType",
                    "String",
                    JSON.stringify(rmDuplicateAssetType)
                  );

                  processVariableUpdate(
                    this.props.loginReg.instanceID,
                    "assetsOwned",
                    JSON.stringify(AssetsOwned),
                    this.props.loginReg.data
                  );
                  await this.populateFieldPopulator(
                    "assetsOwned",
                    "String",
                    JSON.stringify(AssetsOwned)
                  );
                }
                if (AssetPropertyPrice.length !== 0) {
                  let price = {
                    Land_currentMarketValue: [],
                    BusinessPremise_currentMarketValue: [],
                    ResidentialPremise_currentMarketValue: [],
                  };
                  for (let i = 0; i < AssetPropertyType.length; i++) {
                    if (AssetPropertyType[i].includes("Land"))
                      price["Land_currentMarketValue"].push(AssetPropertyPrice[i]);
                    if (AssetPropertyType[i].includes("Business"))
                      price["BusinessPremise_currentMarketValue"].push(AssetPropertyPrice[i]);
                    if (AssetPropertyType[i].includes("Residential"))
                      price["ResidentialPremise_currentMarketValue"].push(AssetPropertyPrice[i]);
                  }
                  Object.keys(price).map(async (value) => {
                    let totalVal = price[value].reduce((acc, cur) => acc + parseInt(cur), 0);
                    if (totalVal) {
                      processVariableUpdate(
                        this.props.loginReg.instanceID,
                        value,
                        totalVal.toString(),
                        this.props.loginReg.data
                      );
                      await this.populateFieldPopulator(value, "String", totalVal.toString());
                    }
                  });
                }

                if (AssetPropertyMortgaged.length !== 0) {
                  let Land_isPropertyMortgaged = [],
                    BusinessPremises_isPropertyMortgaged = [],
                    ResidentialPremises_isPropertyMortgaged = [];
                  for (let i = 0; i < AssetPropertyType.length; i++) {
                    if (`${AssetPropertyType[i]}_isPropertyMortgaged`.includes("Land"))
                      Land_isPropertyMortgaged.push(AssetPropertyMortgaged[i]);
                    if (`${AssetPropertyType[i]}_isPropertyMortgaged`.includes("Business"))
                      BusinessPremises_isPropertyMortgaged.push(AssetPropertyMortgaged[i]);
                    if (`${AssetPropertyType[i]}_isPropertyMortgaged`.includes("Residential"))
                      ResidentialPremises_isPropertyMortgaged.push(AssetPropertyMortgaged[i]);
                  }
                  if (Land_isPropertyMortgaged[0]) {
                    processVariableUpdate(
                      this.props.loginReg.instanceID,
                      `Land_isPropertyMortgaged`,
                      Land_isPropertyMortgaged.includes("Yes") ? "Yes" : "No",
                      this.props.loginReg.data
                    );
                    await this.populateFieldPopulator(
                      "Land_isPropertyMortgaged",
                      "String",
                      Land_isPropertyMortgaged.includes("Yes") ? "Yes" : "No"
                    );
                  }
                  if (BusinessPremises_isPropertyMortgaged[0]) {
                    processVariableUpdate(
                      this.props.loginReg.instanceID,
                      `BusinessPremise_isPropertyMortgaged`,
                      BusinessPremises_isPropertyMortgaged.includes("Yes") ? "Yes" : "No",
                      this.props.loginReg.data
                    );
                    await this.populateFieldPopulator(
                      "BusinessPremise_isPropertyMortgaged",
                      "String",
                      BusinessPremises_isPropertyMortgaged.includes("Yes") ? "Yes" : "No"
                    );
                  }
                  if (ResidentialPremises_isPropertyMortgaged[0]) {
                    processVariableUpdate(
                      this.props.loginReg.instanceID,
                      `ResidentialPremise_isPropertyMortgaged`,
                      ResidentialPremises_isPropertyMortgaged.includes("Yes") ? "Yes" : "No",
                      this.props.loginReg.data
                    );
                    await this.populateFieldPopulator(
                      "ResidentialPremise_isPropertyMortgaged",
                      "String",
                      ResidentialPremises_isPropertyMortgaged.includes("Yes") ? "Yes" : "No"
                    );
                  }
                }
                if (AssetPropertyUpload.length !== 0) {
                  let images = {
                    BusinessPremise_saleAgreementImg: "",
                    BusinessPremise_khataCertificateImg: "",
                    BusinessPremise_latestTaxPaidReceiptImg: "",
                    BusinessPremise_allotmentLetterImg: "",
                    BusinessPremise_possessionCertificateImg: "",
                    Land_saleAgreementImg: "",
                    Land_khataCertificateImg: "",
                    Land_latestTaxPaidReceiptImg: "",
                    Land_allotmentLetterImg: "",
                    Land_possessionCertificateImg: "",
                    ResidentialPremise_saleAgreementImg: "",
                    ResidentialPremise_khataCertificateImg: "",
                    ResidentialPremise_latestTaxPaidReceiptImg: "",
                    ResidentialPremise_allotmentLetterImg: "",
                    ResidentialPremise_possessionCertificateImg: "",
                  };

                  for (let i = 0; i < AssetPropertyType.length; i++) {
                    if (AssetPropertyType[i].includes("Land")) {
                      if (
                        this.props.propertyList.property[`propertyOwnerShip-${i + 1}`] !==
                        undefined &&
                        this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value !== ""
                      ) {
                        if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Sale Deed"
                        ) {
                          images["Land_saleAgreementImg"] = AssetPropertyUpload[i];
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Khata Certificate"
                        ) {
                          images['Land_khataCertificateImg'] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Latest Tax Paid Receipt"
                        ) {
                          images["Land_latestTaxPaidReceiptImg"] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Allotment Letter"
                        ) {
                          images['Land_allotmentLetterImg'] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Possession Certificate"
                        ) {
                          images["Land_possessionCertificateImg"] = AssetPropertyUpload[i]
                        }
                      }
                    }
                    if (AssetPropertyType[i].includes("Residential")) {
                      if (
                        this.props.propertyList.property[`propertyOwnerShip-${i + 1}`] !==
                        undefined &&
                        this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value !== ""
                      ) {
                        if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Sale Deed"
                        ) {
                          images["ResidentialPremise_saleAgreementImg"] = AssetPropertyUpload[i];
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Khata Certificate"
                        ) {
                          images["ResidentialPremise_khataCertificateImg"] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Latest Tax Paid Receipt"
                        ) {
                          images["ResidentialPremise_latestTaxPaidReceiptImg"] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Allotment Letter"
                        ) {
                          images["ResidentialPremise_allotmentLetterImg"] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Possession Certificate"
                        ) {
                          images["ResidentialPremise_possessionCertificateImg"] = AssetPropertyUpload[i]
                        }
                      }

                      // images['ResidentialPremise_saleAgreementImg'] = AssetPropertyUpload[i];
                    }
                    if (AssetPropertyType[i].includes("Business")) {
                      if (
                        this.props.propertyList.property[`propertyOwnerShip-${i + 1}`] !==
                        undefined &&
                        this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value !== ""
                      ) {
                        if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Sale Deed"
                        ) {
                          images["BusinessPremise_saleAgreementImg"] = AssetPropertyUpload[i];
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Khata Certificate"
                        ) {
                          images["BusinessPremise_khataCertificateImg"] = AssetPropertyUpload[i];
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Latest Tax Paid Receipt"
                        ) {
                          images["BusinessPremise_latestTaxPaidReceiptImg"] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Allotment Letter"
                        ) {
                          images["BusinessPremise_allotmentLetterImg"] = AssetPropertyUpload[i]
                        } else if (
                          this.props.propertyList.property[`propertyOwnerShip-${i + 1}`].value ===
                          "Possession Certificate"
                        ) {
                          images["BusinessPremise_possessionCertificateImg"] = AssetPropertyUpload[i]
                        }
                      }

                      // images['BusinessPremise_saleAgreementImg'] = AssetPropertyUpload[i];
                    }
                  }
                  Object.keys(images).map(async (variable) => {
                    if (variable) {
                      documentProofDataUpdateHandler(
                        this.props.loginReg.instanceID,
                        variable,
                        images[variable],
                        this.props.loginReg.data
                      );
                      if (images[variable]) {
                        let {
                          imageInfo: { imageType, imageName },
                          imageUrl,
                        } = images[variable]["valueInfo"];
                        let imagevalueInfo = JSON.stringify({
                          contentType: imageType,
                          fileName: imageName,
                          url: imageUrl,
                        });
                        await this.populateFieldPopulator(variable, "String", imagevalueInfo);
                      }
                    }
                  });
                }
              }
            }

            if (
              this.props.employeeCount &&
              this.props.employeeCount.maleEmployeeCount !== undefined
            ) {
              // processVariableUpdate(
              //   this.props.loginReg.instanceID,
              //   "ManuallyRejected",
              //   "false",
              //   this.props.loginReg.data
              // );
              processVariableUpdate(
                this.props.loginReg.instanceID,
                "MaleEmployees",
                this.props.employeeCount.maleEmployeeCount.value.Year,
                this.props.loginReg.data
              );
              processVariableUpdate(
                this.props.loginReg.instanceID,
                "approveLoan_Response",
                "Completed",
                this.props.loginReg.data
              );
              await this.populateFieldPopulator("approveLoan_Response", "String", "Completed");
              await this.populateFieldPopulator(
                "MaleEmployees",
                "String",
                this.props.employeeCount.maleEmployeeCount.value.Year
              );
            }
            if (isStaging) {
              processVariableUpdate(
                this.props.loginReg.instanceID,
                "LoanDecisionLink",
                loanDecisionLink,
                this.props.loginReg.data
              );
              await this.populateFieldPopulator(
                "LoanDecisionLink",
                "String",
                loanDecisionLink
              );
            }
            // if (!this.props.employeeCount.hasOwnProperty('femaleEmployeeCount') &&
            //   !this.props.employeeCount.hasOwnProperty('maleEmployeeCount')) return '';
            let empvariables = Object.keys(
              this.props.employeeCount ? this.props.employeeCount : ""
            );

            const productType = this.props.loginReg.discondinueCustomerData || this.props.eligibilityContainer.processVariableUpdateList;
            if (empvariables.length || 1) {
              // let baseProp = this.props.employeeCount
              // if (empvariables.length === 1 && !baseProp[empvariables[0]]['value']['Year']) return '';
              // if (empvariables.length > 1 && !baseProp[empvariables[0]]['value']['Year']
              //   && !baseProp[empvariables[1]]['value']['Year']) return ''

              let femaleEmp = empvariables.includes('femaleEmployeeCount') ? true : false;
              let maleEmp = empvariables.includes('maleEmployeeCount') ? true : false;

              processVariableUpdate(this.props.loginReg.instanceID, "FemaleEmployees", femaleEmp ? this.props.employeeCount.femaleEmployeeCount.value.Year : '0', this.props.loginReg.data);
              await this.populateFieldPopulator("FemaleEmployees", "String", femaleEmp ? this.props.employeeCount.femaleEmployeeCount.value.Year : '0',);
              processVariableUpdate(this.props.loginReg.instanceID, "MaleEmployees", maleEmp ? this.props.employeeCount.maleEmployeeCount.value.Year : '0', this.props.loginReg.data);
              await this.populateFieldPopulator("MaleEmployees", "String", maleEmp ? this.props.employeeCount.maleEmployeeCount.value.Year : '0',);

              let businessName =
                this.props.eligiblityCheck ?
                  this.props.eligiblityCheck.eligibilityCheck.eligibile_BusinessName.value : this.props.loginReg.discondinueCustomerData['eligibile_BusinessName']['value'];
              if (productType?.customer_productType?.value !== 'lap') await this.fomrSubmitHandler(
                this.props.loginReg.data.id,
                eligibilityCheckTaskComplete.taskcomplete,
                businessName,
                "eligibile_BusinessName"
              );
              //customer_productType
              // if(!submitResp) return '';
              let { stepOne, stepTwo } = taskCompletionStep;
              let documentUploadCOmplete = new Date().toLocaleString()
              processVariableUpdate(instanceID, 'taskCompletionStatus', JSON.stringify({ eligibilityCheck: stepOne.data, KycVerification: stepTwo.data, inconVerification: documentUploadCOmplete }))
              await this.populateFieldPopulator('taskCompletionStatus', 'String', JSON.stringify({ eligibilityCheck: stepOne.data, KycVerification: stepTwo.data, inconVerification: documentUploadCOmplete }))

            }
            let CustomUpdateVariables = await customeEventTillBusinessDetailsData(
              customeEventData,
              processVariableUpdateList,
              mainApplicantProcessVarList,
              businessDetailsProcessVarList,
              this.props.incomeVerification.allIncomeVariables
            );
            CustomEventLogger("loanApplicationStatus", { ...CustomUpdateVariables }, data);

            setTimeout(async () => {
              const appProcessVarResp = await allProcessVarUpdateHandler(instanceID, this.props.incomeVerification.allIncomeVariables);
              if(appProcessVarResp) {
              if (productType?.customer_productType?.value !== 'lap') this.props.history.push("/endingPage");
              else if (productType?.customer_productType?.value === 'lap') {
                this.props.history.push('/propertyDocument');
              }
            }else message.info('Something went wrong, please try again later')
            }, 1000)
          }
        }
        break;
      default:
        return null;
    }
  };
  render() {
    let language = LanguageCheck(this.props.loginReg, "NumberOfMachineIndex", "machine");
    return (
      <div>
        <Header title={language["employeeCount"]} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={85} />
          </div>
          <div
            style={{
              marginTop: "1%",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              maxWidth: "295px",
            }}
            className='empCntContainer'
          >
            <span className="_one_header">{language["empQuestion"]}</span>
            {/* <span className="_one_header"></span> */}
            <form>
              <FormSection name="employeeCounts">
                <EmployeTypes />
              </FormSection>
            </form>
          </div>
        </div>
        <div className="hell nomineeFfooter">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={85}
          />
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    employeeCount: getFormValues("employeeCounts")(state),
    stockDetails: getFormValues("stockDetails")(state),
    loginReg: state.loginReg,
    mainApplicant: state.mainApplicant,
    eligibilityContainer: state.eligibilityContainer,
    businessDetails: state.businessDetails,
    bankCounts: getFormValues("bankDetails")(state),
    incomeVerification: state.incomeVerification,
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    machineList: getFormValues("machines")(state),
    propertyList: getFormValues("property")(state),
    // getMachinesDetails: getFormValues("machines")(state),
    eligiblityCheck: getFormValues("eligibilityCheck")(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setinitialPropertyCount: (data) => dispatch(setinitialPropertyCount(data)),
    allShotUpdateVariable: (data) => dispatch(allShotUpdateVariable(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
  };
};

let EmployeeWraper = connect(mapStateToProps, mapDispatchToProps)(IndexEmployeeCount);

//redux form
const EmployeeDetails = reduxForm({
  form: "employeeCounts",
  destroyOnUnmount: false,
})(EmployeeWraper);
export default withRouter(EmployeeDetails);
