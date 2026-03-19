import { IncomeText } from "../../assets/languageStrings/IncomeVerification/incomeText";
import { MachineText } from "../../assets/languageStrings/MachineDetails/Machine";
import { LoanText } from "../../assets/languageStrings/LoanApproval/loanApproval";
export const LanguageCheck = (loginReg, nameOfComponent, type) => {
  let languageSelection = {};
  if (loginReg !== undefined && loginReg.selectLanguage.valueInfo && loginReg.selectLanguage.valueInfo.currentLanguage) {
    if (type === undefined) {
      languageSelection =
        IncomeText[loginReg.selectLanguage.valueInfo.currentLanguage][nameOfComponent];
    } else if (type === "machine") {
      languageSelection =
        MachineText[loginReg.selectLanguage.valueInfo.currentLanguage][nameOfComponent];
    }


  }
  return languageSelection;
};

export const LoanLanguageStrings = (language, type) => {
  if (language !== "") {
    return LoanText[language];
  }
}
