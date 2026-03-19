import { combineReducers } from 'redux'
import { reducer as form } from 'redux-form';
import loginRegisterReducer from './loginRegisterReducer';
import EligibilityCheck from './EligibilityCheck'
import mainApplicantReducer from './mainApplicantReducer';
import coApplicantReducer from './coApplicantReducer';
import MachineTypeReducer from './MachineTypeReducer'
import PropertyReducer from "./PropertyReducer"
import BankDetailsReducer from './BankDetailsReducer'

import BusinessDetailsReducer from './BusinessDetails'
import IncomeReducer from './IncomeVerificationReducer'
import loanTypeReducer from './loanApprovalReducer';


 export const rootReducer = combineReducers({
    form:form,
    loginReg:loginRegisterReducer,
    eligibilityContainer:EligibilityCheck,
    mainApplicant:mainApplicantReducer,
    coApplicant:coApplicantReducer,
    machine:MachineTypeReducer,
    property:PropertyReducer,
    bank:BankDetailsReducer,
    businessDetails:BusinessDetailsReducer,
    incomeVerification:IncomeReducer,
    loan:loanTypeReducer
})


