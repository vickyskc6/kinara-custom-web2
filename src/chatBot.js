/* eslint-disable no-undef */

import { isStaging } from './baseUrl/baseUrl';
import { adjustSDKToken, adjustEventId, verloopChatBotConfig } from './constant/Api';
import { adjustEventLogAction } from './store/actions/loginRegister';
export function chatscriptLoad() {
  // we used verloop chatbot  that is why we did not call the a8chat
  if (!isStaging) {
    let gAnalytics = document.createElement('script')
    gAnalytics.src = 'https://www.googletagmanager.com/gtag/js?id=UA-143236757-2';
    gAnalytics.type = 'text/javascript';
    gAnalytics.async = true;
    document.head.append(gAnalytics)
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', 'UA-143236757-2');
  }

}

export function chatBotThemeLoadHandler(mobileNumber, pageUrl, chatBotData) {
  const { url, id } = verloopChatBotConfig()
  if (!window?.Verloop) {
    (function (w, d, s, u) {
      w.Verloop = function (c) { w.Verloop._.push(c) }; w.Verloop._ = []; w.Verloop.url = u;
      var h = d.getElementsByTagName(s)[0], j = d.createElement(s); j.async = true;
      j.src = url + '/script.min.js';
      h.parentNode.insertBefore(j, h);
    })(window, document, 'script', url);

  }

  if (window.Verloop && window.location.href.includes('/customer-care')) {
    //  verloop **** start
    let widget = document.querySelector('.verloop-widget');
    if (widget) widget.style.display = 'block';
    const data = {
      recipe: pageUrl,
      customFields: {
        mobileNumber,
        ...chatBotData
      },
    }
    console.log(data, 'data')
    if (!window.chatExecute) {
      Verloop(function () {
        this.setRecipe(id);
        console.log(mobileNumber, 'mobileNumber')
        this.setUserParams({
          name: "",
          email: "",
          phone: mobileNumber,
        });
        this.setCustomField("url", pageUrl, { scope: "user" });
      });
      window.chatExecute = true;
    } else {

      Verloop(function () {
        const uuid = generateUUID()
        this.setUserId(uuid);
        this.setUserParams({
          name: "",
          email: "",
          phone: mobileNumber,
        });
        this.setCustomField("url", pageUrl, { scope: "user" })
        this.setRecipe(id);
        this.closeWidget();
      })
      // Verloop(function () {
      //   this.logout();
      //   this.onLogoutComplete(function () {
      //     console.log(mobileNumber, 'mobileNumber')
      //     Verloop(function () {
      //       this.setUserParams({
      //         name: "",
      //         email: "",
      //         phone: mobileNumber,
      //       });
      //       this.setCustomField("url", pageUrl, { scope: "user" })
      //       this.setRecipe(id);
      //     })
      //   })
      // })
    }


    //  verloop **** end

  } else {

    Verloop(function () {
      const uuid = generateUUID()
      this.setUserId(uuid);
      this.setUserParams({
        name: "Jay",
        email: "",
        phone: mobileNumber,
      });
      this.setCustomField("url", pageUrl, { scope: "user" })
      this.closeWidget();
    })

  }
}

function generateUUID() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    // Use the crypto module to generate a UUID
    return crypto.randomUUID();
  } else {
    // Fallback to pseudo-random UUID generation
    const randomHex = () => Math.floor(Math.random() * 16).toString(16);
    const uuid = ["xxxxxxxx", "xxxx", "4xxx", "yxxx", "xxxxxxxxxxxx"]
      .map((pattern) => {
        switch (pattern) {
          case "x":
            return randomHex();
          case "y":
            return (8 | (Math.random() * 4)).toString(16);
          default:
            return pattern;
        }
      })
      .join("");
    return uuid;
  }
}

export function logOutChatbot({ mobileNumber, url }) {


}

export const invokeChatBotProgramtically = (delay = 300,) => {
  setTimeout(() => {
    if (window.Verloop && Verloop) {
      let widget = document.querySelector('.verloop-widget');
      if (widget) widget.style.display = 'none';
      Verloop(function () { this.closeWidget(); });


    }
  }, delay);

}

export const chatBotUrlUpdateList = (pathName, eligibilityStatus) => {

  if (pathName.includes('/coApplicant') && !pathName.includes('coApplicantProceed') && !pathName.includes('/coApplicant/coApplicantResiAddressProof')) return 'KYC Partners';
  switch (pathName) {
    case "/acknowledgement":
      return "Acknowledgement Page";
    case "/eligibilityCheck":
      return "Welcome Page";
    case "/eligibilityCheck/businessType":
      return "Business Type";
    case "/eligibilityCheck/mainSector":
      return "Business Sector";
    case "/eligibilityCheck/specificSector":
      return "Business Sector";
    case "/eligibilityCheck/howOldYourBusiness":
      return "Business Vintage";
    case "/eligibilityCheck/averageTurnOver":
      return "Monthly TurnOver Page";
    case "/eligibilityCheck/requiedLoanAmound":
      return "Required Loan Amount";
    case "/eligibilityCheck/preferredEmi":
      return "Preferred EMI Page";
    case "/eligibilityCheck/PurposeOfYourLoan":
      return "Purpose of Loan Page";
    case "/eligibilityCheck/eligibilityCheckStatus":
      if (eligibilityStatus === false) {
        return "Eligibility Check Failed Page";
      } else return "Eligibility Complete Page";
    // case '/mainApplicant':
    // case '/mainApplicant/':
    //   return 'Business Registration';
    case '/mainApplicant/highestEducationLevel':
      return 'KYC Main Applicant – Higher Education';
    case '/mainApplicant/coApplicantProceed':
    case '/mainApplicant/chooseCoApplicant':
      return 'KYC Main Applicant – Co Applicant selection';
    case '/mainApplicant/howManyPartnersYouHave':
      return 'KYC Partners';
    case '/mainApplicant/documentLists':
    case '/mainApplicant/currenResidentAddressProof':
      return 'KYC Main Applicant';
    case '/coApplicant/coApplicantResiAddressProof':
      return 'KYC Co-Applicant';
    case '/businessDetails':
      return 'Business Registration ';

    default:
      return "";
  }
};

export function facebookPixels(status) {
  if (typeof window !== "undefined") {
    if (window.fbq != null) {
      window.fbq("trackCustom", "A8Lead", {
        eligiblityStatus: status === true ? "EligiblitySuccess" : "EligiblityFailure",
      });
    }
  }
}



//mobile device css class add 
export function addMobileViewCssClass(mbileDevice) {
  //  if(!mbileDevice)return '';
  const getElement = document.querySelector('.md-height');
  if (getElement) getElement.classList.add('mobileViewCenter')
}
export function addMobileCssStyles(mbileDevice) {
  if (!mbileDevice) return '';
  const getElement = document.querySelector('.md-height');
  setTimeout(() => {
    if (!getElement) addMobileCssStyles(true)

  }, 1000)
  const getElementContainer = document.querySelector('.document_container');
  if (getElement) getElement.classList.add('mobileHeight')
  if (getElementContainer) getElementContainer.classList.add('mobileDoc_container')
}


export function disabelPageIntraction(disabled) {
  const isDisabled = disabled ? 'none' : '';
  const element = document.querySelector('.title');
  if (element) element.style.pointerEvents = isDisabled;
}


//google analytics event tracking KCS-T1379
export function googleAnalyticsEventTracking() {
  ga("send", "event", "SCAT - Register Now", "Click", "Label", "Value");
}

export function getPlatform() {
  // if(true)return 'autonom8'
  const platformString = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.userAgent
  if (/iPad|iPhone|iPod/.test(platformString)) { return 'ios' }
  if (/Android/.test(platformString)) { return 'android' }
}


// adjust SDK integration logic
export async function adjustConfig() {
  try {


    const platform = getPlatform()
    if (platform) {
      console.log('setupAdjustBridge -> called, setup->')
      // **************
      let adjustConfig = await configureAdjust();
      console.log(adjustConfig, 'adjustConfig')
      if (!adjustConfig) return {status:false,message:"Caught an error in the adjustConfig method"};
      if (platform === 'ios') {
        Adjust.appDidLaunch(adjustConfig);
        return { status: true, message: 'The iOS platform calls the Adjust.appDidLaunch function.' }
      } else if (platform === 'android') {
        console.log('Adjust.onCreate(adjustConfig) -> called')
        Adjust.onCreate(adjustConfig);
        return { status: true, message: "The Android platform calls the Adjust.onCreate function." }
      }
      // **************
    }
    return { status: false, message: 'This isn\'t an iOS or Adroit platform.' };
  } catch (error) {
    console.log(error.message)
    return { status: false, message: error.message };
  }
}

async function configureAdjust() {

  try {

    let environment = isStaging ? AdjustConfig.EnvironmentSandbox : AdjustConfig.EnvironmentProduction;
    let adjustConfig = new AdjustConfig(adjustSDKToken, environment);
    adjustConfig.setLogLevel(AdjustConfig.LogLevelVerbose);
    adjustConfig.setUrlStrategy(AdjustConfig.UrlStrategyIndia);
    adjustConfig.setOpenDeferredDeeplink(true) // Just for test, is true by default.

    adjustConfig.setAttributionCallback(function (attribution) {
      console.log('Tracker token = ' + attribution)
    })

    adjustConfig.setEventSuccessCallback(function (eventSuccess) {
      console.log('Message = ' + eventSuccess)
    })

    adjustConfig.setEventFailureCallback(function (eventFailure) {
      console.log('Message = ' + eventFailure)
    })

    adjustConfig.setSessionSuccessCallback(function (sessionSuccess) {
      console.log('Message = ' + sessionSuccess)
    })

    adjustConfig.setSessionFailureCallback(function (sessionFailure) {
      console.log('Message = ' + sessionFailure)
    })

    adjustConfig.setDeferredDeeplinkCallback(function (deferredDeeplink) {
      console.log('Deferred deeplink:\n' + deferredDeeplink)
    })
    console.log('configureAdjust finish -> called')
    return adjustConfig
  } catch (error) {
    console.log(error.message, 'adjust config error')
    return false
  }
}


export function adjustEventLogging(params) {
  const { dispatch } = params;
  try {


    if (!getPlatform() || !window.AdjustBridge) return dispatch(adjustEventLogAction({ "isAndroidPlatform": 'This isn\'t an iOS or Adroit platform.' }));
    const { eventName, eventType, ...rest } = params;
    // event logging ********
    const eventId = adjustEventId[eventName]
    let adjustEvent = new AdjustEvent(eventId);
    const isCustom = ['campaign_info', 'applicationId'].includes(eventName)
    if (isCustom) {
      //customer parameter is passed  --eventName will be applicationId  -- rest.data  will be KN6780643
      adjustEvent.addCallbackParameter(eventName, rest.data);
    } else {
      //onclick and on page load event will be call
      adjustEvent.addCallbackParameter(eventType, eventName);
    }
    Adjust.trackEvent(adjustEvent);
    console.log(eventType, eventName)
    return dispatch(adjustEventLogAction({ [eventName]: `${eventType} event triggers the Adjust.trackEvent method to be called.` }));
  } catch (error) {
    return dispatch(adjustEventLogAction({ [params.eventName]: error.message }));

  }
  // event logging ********
}

//external device id
export function setExternalData(id, dispatch) {
  try {

    if (getPlatform() && AdjustConfig) {
      const eventId = adjustEventId['confirm_otp']
      let adjustEvent = new AdjustEvent(eventId);
      adjustEvent.addCallbackParameter('application_id', String(id));
      adjustEvent.addCallbackParameter('Click', 'confirm_otp');
      Adjust.trackEvent(adjustEvent);
      console.log('application id event called')
      return dispatch(adjustEventLogAction({ 'application_id': `set external device id method called app id ${id}` }));
      // adjustEventLogging({ eventName: 'applicationId', eventType: 'application Id', data: id })
    } else return dispatch(adjustEventLogAction({ 'application_id': `This isn't an iOS or Adroit platform. (OR) AdjustConfig not available ${id}` }));
  } catch (error) {
    return dispatch(adjustEventLogAction({ 'application_id': `${error.message} ${id}` }));
  }
}



window.addEventListener("message", receiveMessage, false);
if (!getPlatform()) window.removeEventListener('message', receiveMessage)
function receiveMessage(event) {
  // Handle the received message here
  console.log("Received message: " + event.data);

  if (event.data && !checkPostMsgStatus({ name: 'downloadStatus' })) localStorage.setItem('downloadStatus', typeof event.data === 'string' ? event.data : JSON.stringify(event.data))
}

export function checkPostMsgStatus({ name }) {
  const getItem = localStorage.getItem(name);
  if (!getItem) return false;
  const parseData = JSON.parse(getItem);
  if (parseData && parseData.data === true) return true;
  else return false
}


export const persitVariableVar = () => {
  return JSON.parse(localStorage.getItem('persist:root'))
}