# My React Project with Ant Design

This project uses Ant Design version ^3.22.2 with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `yarn start`

Runs the app in the development mode.  
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits. You will also see any lint errors in the console.

### `yarn test`

Launches the test runner in the interactive watch mode.  
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn build`

Builds the app for production to the `build` folder.  
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.  
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `yarn eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc.) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point, you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and medium deployments, and you shouldn’t feel obligated to use this feature. However, we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).  
To learn React, check out the [React documentation](https://reactjs.org/).

## Installed Libraries

1. react-modal
2. react-otp-input
3. react-recaptcha
4. react-redux
5. react-webcam
6. redux
7. redux-devtools-extension
8. redux-form
9. redux-persist
10. redux-thunk
11. react-router-dom
12. browser-image-compression
13. antd
14. axios
15. validate.js
16. craco-less
17. less
18. a8forms-api-client

## Base URL Configuration

To change the base URL, refer to the `baseUrl.tsx` file. This file holds the re-captcha token and chatbot base URLs.

```js
import Axios from "axios";

export const isStaging = process.env.REACT_APP_BASEURL || window?.location?.href.includes("https://kinara-staging.autonom8.com/gcs/kinara-cutom-web/") ? true : false;

export const REACT_APP_BASEURL = 'https://mykinara.kinarauat.com/';
export const REACT_APP_DEV_SERVER_URL = "https://dev-server.autonom8.com/kinara-full/#/";
export const REACT_APP_CHATBOT_STAGING = 'https://livechat-staging.autonom8.com/chat/bundle.js';
export const REACT_APP_CHATBOT_PROD = 'https://livechat.autonom8.com/chat/bundle.js';
export const REACT_APP_CAPTCHA = '6Ld3uDQbAAAAANyKDBGq9aHVOKjPlKGtjfQBP0ia';
export const REACT_APP_CAPTCHA_V2 = '6LeWDDUbAAAAABbkJeuw08pSWwWujKZyAYGx6Mzm';

let baseURL = isStaging ? REACT_APP_BASEURL : 'https://mykinara.kinaracapital.com/';
export const api = Axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
  params: {}
});
export const serviceApi = Axios.create({
  baseURL: baseURL,
  headers: { "Content-Type": "application/json" },
  params: {}
});
export const loanDecisionLink = isStaging ? 'https://uatlandingpage.kinaracapital.com/' : 'https://businessloans.kinaracapital.com/';
export const APP_BASEURL = baseURL;
Environment Host URLs
Staging environment host URL: https://kinara-staging.autonom8.com/gcs/kinara-cutom-web/kinara/kc-website/staging/index.html#/
Production environment host URL: https://kinara.autonom8.com/gcs/asia.a8flowapps.autonom8.com/kinara/kc-website/prod/index.html#/
Input Field Components
Create New Input Text Field
js
Copy code
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { required, email, minLength4, minLength6 } from "../../Helper/form/Validation/Validate";

<div className="md-height sm-mobileView">
  <Field
    type="text"
    component={TextBox}
    placeholder="Type here"
    minLength={4}
    maxLength={40}
    labelOne={"label one"}
    labelTwo={"label Two"}
    validate={[required, minLength4]}
    name="owner_name"
    smallTextLabel={true}
  />
</div>
Create New Input Number Field
js
Copy code
import { TextBox } from "../../Helper/form/antdRf/antdRF";
import { required, email, minLength4, minLength6 } from "../../Helper/form/Validation/Validate";

<div className="md-height sm-mobileView">
  <Field
    name={"loanAmount"}
    type={"number"}
    component={TextBox}
    minLength={3}
    maxLength={10}
    labelOne={'label One'}
    labelTwo={'label Two'}
    maxVal={900000}
    placeholder={"Enter here"}
    validate={[required]}
    errorMsg={'Please enter valid amount'}
    moreSpace={true}
    fontBold={true}
    rupeesFormate={true}
    textAlign={'center'}
    smallTextLabel={true}
  />
</div>
Dashed Input Field
js
Copy code
import { DashedInputField } from '../Helper/form/antdRf/antdRF';
import { required, email, minLength4, minLength6 } from "../../Helper/form/Validation/Validate";

<div className="md-height sm-mobileView">
  <Field
    type="number"
    component={DashedInputField}
    labelOne={'one'}
    labelTwo={'two'}
    name={'otp'}
    maxLength={6}
    validate={[required, minLength6]}
    isNumber={true}
    smallTextLabel={false}
    placeholder={'_ _ _ _ _ _'}
  />
</div>
Custom Select Component
js
Copy code
import { BusinessTypeHandler } from "../../Helper/form/antdRf/antdRF";
import { required, email, minLength4, minLength6 } from "../../Helper/form/Validation/Validate";

<div className="md-height sm-mobileView">
  <Field
    name="select"
    component={BusinessTypeHandler}
    labelOne={"one"}
    labelTwo={"two"}
    validate={[required]}
    businessData={[
      { label: '50000', value: '50000' },
      { label: '75000', value: '75000' },
    ]}
    typeOfData={""}
  />
</div>
Circle Number Counter
js
Copy code
import IncrementDegrement from "../../Helper/form/incrementDegrement/IncrementDegrement";

<div className="md-height sm-mobileView fitMblView">
  <Field
    name="howOldYourBusiness"
    labelOne='One'
    labelTwo='two'
    component={IncrementDegrement}
  />
</div>
SDKs for Tracking
This project uses the following SDKs for tracking purposes:

Facebook Pixel Code
VWO Async SmartCode
Adjust SDK (Adjust-related JavaScript code is added in the public folder)
Google Tag Manager
Custom Font and Language Support
We use a custom font family: avenir_roman.tff, located in source/asset/fontFamily.
The project supports seven languages. All language strings are located in source/languageString, and language images are located in source/asset/images.

