import React, { useEffect } from "react";
import "./languageList.css";
import { selectLanguage } from "../../../../store/actions/loginRegister";
import { connect, useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";
import { isMobileDevice } from "../../../ElegibilityCheck/PutRequestForEligibilityCheckSection/putRequiestForEligibilityCheckSection";
import { adjustEventLogging } from "../../../../chatBot";
import { eligibilityProcessVarUpdate } from "../../../../store/actions/EligibilityCheck";
import { language } from "../../../../mapingValue/mapingValue";

interface Props { languageVal?: any; selectLang?: any; }


const LanguageList = ({ selectLang, languageVal }: Props) => {
  let history = useHistory();
  const dispatch = useDispatch()

  const selectOneLanguageHandler = (lang: any, PascalCase: string): any => {
    selectLang({ value: lang.value, type: 'String', valueInfo: { currentLanguage: PascalCase } });
    const selectedLang = lang.label.toLowerCase();
    adjustEventLogging({ eventName: `language_selection_${selectedLang}`, eventType: 'Click',dispatch })
    dispatch(eligibilityProcessVarUpdate("eligibilityPrefferedLanguageValue", lang.label, "String"));

    return history.push("/mobileNumber");

  };
  // const [state, setState] = useState<Array<{ label: string, value: string }>>([])
  useEffect(() => {
    // getMdmDatas({ name: 'a8Language', query_type: "PREFERRED LANGUAGE" }).then(resp => {
    //   const sortedData = resp.sort((a: any, b: any) => {

    //     if (a.label > b.label) return 1;
    //     if (a.label < b.label) return -1;
    //     return 0

    //   })
    //   setState(sortedData);
    // }).catch((e) => console.log(e))

  }, [])
  const isMobileView = isMobileDevice()
  const languageHeight = isMobileView ? 'mobileLangList' : '';
  return (
    <div className="languages">
      {language?.map((lang: any) => {
        const PascalCase = lang.label.charAt(0) + lang.label.slice(1).toLowerCase()
        return (
          <div
            id={languageVal.selectLanguage && languageVal.selectLanguage.value === lang.value ? 'background_red' : ''}
            className={`list ${languageHeight}`}
            key={lang.value}
            onClick={() => selectOneLanguageHandler(lang, PascalCase)}
          >
            {lang.language}
          </div>
        );
      })}
      {/* {!state.length&&<h3>Loading ....</h3>} */}
    </div>
  );
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    selectLang: (language: object) => dispatch(selectLanguage(language)),
  };
};

const mapStateToProps = (state: any) => {
  return {
    languageVal: state.loginReg
  }
}
export default connect(mapStateToProps, mapDispatchToProps)(LanguageList);
