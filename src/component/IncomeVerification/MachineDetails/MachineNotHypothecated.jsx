import React, { Component } from "react";
import Header from "../../Helper/header/Header";
import BankAccountCounts from "../../Helper/form/incrementDegrement/BankAccountCounts";
import IncomeVerificationFooter from "../IncomeVerificationFooter.jsx";
import { connect } from "react-redux";
import { Route, withRouter, Switch } from "react-router";
import {
  setMachineHypothecatedCount,
  calculateHypothecatedCount, willingToHypothicate,
  setInitialCount, needtoIncreaseCount
} from "../../../store/actions/MachineActionCreator";
import { webLastAccessedScreen } from "../../../store/actions/loginRegister";
import { MachineText } from '../../../assets/languageStrings/MachineDetails/Machine';
import { circleValueShow, cardComponent } from '../Helper/commonField'
import { yesNoData } from '../../../mapingValue/mapingValue';
import ModalWindow from '../../../Modal/Moda';
import Spinner from '../../Helper/spinner/Spinner'


import {
  FormSection,
  getFormValues,
  reduxForm,
  Field,
  getFormSyncErrors,
  //   isValid
} from "redux-form";
import SliderStatus from "../../Helper/statusBar/Slider";
import './machine.css'
import { allProcessVarUpdateHandler, sectionpopulatore } from "../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { a8GetFunction } from '../Helper/helper'
import { message } from "antd";
import { customeGet } from "../../MainApplicant/PutRequestForMainApplicant/PutRequestForMainApplicant";

class MachineNotHypothecated extends Component {
  constructor(props) {
    super(props);
    this.state = {
      maxValue: "",
      hideButton: false,
      disableButton: false,
      modalOpen: false,
      instanceId: a8GetFunction({ object: this.props, path: 'loginReg.instanceID', defValue: null })
    };
  }

  updateFooterStatus = ({ required = [] }) => {
    const errorArray = Object.keys(this.props.syncErrors);
    const data = a8GetFunction({ object: this.props, path: 'machineCount.machineAndPropertyDetails', defValue: null });
    const isValueAvailable = required.every((variable) => data && data[variable] && data[variable].value);
    const isError = errorArray.length && required.some(v => errorArray.includes(v)) && isValueAvailable ? true : false;
    this.setState({ disableButton: !isError && isValueAvailable ? false : true })
  }
  componentDidMount() {
    if (this.props.location) {
      if (this.props.loginReg !== undefined) {
        let path = this.props.loginReg.webLast_accessed_screen;
        if (path !== this.props.location.pathname) {
          this.props.webLastAccessedScreen(this.props.location.pathname);
        }
      }
    }
    if (this.props.machineCount) {
      if (this.props.machineCount.machineAndPropertyDetails !== undefined) {
        if (this.props.machineCount.machineAndPropertyDetails.machineryCount !== undefined) {
          this.setState({
            maxValue: this.props.machineCount.machineAndPropertyDetails.machineryCount.value.Year,
          });
        }
        if (
          this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !== undefined
        ) {
          this.props.calculateHypothecatedCount(
            this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year
          );
        }
      }
    }
    this.updateButtonStatus()
  }
  updateButtonStatus = () => {
    switch (this.props.location.pathname) {
      case '/machineDetails/notHypothecated/willingToHypothicate':
        this.updateFooterStatus({ required: ['willingToHypothecateMachine'] });
        break;
      case '/machineDetails/notHypothecated/HowManyMcwillingToHypothicate':
        this.updateFooterStatus({ required: ['No_Machine_willing_to_Hypothecate', 'willingToHypothecateMachine'] });
        break;
      default:
        this.setState({ disableButton: false });
        break;
    }
  }
  componentDidUpdate(prevProps) {
    const path = this.props.location.pathname;
    if (prevProps !== this.props && ['/machineDetails/notHypothecated/willingToHypothicate', '/machineDetails/notHypothecated/HowManyMcwillingToHypothicate'].includes(path)) this.updateButtonStatus();
    if(prevProps.location.pathname !== path)this.props.webLastAccessedScreen(path);
    if (
      prevProps.machineCount.machineAndPropertyDetails !==
      this.props.machineCount.machineAndPropertyDetails
    ) {
      if (
        this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount !== undefined
      ) {
        this.props.setMachineHypothecatedCount(
          this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year
        );
        // this.props.calculateHypothecatedCount(this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year)
      }
    }
  }
  gotoPreviousPage = () => {
    switch (this.props.location.pathname) {
      case "/machineDetails/notHypothecated/":
        this.props.history.push("/machineDetails");
        break;
      case '/machineDetails/notHypothecated/availableMachineCnt':
        this.props.history.goBack();
        break;
      case '/machineDetails/notHypothecated/willingToHypothicate':
        this.props.history.goBack();
        break;
      case '/machineDetails/notHypothecated/HowManyMcwillingToHypothicate':
        this.props.history.goBack();
        break;

      default:
        return this.props.history.goBack();
    }
  };
  updateAllVariable = async () => {
    this.setState((prevState) => {
      return {
        ...prevState,
        modalOpen: true
      }
    })
    const variableList = Object.entries(this.props.machineCount.machineAndPropertyDetails);
    const typeInfo = { valueInfo: {}, type: 'String' };
    const updateList = {assetsOwned:{value:JSON.stringify(['MACHINE']),type:'String',valueInfo:{}},newMachineDetails:{value:'true',...typeInfo}};
    let totalMc;
    for (let [key, value] of variableList) {
      switch (key) {
        case 'machineryCount':
          const totalCnt = totalMc = value?.value?.Year;
          updateList['No_Machine_Owned'] = { value: totalCnt, ...typeInfo }
          updateList['No_Machine_Owned'] = { value: totalCnt, ...typeInfo }
          break;
        case 'machineHypothecatedCount':
          updateList['No_Machine_Hypothecated'] = { value: totalMc - value?.value?.Year, ...typeInfo }
          updateList['No_Machine_Available_for_Hypothecation'] = { value:value?.value?.Year, ...typeInfo }
          break;
        case 'No_Machine_Available_for_Hypothecation':
        case 'willingToHypothecateMachine':
        case 'No_Machine_willing_to_Hypothecate':
          updateList[key] = { value: value?.valueInfo?.value || value.value, ...typeInfo }
          break;
        default:
          updateList['No_Machine_Owned'] = { value: value?.Year, ...typeInfo }
          break;
      }

    }
    const machineCnt = customeGet(this.props.machineCount,'machineAndPropertyDetails.machineHypothecatedCount.value.Year',null)
    if(this.props.location.pathname === '/machineDetails/notHypothecated/' && !machineCnt) updateList['No_Machine_Available_for_Hypothecation'] = { value: 0, ...typeInfo }
    const updateResp = await allProcessVarUpdateHandler(this.state.instanceId, updateList);
    this.setState((prevState) => {
      return {
        ...prevState,
        modalOpen: false
      }
    })
    return updateResp;
  }
  gotoNextPage = async () => {
    switch (this.props.location.pathname) {
      case "/machineDetails/notHypothecated/":
        if (this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount === undefined) {
          await this.updateAllVariable()
          this.props.history.push("/propertyDetails");
        } else if (this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year === 0) {
          await this.updateAllVariable()
          this.props.history.push("/propertyDetails");
          
        } else if (this.props.machineCount.machineAndPropertyDetails.machineHypothecatedCount.value.Year !== 0) {
          if (this.props.machine.statusForMachineReached === true) {
            this.props.setInitialCount(this.props.machine.count);
            this.props.needtoIncreaseCount(this.props.machine.count, 'inc');
          } else if (this.props.machine.count === 0) {
            this.props.setInitialCount(this.props.machine.count + 1);
            this.props.needtoIncreaseCount(this.props.machine.count + 1, 'inc');
          } else {
            this.props.setInitialCount(this.props.machine.count);
            this.props.needtoIncreaseCount(this.props.machine.count, 'inc');
          }
          sectionpopulatore('machineAndPropertyDetails', { No_Machine_Available_for_Hypothecation: { type: 'String', valueInfo: {}, value: this.props?.machine?.HypothecatedCount } }, this.props)
          this.props.history.push("/machineDetails/notHypothecated/availableMachineCnt")
          // this.props.history.push("/machineDetails/machineSelectionList/");
        }

        break;
      case "/machineDetails/notHypothecated/availableMachineCnt":
        this.props.history.push("/machineDetails/notHypothecated/willingToHypothicate");
        break;
      case "/machineDetails/notHypothecated/willingToHypothicate":
        const hypothicateDesign = a8GetFunction({ object: this.props, path: 'machineCount.machineAndPropertyDetails.willingToHypothecateMachine.value', defValue: null });

        if (hypothicateDesign.toUpperCase() === 'NO') {
          const resp = await this.updateAllVariable();
          if (resp) this.props.history.push("/propertyDetails");
          else message.info('Something went wrong');
        }
        else this.props.history.push('/machineDetails/notHypothecated/HowManyMcwillingToHypothicate');
        /// 

        break;
      case '/machineDetails/notHypothecated/HowManyMcwillingToHypothicate':
        this.props.setInitialCount(1);
        this.props.needtoIncreaseCount(1, 'inc');
        // No_Machine_willing_to_Hypothecate
        const data = a8GetFunction({ object: this.props, path: 'machineCount.machineAndPropertyDetails.No_Machine_willing_to_Hypothecate.valueInfo.value', defValue: null });
        const resp = await this.updateAllVariable();
        
        if (resp) {

          this.props.willingToHypothicate(data)
          this.props.history.push("/machineDetails/machineSelectionList/");
        }
        else message.info('Something went wrong');

        // this.props.history.push("/machineDetails/notHypothecated/cntUniqueMachine");
        break
      case "/machineDetails/notHypothecated/cntUniqueMachine":
        this.props.history.push('/machineDetails/notHypothecated/modelNumber')
        break;
      case '/machineDetails/notHypothecated/modelNumber':
        this.props.history.push("/machineDetails/notHypothecated/machineConditon")
        break;
      case '/machineDetails/notHypothecated/machineConditon':
        this.props.history.push("/machineDetails/notHypothecated/machineryProof")
        break;
      default:
        return null;
    }
  };
  render() {
    const path = this.props.location.pathname;
    let languageSelection = {}
    if (this.props.loginReg !== undefined) {
      if (this.props.loginReg.selectLanguage.valueInfo) {
        if (this.props.loginReg.selectLanguage.valueInfo.currentLanguage) {
          languageSelection = MachineText[this.props.loginReg.selectLanguage.valueInfo.currentLanguage]["MachineNotHypothecated"]
        }
      }
    }
    const getLanguage = a8GetFunction({object:this.props,path:'loginReg.selectLanguage.valueInfo.currentLanguage',defValue:'English'})
    const languageStr = MachineText[getLanguage]?.machineStokeLabels;
    const areYouWillingToHypothicate = { centerAlign: true, spaceBetween: false, callBackHandler: () => { }, name: 'willingToHypothecateMachine', labelOne: languageStr.willingToHypothicate, labelTwo: '', sizeCard: 'xs-card', data: yesNoData }
    const hypothicateCnt = new Array(this.props?.machine?.HypothecatedCount).fill(1)
    const availableHypothecateList = hypothicateCnt ? hypothicateCnt.map((v, i) => i !== hypothicateCnt.length - 1 || hypothicateCnt.length === 1 ? { value: i + 1, label: `${i + 1} Machines` } : { value: i + 1, label: `All Machines` }).sort((a, b) => b.value - a.value) : [];
    const hypothicateAvail = { centerAlign: false, spaceBetween: false, callBackHandler: () => { }, name: 'No_Machine_willing_to_Hypothecate', labelOne: languageStr.howManyMachineWillingToHypothicate, labelTwo: '', sizeCard: 'sm-card', data: availableHypothecateList }

    const homePath = path === '/machineDetails/notHypothecated/' ? true : false;
    let title = languageSelection["header"]

    const hypothicatePah = ['/machineDetails/notHypothecated/willingToHypothicate','/machineDetails/notHypothecated/HowManyMcwillingToHypothicate']
    if(hypothicatePah.includes(path)) title = languageStr.machineryHypothicationTitle;
    return (
      <div>
        <Header title={title} phoneICon={true} />
        <div className="document_container isSliderTopTrue">
          <div className="status_slider_top">
            <SliderStatus step={5} value={25} />
          </div>
          <div
            style={{
              marginTop: homePath ? "3%" : 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              width: "286px",

            }}
          >
            <span className="notHypo" style={{ display: homePath ? 'block' : 'none' }}>{languageSelection["notHypothecated"]}</span>
            <br />
            <form>
              <FormSection name="machineAndPropertyDetails">

                <Switch>
                  <Route exact path={"/machineDetails/notHypothecated/"} render={() => <Field
                    name="machineHypothecatedCount"
                    component={BankAccountCounts}
                    maxVal={this.state.maxValue}
                    label={""}
                  />} />
                  <Route exact path={"/machineDetails/notHypothecated/availableMachineCnt"} render={() => circleValueShow({ label: languageStr.numberOfMcAvail, number: this.props?.machine?.HypothecatedCount, name: 'No_Machine_Available_for_Hypothecation' })} />
                  <Route exact path={"/machineDetails/notHypothecated/willingToHypothicate"} render={() => cardComponent(areYouWillingToHypothicate)} />
                  <Route exact path={'/machineDetails/notHypothecated/HowManyMcwillingToHypothicate'} render={() => cardComponent(hypothicateAvail)} />
                  {/* {cardComponent(hypothicateAvail)} */}
                </Switch>

              </FormSection>
            </form>
          </div>
        </div>
        <div className="hell">
          <IncomeVerificationFooter
            hideButton={this.state.hideButton}
            disableButton={this.state.disableButton}
            gotoNextPage={this.gotoNextPage}
            gotoPreviousPage={this.gotoPreviousPage}
            footerValue={45}
          />
        </div>
        {this.state.modalOpen ? (
          <ModalWindow closeModal={() => this.setState((prevState) => {
            return { ...prevState, modalOpen: false }
          })} spinner={<Spinner />}>
            {""}
          </ModalWindow>) : ("")}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    //reducer props to state
    formValue: getFormValues("GstUserDetails")(state),
    syncErrors: getFormSyncErrors("machineAndPropertyDetails")(state),

    gstNumber: getFormValues("GstDetails")(state),
    bankCounts: getFormValues("bankDetails")(state),
    machineCount: getFormValues("machineAndPropertyDetails")(state),
    loginReg: state.loginReg,
    machine: state.machine,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    setMachineHypothecatedCount: (data) => dispatch(setMachineHypothecatedCount(data)),
    webLastAccessedScreen: (data) => dispatch(webLastAccessedScreen(data)),
    calculateHypothecatedCount: (data) => dispatch(calculateHypothecatedCount(data)),
    setInitialCount: (data) => dispatch(setInitialCount(data)),
    needtoIncreaseCount: (data) => dispatch(needtoIncreaseCount(data)),
    willingToHypothicate: (data) => dispatch(willingToHypothicate(data)),
  };
};

let machineHypoWraper = connect(mapStateToProps, mapDispatchToProps)(MachineNotHypothecated);

//redux form
const WraperMachineHypothecated = reduxForm({
  form: "machineAndPropertyDetails",
  destroyOnUnmount: false,
})(machineHypoWraper);
export default withRouter(WraperMachineHypothecated);
