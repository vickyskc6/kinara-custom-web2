export const existingCustomer: any = {
    English: {
        whoIsInvolved:'Who is involved in the business?',
        nomineeHeader:'Insurance Details',
        loanProduct:'Loan Product',
        typeOfLoan:'Type of Loan',
        lapFlow: {
            nameOfTenant:'Name of Tenant',
            referenceNumber:'Reference Number',
            rentalAgreement:'Rental Agreement',
            nocForm:'NOC from Tenant',
            TenantNumber:'Tenant ###',
            propGiftRegSixtyDaysBefore:'Is the property registered as Gift Deed/ Settlement Deed more than 60 days ago?',
            propertyIsGiftDeed:'Is the property registered as Gift Deed/ Settlement Deed?',
            numberOfTenants:'What is the total number of Tenants ?',
            coOwnerAgeBelow21:'Are any co-owners of the property aged < 21 yrs?',
            coOwnerAgeAbove70:'Are any co-owners of the property aged >70 yrs?',
            billDiscountingType:"Receivable Financing/Bill Discounting (Working Capital)",
            lapLabel:'Loan Against Property',
            stlString:"Short Term Loan",
            ltlString:'Long Term Loan',
            assetPurchase:'Asset Purchase',
            propertyHasbeenReject:{labelOne:'Your application for a loan against property has been rejected',labelTwo:'Would you like to choose a different loan type?'},
            howManyCoOwners:'How many additional property owners are there?',
            eligiblityFailStatusMsg:{
                collateralLoan:'You are just 3-steps away from getting your loan Click Next to continue'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'This property also failed eligibility',
                labelTwo:"Choose a different loan type"
            },
            Years:'Years',
            propertyDocumentTitle:'Property Documents',
            lapTitle: 'Loan Against Property',
            propertyDocument: {
                typePropertyAddress:{labelOne:'Type below the Property',labelTwo:'Address'},
                revenueDocument: {
                    labelOne: '(Khata, Patta, Chitta Adangal or 7/12)',
                    labelTwo: 'Upload Revenue Document',
                },
                encumbranceCert: {
                    labelOne: 'Upload last 15 years',
                    labelTwo: 'Encumbrance Certificate'
                },
                taxPaidReceipt: {
                    labelOne: 'Upload',
                    labelTwo: 'latest Tax Paid Receipt'
                },
                uploadSaleDeed: {
                    labelOne: 'Upload',
                    labelTwo: 'Title Deed / Sale Deed'
                },
                refrenceNum: { labelOne: 'Enter', labelTwo: 'Reference Number' }
            },
            areAllPropertyOwnerListed: 'Are all the property owners listed?',
            coAppDetails: 'Below are your Co-Applicant-1 current details in our system.',
            coAppAlsoCoOwner: 'Is this co-applicant also the Co-Owner of the house?',
            propertyEligible: { labelOne: 'This property failed the eligibility.', labelTwo: 'Would you like to pledge another property?' },
            doyouhaveOriginalPropertyDoc: 'Do you have the original property documents?',
            propertyPincode: { labelOne: '', labelTwo: 'PIN code of the property' }, //Bibek wants to change the language strings
            oldestCoOwner: 'What is the age of the oldest Co-Owner?',
            youngestCoOwner: "What is the age of the youngest Co-Owner?",
            propertyCoOwnerCnt: 'Count of the co-owners of the property?',
            currentLoanAgainstProperty: 'Is there a current loan against the property?',
            propertyDetails: 'Property Details',
            valueOfProperty: 'What is the approximate value of the property?',
            relationshipOftheProperty: 'What is the relationship of the owner(s) of the property to you?',
            collaterelProperty: 'Are you the owner of the property being offered as a collateral?',
            propertyOccupancy: 'What is the occupancy of the property being offered?',
            propertyCategory:'What is the category of the property being offered as a collateral?',
            loanAmt2to50l: {
                twoLacToFiftyLac1: 'Amount : ₹ 2 Lakh to ₹ 40 Lakh',
                twoLacToFiftyLac2: 'Tenure : 12 to 72 months',
            },
            loanAmtUpto2l: {
                twoLahk1: 'Amount: ₹ 50,000 to 2 Lakhs',
                twoLahk2: 'Tenure: <12 months',
            },
            loanAmtUpto30l: {
                aplStr:'Amount: ₹ 1 Lakh to 30 Lakhs',
                thirtyLahk1: 'Amount: ₹ 50,000 to 30 Lakhs',
                thirtyLahk2: 'Tenure: >6 months',
            },
            whatTypeLoanYouNeed: 'What type loan do you need?',
            loanType: 'Loan Type',
        },
        newFlowToExisting: {
            title: 'Existing Customer',
            messageOne: ' You are already a valued kinara customer!',
            messageTwo: 'Select Next to continue your application online.Or,call us and we will be happy to help you!',

        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'Thank you for being a valued Kinara customer!',
            pleaseEnterDetailsBelow: 'Please enter your details below to start your new application process.',
            personalPanNum: 'Personal PAN Number',
            loanIdNum: 'Customer ID (Optional)'
        },
        foreCloseDetail: {
            verifyBusinessDetails:'Verify Business Details',
            foreClouserDetails:'Foreclosure',
            gettingDetails:'Getting Details',
            IunderStand: 'I understand that my existing loan(s) may need to be foreclosed to avail a fresh loan',
            Iconsent: 'I consent to the foreclosure of the following existing loan(s) and accept the foreclosure charges communicated by the Company for such foreclosure, prior to proceeding with this loan application.',
            accountId: 'Foreclosure Loan Account ID:',
            accountLoanOutStand: 'Foreclosure Account Loan Amount Outstanding:',
            foreCloseChange: 'Foreclosure Charges:',
            totalForeCloseDeduct: 'Foreclosure Deductions:',
            exit: 'Exit'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'Please verify and update your current details',
            businessName: 'Business Name',
            businessRegAs: 'Business registered As',
            businessType: 'Business Type',
            businessSector: 'Main Business Sector',
            businessSubSector: 'Specific Business Sector'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'Below are your current details in our system',
            PanNumber: 'PAN Number',
            businessOwnerName: 'Business Owner Name',
            Dob: 'Date of Birth',
            coAppName: 'Co-Applicant Name',
            clickNext: "Click Next to continue."
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'Below are your current Co-Applicant details',
            coAppMobileNum: 'Co-Applicant Mobile Number',
            coAppEmail: 'Co-Applicant Email ID',
            ifAboveDetails: 'If the above details are correct, click Next to continue.',
            tabToEdit: 'Tap on icon to edit information'
        }

    },
    Kannada: {
        whoIsInvolved:'ವ್ಯವಹಾರದಲ್ಲಿ ಯಾರು ತೊಡಗಿಸಿಕೊಂಡಿದ್ದಾರೆ?',
        nomineeHeader:'ವಿಮೆಯ ವಿವರಗಳು',
        loanProduct:'ಸಾಲದ ಉತ್ಪನ್ನ',
        typeOfLoan:'ಸಾಲದ ವಿಧ',
        lapFlow: {
            nameOfTenant:'ಬಾಡಿಗೆದಾರರ ಹೆಸರು',
            referenceNumber:'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
            rentalAgreement:'ಬಾಡಿಗೆ ಒಪ್ಪಂದ',
            nocForm:'ಬಾಡಿಗೆದಾರರಿಂದ NOC',
            TenantNumber:'ಬಾಡಿಗೆದಾರ ###',
            propGiftRegSixtyDaysBefore:'ಆಸ್ತಿಯನ್ನು ಗಿಫ್ಟ್ ಡೀಡ್/ಸೆಟಲ್ಮೆಂಟ್ ಡೀಡ್ ಆಗಿ 60 ದಿನಗಳ ಹಿಂದೆಯೇ ನೋಂದಾಯಿಸಲಾಗಿದೆಯೇ?',
            propertyIsGiftDeed:'ಆಸ್ತಿಯನ್ನು ಗಿಫ್ಟ್ ಡೀಡ್/ಸೆಟಲ್ಮೆಂಟ್ ಡೀಡ್ ಎಂದು ನೋಂದಾಯಿಸಲಾಗಿದೆಯೇ?',
            numberOfTenants:'ಬಾಡಿಗೆದಾರರ ಒಟ್ಟು ಸಂಖ್ಯೆ ಎಷ್ಟು?',
            coOwnerAgeBelow21:'ಆಸ್ತಿಯ ಯಾವುದೇ ಸಹ-ಮಾಲೀಕರು <21 ವರ್ಷ ವಯಸ್ಸಿನವರಾಗಿದ್ದಾರೆಯೇ?',
            coOwnerAgeAbove70:'ಆಸ್ತಿಯ ಯಾವುದೇ ಸಹ-ಮಾಲೀಕರು >70 ವರ್ಷ ವಯಸ್ಸಿನವರಾಗಿದ್ದಾರೆಯೇ?',
            billDiscountingType:"Receivable Financing/Bill Discounting (Working Capital)",
            lapLabel:'ಆಸ್ತಿಯ ಮೇಲಿನ ಸಾಲ',
            stlString:"ಶಾರ್ಟ್ ಟರ್ಮ್ / ಅಲ್ಪಾವಧಿ ಸಾಲ",
            ltlString:'ಲಾಂಗ್ ಟರ್ಮ್ / ಧೀರ್ಘವಾಧಿ ಸಾಲ',
            assetPurchase:'ಯಂತ್ರ ಖರೀದಿ',
            propertyHasbeenReject:{labelOne:'ಆಸ್ತಿಯ ಮೇಲಿನ ಸಾಲಕ್ಕಾಗಿ ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',labelTwo:'ನೀವು ಬೇರೆ ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಬಯಸುವಿರಾ?'},
            howManyCoOwners:'ಎಷ್ಟು ಹೆಚ್ಚುವರಿ ಆಸ್ತಿ ಮಾಲೀಕರು ಇದ್ದಾರೆ?',
            eligiblityFailStatusMsg:{
                collateralLoan:'ನಿಮ್ಮ ಸಾಲವನ್ನು ಪಡೆಯಲು ನೀವು ಕೇವಲ 3-ಹಂತಗಳ ದೂರದಲ್ಲಿದ್ದೀರಿ ಮುಂದುವರೆಯಲು ಮುಂದೆ ಕ್ಲಿಕ್ ಮಾಡಿ'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'ಈ ಆಸ್ತಿಯ ಅರ್ಹತೆಯೂ ಸಹ ವಿಫಲವಾಗಿದೆ.',
                labelTwo:"ಬೇರೆ ಸಾಲದ ಪ್ರಕಾರವನ್ನು ಆಯ್ಕೆಮಾಡಿ. "
            },
            Years:'ವರ್ಷಗಳು',
            propertyDocumentTitle:'ಆಸ್ತಿ ಡಾಕ್ಯುಮೆಂಟ್ಸ್',
            lapTitle: 'ಪ್ರಾಪರ್ಟಿ ವಿರುದ್ಧ ಲೋನ್',
            propertyDocument: {
                typePropertyAddress:{labelOne:'',labelTwo:'ಆಸ್ತಿ ವಿಳಾಸದ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ'},
                revenueDocument: {
                    labelOne: '(ಖಾತಾ, ಪಟ್ಟಾ, ಚಿಟ್ಟಾ ದಂಗಲ್ ಮತ್ತು 7/12)',
                    labelTwo: 'ಆದಾಯದ ದಾಖಲೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ',
                },
                encumbranceCert: {
                    labelOne: '',
                    labelTwo: 'ಕಳೆದ 15 ವರ್ಷಗಳ ಎನ್ಕಂಬರೆನ್ಸ್ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ'
                },
                taxPaidReceipt: {
                    labelOne: '',
                    labelTwo: 'ಇತ್ತೀಚಿನ ತೆರಿಗೆ ಪಾವತಿಸಿದ ರಸೀದಿಯನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ'
                },
                uploadSaleDeed: {
                    labelOne: 'ಶೀರ್ಷಿಕೆ ಪತ್ರ / ಮಾರಾಟ ಕಾರ್ಯವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ',
                    labelTwo: ''
                },
                refrenceNum: { labelOne: '', labelTwo: 'ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ' }
            },
            areAllPropertyOwnerListed: 'ಎಲ್ಲಾ ಆಸ್ತಿ ಮಾಲೀಕರನ್ನು ಪಟ್ಟಿ ಮಾಡಲಾಗಿದೆಯೇ?',
            coAppDetails: 'ನಮ್ಮ ಸಿಸ್ಟಂನಲ್ಲಿ ನಿಮ್ಮ ಸಹ-ಅರ್ಜಿದಾರ-1 ಪ್ರಸ್ತುತ ವಿವರಗಳನ್ನು ಕೆಳಗೆ ನೀಡಲಾಗಿದೆ.',
            coAppAlsoCoOwner: 'ಈ ಸಹ-ಅರ್ಜಿದಾರನು ಸಹ ಮನೆಯ ಸಹ-ಮಾಲೀಕನೇ?',
            propertyEligible: { labelOne: 'ಆಸ್ತಿ ಅರ್ಹತೆ ವಿಫಲವಾಗಿದೆ.', labelTwo: 'ನೀವು ಮತ್ತೊಂದು ಆಸ್ತಿಯನ್ನು ಒತ್ತೆ ಮಾಡಲು ಬಯಸುವಿರಾ?' },
            doyouhaveOriginalPropertyDoc: 'ನೀವು ಮೂಲ ಆಸ್ತಿ ಡಾಕ್ಯುಮೆಂಟ್ ಹೊಂದಿದ್ದೀರಾ?',
            propertyPincode: { labelOne: '', labelTwo: 'ಆಸ್ತಿಯ ಪಿನ್‌ಕೋಡ್' },
            oldestCoOwner: 'ಹಿರಿಯ ಸಹ-ಮಾಲೀಕನ ವಯಸ್ಸು ಯಾವುದು?',
            youngestCoOwner: "ಕಿರಿಯ ಸಹ-ಮಾಲೀಕನ ವಯಸ್ಸು ಯಾವುದು?",
            propertyCoOwnerCnt: 'ಆಸ್ತಿಯ ಸಹ-ಮಾಲೀಕರ ಎಣಿಕೆ?',
            currentLoanAgainstProperty: 'ಆಸ್ತಿಯ ವಿರುದ್ಧ ಪ್ರಸ್ತುತ ಸಾಲವಿದೆಯೇ?',
            propertyDetails: 'ಆಸ್ತಿ ವಿವರಗಳು',
            valueOfProperty: 'ಆಸ್ತಿಯ ಅಂದಾಜು ಮೌಲ್ಯ ಎಷ್ಟು?',
            relationshipOftheProperty: 'ಆಸ್ತಿಯ ಮಾಲೀಕ (ರು) ನ ಸಂಬಂಧವು ನಿಮಗೆ ಏನು?',
            collaterelProperty: 'ನೀವು ಮೇಲಾಧಾರವಾಗಿ ನೀಡಿರುವ ಆಸ್ತಿಯ ಮಾಲೀಕರು?',
            propertyOccupancy: 'ನೀಡಲಾಗುತ್ತಿರುವ ಆಸ್ತಿಯ ಆಕ್ಯುಪೆನ್ಸಿ/ಸ್ವಾಧೀನತೆ ಏನು?',
            propertyCategory:'ಮೇಲಾಧಾರವಾಗಿ ನೀಡಲಾಗುವ ಆಸ್ತಿಯ ವರ್ಗ ಯಾವುದು?',
            loanAmt2to50l: {
                twoLacToFiftyLac1: 'ಮೊತ್ತ: ₹ 2 ಲಕ್ಷ ಇಂದ  ₹ 40 ಲಕ್ಷ',   
                twoLacToFiftyLac2: 'ಅಧಿಕಾರಾವಧಿ: 12 ರಿಂದ 72 ತಿಂಗಳು',
            },
            loanAmtUpto2l: {
                twoLahk1: 'ಮೊತ್ತ: ₹ 50,000 ರಿಂದ 2 ಲಕ್ಷ',
                twoLahk2: 'ಸಾಲದ ಅವಧಿ: < 12 ತಿಂಗಳು',
            },
            loanAmtUpto30l: {
                aplStr:'ಮೊತ್ತ: ₹ 1 ಲಕ್ಷದಿಂದ 30 ಲಕ್ಷ',
                thirtyLahk1: 'ಮೊತ್ತ: ₹ 50,000 ರಿಂದ 30 ಲಕ್ಷ',
                thirtyLahk2: 'ಅಧಿಕಾರಾವಧಿ:> 6 ತಿಂಗಳುಗಳು',
            },
            whatTypeLoanYouNeed: 'ನಿಮಗೆ ಯಾವ ರೀತಿಯ ಸಾಲ ಬೇಕು?',
            loanType: 'ಲೋನ್ ಪ್ರಕಾರ'
        },
        newFlowToExisting: {
            title: 'ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಗ್ರಾಹಕ',
            messageOne: 'ನೀವು ಈಗಾಗಲೇ ಮೌಲ್ಯಯುತ ಕಿನಾರಾ ಗ್ರಾಹಕರಾಗಿದ್ದೀರಿ!',
            messageTwo: 'ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಮುಂದುವರಿಸಲು ಮುಂದೆ ಆಯ್ಕೆಮಾಡಿ.ಅಥವಾ, ನಮಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾವು ಸಂತೋಷಪಡುತ್ತೇವೆ!'
        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'ಮೌಲ್ಯಯುತ ಕಿನಾರ ಗ್ರಾಹಕರಾಗಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು!',
            pleaseEnterDetailsBelow: 'ನಿಮ್ಮ ಹೊಸ ಅಪ್ಲಿಕೇಶನ್ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಪ್ರಾರಂಭಿಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕೆಳಗೆ ನಮೂದಿಸಿ.',
            personalPanNum: 'ವೈಯಕ್ತಿಕ ಪ್ಯಾನ್ ಸಂಖ್ಯೆ',
            loanIdNum: 'ಕಸ್ಟಮರ್ ID (ಐಚ್ಛಿಕ)'
        },
        foreCloseDetail: {
            verifyBusinessDetails:'ಬಿಸಿನೆಸ್ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
            foreClouserDetails:'ಫೋರ್ಕ್ಲೋಜರ್ ',
            gettingDetails:'ವಿವರಗಳನ್ನು ಪಡೆಯುವುದು',
            IunderStand: 'ಹೊಸ ಸಾಲವನ್ನು ಪಡೆಯಲು ನನ್ನ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸಾಲ (ಗಳನ್ನು) ಮುನ್ಸೂಚನೆ ನೀಡಬೇಕಾಗಬಹುದು ಎಂದು ನಾನು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೇನೆ',
            Iconsent: 'ಈ ಸಾಲದ ಅರ್ಜಿಯೊಂದಿಗೆ ಮುಂದುವರಿಯುವುದಕ್ಕೆ ಮುಂಚಿತವಾಗಿ, ಈ ಕೆಳಗಿನ ಅಸ್ತಿತ್ವದಲ್ಲಿರುವ ಸಾಲ (ಗಳ) ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನಕ್ಕೆ ನಾನು ಒಪ್ಪುತ್ತೇನೆ ಮತ್ತು ಅಂತಹ ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನಕ್ಕಾಗಿ ಕಂಪನಿಯು ಸಂವಹನ ಮಾಡಿದ ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನ ಶುಲ್ಕವನ್ನು ಸ್ವೀಕರಿಸುತ್ತೇನೆ.',
            accountId: 'ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನ ಸಾಲ ಖಾತೆ ID:',
            accountLoanOutStand: 'ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನ ಖಾತೆ ಸಾಲದ ಮೊತ್ತ ಬಾಕಿ ಉಳಿದಿದೆ',
            foreCloseChange: 'ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನ ಶುಲ್ಕಗಳು:',
            totalForeCloseDeduct: 'ಸ್ವತ್ತುಮರುಸ್ವಾಧೀನ ಕಡಿತಗಳು:',
            exit: 'ನಿರ್ಗಮಿಸಲು'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'ದಯವಿಟ್ಟು ಕೆಳಗಿನ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ನವೀಕರಿಸಿ',
            businessName: 'ವ್ಯಾಪಾರದ ಹೆಸರು',
            businessRegAs: 'ವ್ಯವಹಾರವನ್ನು ಹೇಗೆ ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ ',
            businessType: 'ವ್ಯಾಪಾರ ಪ್ರಕಾರ',
            businessSector: 'ಮುಖ್ಯ ವ್ಯಾಪಾರ ವಲಯ',
            businessSubSector: 'ನಿರ್ದಿಷ್ಟ ವ್ಯಾಪಾರ ವಲಯ'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'ನಮ್ಮ ಸಿಸ್ಟಂನಲ್ಲಿ ನಿಮ್ಮ ಪ್ರಸ್ತುತ ವಿವರಗಳು ಕೆಳಗೆ',
            PanNumber: 'ಪ್ಯಾನ್ ಸಂಖ್ಯೆ',
            businessOwnerName: 'ವ್ಯಾಪಾರ ಮಾಲೀಕರ ಹೆಸರು',
            Dob: 'ಹುಟ್ಟಿದ ದಿನಾಂಕ',
            coAppName: 'ಸಹ-ಅರ್ಜಿದಾರರ ಹೆಸರು',
            clickNext: "ಮುಂದುವರಿಸಲು ಮುಂದೆ ಕ್ಲಿಕ್ ಮಾಡಿ."
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಸಹ-ಅರ್ಜಿದಾರರ ವಿವರಗಳನ್ನು ಕೆಳಗೆ ನೀಡಲಾಗಿದೆ',
            coAppMobileNum: 'ಸಹ-ಅರ್ಜಿದಾರರ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
            coAppEmail: 'ಸಹ-ಅರ್ಜಿದಾರರ ಇಮೇಲ್ ಐಡಿ',
            ifAboveDetails: 'ಮೇಲಿನ ವಿವರಗಳು ಸರಿಯಾಗಿದ್ದರೆ, ಮುಂದುವರೆಯಲು ಮುಂದೆ ಕ್ಲಿಕ್ ಮಾಡಿ.',
            tabToEdit: 'ಮಾಹಿತಿಯನ್ನು ಸಂಪಾದಿಸಲು ಐಕಾನ್ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ'
        }
    },
    Tamil: {
        whoIsInvolved:'தொழிலில் ஈடுபட்டவர் யார்?',
        nomineeHeader:'காப்பீட்டு விவரங்கள்',
        loanProduct:'கடன் தயாரிப்பு',
        typeOfLoan:'கடன் வகை',
        lapFlow: {
            nameOfTenant:'குத்தகைதாரரின் பெயர்',
            referenceNumber:'குறிப்பு எண்',
            rentalAgreement:'வாடகை ஒப்பந்த பத்திரம்',
            nocForm:'வாடகைதாரரிடமிருந்து NOC',
            TenantNumber:'வாடகைதாரர்  ###',
            propGiftRegSixtyDaysBefore:'60 நாட்களுக்கு முன்பு சொத்து கிஃப்ட் பத்திரம்/செட்டில்மென்ட் பத்திரமாக பதிவு செய்யப்பட்டுள்ளதா?',
            propertyIsGiftDeed:"சொத்து பத்திரம் கிஃப்ட் / செட்டில்மென்ட் பத்திரமாகப் பதிவு செய்யப்பட்டுள்ளதா?",
            numberOfTenants:'வாடகைதாரர்களின் மொத்த எண்ணிக்கை என்ன?',
            coOwnerAgeBelow21:'சொத்தின் இணை உரிமையாளர்கள் யாராவது <21 வயதுக்கு கீழ் உள்ளவர்களா ? ',
            coOwnerAgeAbove70:'சொத்தின் இணை உரிமையாளர்கள் யாராவது >70 வயதுக்கு மேல் உள்ளவர்களா ? ',
            billDiscountingType:"",
            lapLabel:'சொத்து மீதான கடன்',
            stlString:"குறுகிய கால கடன்",
            ltlString:'நீண்ட கால கடன்',
            assetPurchase:'இயந்திரம் வாங்குதல்',
            propertyHasbeenReject:{labelOne:'சொத்து மீதான கடனுக்கான உங்கள் விண்ணப்பம் நிராகரிக்கப்பட்டது',labelTwo:'வேறு கடன் வகையைத் தேர்ந்தெடுக்க விரும்புகிறீர்களா?'},
            howManyCoOwners:'எத்தனை கூடுதல் சொத்து உரிமையாளர்கள் உள்ளனர்?',
            eligiblityFailStatusMsg:{
                collateralLoan:'உங்கள் கடனைப் பெற இன்னும் 3-படிகள் மட்டுமே உள்ளன தொடர அடுத்து என்பதைக் கிளிக் செய்யவும்'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'இந்தச் சொத்தும் தகுதி பெறவில்லை',
                labelTwo:"வேறு கடன் வகையைத் தேர்வு செய்யவும்"
            },
            Years:'ஆண்டுகள்',
            propertyDocumentTitle:'சொத்து ஆவணங்கள்',
            lapTitle: 'சொத்து மீதான கடன்',
            propertyDocument: {
                typePropertyAddress:{labelOne:'',labelTwo:'சொத்து முகவரியை கீழே உள்ளிடவும்'},
                revenueDocument: {
                    labelOne: '(காட்டா, பட்டா, சிட்டா அடங்கல் அல்லது 7/12)',
                    labelTwo: 'வருவாய் ஆவணத்தைப் பதிவேற்றவும்',
                },
                encumbranceCert: {
                    labelOne: '',
                    labelTwo: 'கடந்த 15 ஆண்டுகால வில்லங்கம் சான்றிதழை பதிவேற்றவும்'
                },
                taxPaidReceipt: {
                    labelOne: '',
                    labelTwo: 'சமீபத்திய வரி செலுத்திய ரசீதை பதிவேற்றவும்'


                },
                uploadSaleDeed: {
                    labelOne: '',
                    labelTwo: 'தலைப்பு பத்திரம் / விற்பனை பத்திரத்தை பதிவேற்றவும்'
                },
                refrenceNum: { labelOne: '', labelTwo: 'குறிப்பு எண்ணை உள்ளிடவும்' }
            },
            areAllPropertyOwnerListed: 'அனைத்து சொத்து உரிமையாளர்களும் பட்டியலிடப்பட்டுள்ளதா?',
            coAppDetails: 'எங்கள் கணினியில் உங்கள் இணை விண்ணப்பதாரர்-1 தற்போதைய விவரங்கள் கீழே உள்ளன.',
            coAppAlsoCoOwner: 'இந்த இணை-விண்ணப்பதாரரும் வீட்டின் இணை-உரிமையாளரா?',
            propertyEligible: { labelOne: 'சொத்து தகுதி சரிபார்ப்பு தோல்வியடைந்தது', labelTwo: 'வேறொரு சொத்தை அடகு வைக்க விரும்புகிறீர்களா?' },
            doyouhaveOriginalPropertyDoc: 'உங்களிடம் அசல் சொத்து ஆவணம் உள்ளதா?',
            propertyPincode: { labelOne: '', labelTwo: 'சொத்தின் அஞ்சல் குறியீடு' },
            oldestCoOwner: 'வயது முதிர்ந்த இணை உரிமையாளரின் வயது என்ன?',
            youngestCoOwner: "இளைய இணை-உரிமையாளரின் வயது என்ன?",
            propertyCoOwnerCnt: 'சொத்தின் இணை உரிமையாளர்களின் எண்ணிக்கை?',
            currentLoanAgainstProperty: 'சொத்து மீது தற்போதைய கடன் உள்ளதா?',
            propertyDetails: 'சொத்து விவரங்கள்',
            valueOfProperty: 'சொத்தின் தோராயமான மதிப்பு என்ன?',
            relationshipOftheProperty: 'சொத்தின் உரிமையாளருக்கும் உங்களுக்கும் என்ன உறவு?',
            collaterelProperty: 'பிணையமாக வழங்கப்படும் சொத்தின் உரிமையாளரா நீங்கள்?',
            propertyOccupancy: 'வழங்கப்படும் சொத்தின் ஆக்கிரமிப்பு என்ன?',
            propertyCategory:'பிணையமாக வழங்கப்படும் சொத்தின் வகை என்ன?',
            loanAmt2to50l: {
                twoLacToFiftyLac1: 'தொகை: ₹ 2 லட்சம் முதல் ₹ 40 லட்சம் வரை',
                twoLacToFiftyLac2: 'தவணைக்காலம்: 12 முதல் 72 மாதங்கள்',
            },
            loanAmtUpto2l: {
                twoLahk1: 'தொகை: ₹ 50,000 முதல் 2 லட்சம் வரை',
                twoLahk2: 'தவணைக்காலம்: < 12 மாதங்கள்',
            },
            loanAmtUpto30l: {
                aplStr:'தொகை: ₹ 1 லட்சம் முதல் 30 லட்சம் வரை',
                thirtyLahk1: 'தொகை: ₹ 50,000 முதல் 30 லட்சம் வரை',
                thirtyLahk2: 'தவணைக்காலம் : >6 மாதங்கள்',
            },
            whatTypeLoanYouNeed: 'உங்களுக்கு என்ன வகையான கடன் தேவை?',
            loanType: 'கடன் வகை'
        },
        newFlowToExisting: {
            title: 'வாடிக்கையாளர்',
            messageOne: 'நீங்கள் ஏற்கனவே மதிப்புமிக்க கினாரா வாடிக்கையாளர்!',
            messageTwo: 'உங்கள் விண்ணப்பத்தை ஆன்லைனில் தொடர அடுத்து என்பதைத் தேர்ந்தெடுக்கவும்.அல்லது, எங்களை அழைக்கவும், உங்களுக்கு உதவ நாங்கள் மகிழ்ச்சியடைவோம்!'
        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'ஒரு மதிப்புமிக்க கினாரா வாடிக்கையாளராக இருப்பதற்கு நன்றி!',
            pleaseEnterDetailsBelow: 'உங்களின் புதிய விண்ணப்ப செயல்முறையைத் தொடங்க உங்கள் விவரங்களை கீழே உள்ளிடவும்',
            personalPanNum: 'தனிப்பட்ட பான் எண்',
            loanIdNum: 'வாடிக்கையாளர் ID (விரும்பினால்)'
        },
        foreCloseDetail: {
            verifyBusinessDetails:'வணிக விவரங்களைச் சரிபார்க்கவும்',
            foreClouserDetails:'முன்கூட்டியே அடைப்பு',
            gettingDetails:'விவரங்களைப் பெறுதல்',
            IunderStand: 'புதிய கடனைப் பெறுவதற்கு எனது இருக்கும் கடன் (கள்) முன்னறிவிக்கப்பட வேண்டியிருக்கும் என்பதை நான் புரிந்துகொள்கிறேன்',
            Iconsent: 'இந்த கடன் விண்ணப்பத்துடன் தொடர்வதற்கு முன்னர், தற்போதுள்ள பின்வரும் கடன் (களை) முன்கூட்டியே பெறுவதற்கு நான் ஒப்புக்கொள்கிறேன், மேலும் அத்தகைய முன்கூட்டியே வாங்குவதற்காக நிறுவனம் தொடர்பு கொண்ட முன்கூட்டியே கட்டணங்களை ஏற்றுக்கொள்கிறேன்.',
            accountId: 'முன்கூட்டியே கடன் கணக்கு ஐடி:',
            accountLoanOutStand: 'முன்கூட்டியே கணக்கு கடன் தொகை நிலுவை:',
            foreCloseChange: 'முன்கூட்டியே கட்டணம்:',
            totalForeCloseDeduct: 'முன்கூட்டியே கழித்தல்:',
            exit: 'வெளியேறு'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'கீழே உள்ள உங்களின் தற்போதைய விவரங்களைச் சரிபார்த்து புதுப்பிக்கவும்',
            businessName: 'வணிகத்தின் பெயர்',
            businessRegAs: 'பதிவு செய்யப்பட்ட வணிகம்',
            businessType: 'வணிக வகை',
            businessSector: 'முக்கிய வணிகத் துறை',
            businessSubSector: 'குறிப்பிட்ட வணிகத் துறை'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'எங்கள் கணினியில் உங்கள் தற்போதைய விவரங்கள் கீழே உள்ளன',
            PanNumber: 'பான் எண்',
            businessOwnerName: 'வணிக உரிமையாளர் பெயர்',
            Dob: 'பிறந்த தேதி',
            coAppName: 'இணை விண்ணப்பதாரர் பெயர்',
            clickNext: "தொடர அடுத்து என்பதைக் கிளிக் செய்க."
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'உங்கள் தற்போதைய இணை விண்ணப்பதாரர் விவரங்கள் கீழே உள்ளன',
            coAppMobileNum: 'இணை விண்ணப்பதாரர் மொபைல் எண்',
            coAppEmail: 'இணை விண்ணப்பதாரர் மின்னஞ்சல் ஐடி',
            ifAboveDetails: 'மேலே உள்ள விவரங்கள் சரியாக இருந்தால், தொடர அடுத்து என்பதைக் கிளிக் செய்க.',
            tabToEdit: 'தகவலைத் திருத்த ஐகானைத் தட்டவும்'
        }
    },
    Marathi: {
        whoIsInvolved:'व्यवसायात कोण सहभागी आहे?',
        nomineeHeader:'विमा तपशील',
        loanProduct:'कर्ज उत्पादन',
        typeOfLoan:'कर्जाचा प्रकार',
        lapFlow: {
            nameOfTenant:'भाडेकरूचे नाव',
            referenceNumber:'संदर्भ क्रमांक',
            rentalAgreement:'भाडे करार',
            nocForm:'भाडेकरूकडून NOC',
            TenantNumber:'भाडेकरू ###',
            propGiftRegSixtyDaysBefore:'गिफ्ट डीड/सेटलमेंट डीड म्हणून मालमत्तेची नोंदणी ६० दिवसांपेक्षा जास्त आहे का?',
            propertyIsGiftDeed:'गिफ्ट डीड/सेटलमेंट डीड म्हणून मालमत्ता नोंदणीकृत आहे का?',
            numberOfTenants:"एकूण भाडेकरूंची संख्या किती आहे?",
            coOwnerAgeBelow21:'मालमत्तेचे कोणतेही सह-मालक <21 वर्षांपेक्षा कमी वयाचे आहेत का?',
            coOwnerAgeAbove70:'मालमत्तेचे कोणतेही सह-मालक >70 वर्षांपेक्षा जास्त वयाचे आहेत का?',
            billDiscountingType:"",
            lapLabel:'प्रॉपर्टी लोन',
            stlString:"अल्प मुदतीचे लोन ",
            ltlString:'दीर्घ मुदतीचे लोन ',
            assetPurchase:'मालमत्ता खरेदी',
            propertyHasbeenReject:{labelOne:'मालमत्तेवरील कर्जासाठी तुमचा अर्ज नाकारण्यात आला आहे',labelTwo:'तुम्हाला वेगळा कर्ज प्रकार निवडायचा आहे का?'},
            howManyCoOwners:'किती अतिरिक्त मालमत्ता मालक आहेत?',
            eligiblityFailStatusMsg:{
                collateralLoan:'तुम्ही तुमचे कर्ज मिळवण्यापासून फक्त 3-स्टेप्स दूर आहात पुढे जाण्यासाठी नेक्स्ट क्लिक करा'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'ह्या मालमत्तेची देखील पात्रता अयशस्वी',
                labelTwo:"वेगळा कर्ज प्रकार निवडा"
            },
            Years:'वर्ष',
            propertyDocumentTitle:'मालमत्तेची कागदपत्रे',
            lapTitle: 'प्रॉपर्टी लोन',
            propertyDocument: {
                typePropertyAddress:{labelOne:'',labelTwo:'प्रॉपर्टीचा पत्ता खाली टाइप करा'},
                revenueDocument: {
                    labelOne: '(खटा, पट्टा, चित्त अदंगल किंवा ७/१२)',
                    labelTwo: 'महसूल दस्तऐवज अपलोड करा',
                },
                encumbranceCert: {
                    labelOne: '',
                    labelTwo: 'मागील 15 वर्षांचे भार प्रमाणपत्र अपलोड करा'
                },
                taxPaidReceipt: {
                    labelOne: '',
                    labelTwo: 'नवीनतम कर भरलेली पावती अपलोड करा'


                },
                uploadSaleDeed: {
                    labelOne: '',
                    labelTwo: 'टायटल डीड/सेल डीड अपलोड करा'
                },
                refrenceNum: { labelOne: '', labelTwo: 'संदर्भ क्रमांक प्रविष्ट करा' }
            },
            areAllPropertyOwnerListed: 'सर्व प्रॉपर्टी मालक सूचीबद्ध आहेत का?',
            coAppDetails: 'खाली तुमचा सह-अर्जदार-1 आमच्या सिस्टममधील वर्तमान तपशील आहेत.',
            coAppAlsoCoOwner: 'हा सह-अर्जदार देखील घराचा सह-मालक आहे का?',
            propertyEligible: { labelOne: 'मालमत्ता पात्रता अयशस्वी.', labelTwo: 'तुम्हाला दुसरी मालमत्ता गहाण ठेवायची आहे का?' },
            doyouhaveOriginalPropertyDoc: 'तुमच्याकडे प्रॉपर्टी मूळ दस्तऐवज आहे का?',
            propertyPincode: { labelOne: '', labelTwo: 'मालमत्तेचा पिनकोड?' },
            oldestCoOwner: 'सर्वात वृद्ध सह-मालकाचे वय किती आहे?',
            youngestCoOwner: "सर्वात तरुण सह-मालकाचे वय किती आहे?",
            propertyCoOwnerCnt: 'मालमत्तेच्या सह-मालकांची संख्या?',
            currentLoanAgainstProperty: 'प्रॉपर्टी चालू लोन आहे का?',
            propertyDetails: 'प्रॉपर्टी  तपशील', //KCS-I1517  
            valueOfProperty: 'मालमत्तेचे अंदाजे मूल्य किती आहे?',
            relationshipOftheProperty: 'मालमत्तेच्या मालकाचा (मालकांचा) तुमच्याशी काय संबंध आहे?',
            collaterelProperty: 'कोलैटरल म्हणून देऊ केलेल्या प्रॉपर्टी तुम्ही मालक आहात का?',
            propertyOccupancy: 'ऑफर केलेल्या मालमत्तेचा ऑक्युपंसी काय आहे?',
            propertyCategory:'तारण (कोलॅटरल ) म्हणून देऊ केलेल्या मालमत्तेची श्रेणी काय आहे?',
            loanAmt2to50l: {
                twoLacToFiftyLac1: 'रक्कम: रु 2 लाख ते रु 40 लाख',
                twoLacToFiftyLac2: 'कार्यकाळ: 12 ते 72 महिने',
            },
            loanAmtUpto2l: {
                twoLahk1: 'रक्कम : रु  50,000 हजार ते 2 लाख',
                twoLahk2: 'कार्यकाळ: < 12 महिने',
            },
            loanAmtUpto30l: {
                aplStr:'रक्कम : रु  1 लाख ते 30 लाख',
                thirtyLahk1: 'रक्कम : रु  50,000 हजार ते 30 लाख',
                thirtyLahk2: 'कार्यकाळ : > 6  महीने',
            },
            whatTypeLoanYouNeed: 'तुम्हाला कोणत्या प्रकारचे लोन हवे आहे?',
            loanType: 'लोन प्रकार'
        },
        newFlowToExisting: {
            title: 'विद्यमान ग्राहक',
            messageOne: 'आपण आधीपासूनच मौल्यवान कीनारा ग्राहक आहात!',
            messageTwo: 'आपला अर्ज ऑनलाईन सुरू ठेवण्यासाठी पुढील निवडा. किंवा आमच्याशी संपर्क साधा आणि आम्ही आपल्याला मदत करण्यात आनंदी होऊ!'
        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'एक बहुमूल्य किनारा ग्राहक असल्याबद्दल धन्यवाद!',
            pleaseEnterDetailsBelow: 'तुमची नवीन अर्ज प्रक्रिया सुरू करण्यासाठी कृपया खाली तुमचा तपशील प्रविष्ट करा',
            personalPanNum: 'वैयक्तिक पॅन क्रमांक',
            loanIdNum: 'कस्टमर आयडी (पर्यायी)'
        },
        foreCloseDetail: {
            verifyBusinessDetails:'बिज़नेस तपशील सत्यापित करा',
            foreClouserDetails:'मुदतपूर्व बंद',
            gettingDetails:'तपशील मिळवत आहे',
            IunderStand: 'मी समजतो की नवीन कर्ज घेण्यासाठी माझ्या विद्यमान कर्जाची पूर्वसूचना आवश्यक आहे',
            Iconsent: 'खालील विद्यमान कर्ज (च्या) मुदतपूर्व बंद करण्यासाठी मी संमती आणि हे कर्ज अनुप्रयोग अशा मुदतपूर्व बंद कंपनी द्वारे संप्रेषित मुदतपूर्व बंद शुल्क, अगोदर कार्यवाही करण्यासाठी स्वीकारा.',
            accountId: 'मुदतपूर्व कर्ज खाते ID:',
            accountLoanOutStand: 'मुदतपूर्व बंद खाते कर्ज रक्कम शिल्लक:',
            foreCloseChange: 'मुदतपूर्व बंद शुल्क:',
            totalForeCloseDeduct: 'मुदतपूर्व बंद वजावट:',
            exit: 'बाहेर पडा'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'कृपया खाली तुमचे वर्तमान तपशील सत्यापित करा आणि अपडेट करा',
            businessName: 'बिज़नेसचे नाव',
            businessRegAs: 'बिज़नेस म्हणून नोंदणीकृत',
            businessType: 'बिज़नेस प्रकार',
            businessSector: 'मुख्य बिज़नेस क्षेत्र',
            businessSubSector: 'विशिष्ट बिज़नेस क्षेत्र'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'खाली आमच्या सिस्टम मध्ये आपले सद्य तपशील आहेत',
            PanNumber: 'पॅन क्रमांक',
            businessOwnerName: 'व्यवसाय मालकाचे नाव',
            Dob: 'जन्म तारीख',
            coAppName: 'सह-अर्जदाराचे नाव',
            clickNext: "पुढे जाण्यासाठी नेक्स्ट क्लिक करा."
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'खाली आपला सध्याचा सह-अर्जदार तपशील आहे',
            coAppMobileNum: 'सह-अर्जदार मोबाइल नंबर',
            coAppEmail: 'सह-अर्जदार ईमेल आयडी',
            ifAboveDetails: 'वरील तपशील बरोबर असल्यास सुरू ठेवण्यासाठी पुढील क्लिक करा.',
            tabToEdit: 'माहिती संपादित करण्यासाठी चिन्हावर टॅप करा'
        }
    },
    Hindi: {
        whoIsInvolved:'बिज़नेस में कौन शामिल है?',
        nomineeHeader:'बीमा डिटेल्स ',
        loanProduct:'ऋण उत्पाद',
        typeOfLoan:'ऋण का प्रकार',
        lapFlow: {
            nameOfTenant:'किरायेदार का नाम',
            referenceNumber:'रेफेरेंस नंबर ',
            rentalAgreement:'रेंटल एग्रीमेंट',
            nocForm:'किरायेदार से NOC',
            TenantNumber:'किरायेदार ###',
            propGiftRegSixtyDaysBefore:'क्या प्रॉपर्टी 60 दिन से अधिक पहले गिफ्ट डीड/सेटलमेंट डीड के रूप में रजिस्टर्ड हुई है?',
            propertyIsGiftDeed:'क्या प्रॉपर्टी गिफ्ट डीड/सेटलमेंट डीड के रूप में रजिस्टर्ड है?',
            numberOfTenants:'किरायेदारों की कुल संख्या कितनी है?',
            coOwnerAgeBelow21:'क्या प्रॉपर्टी का कोई को-ओनर <21 वर्ष से कम आयु का है?',
            coOwnerAgeAbove70:'क्या प्रॉपर्टी का कोई को-ओनर >70 वर्ष से अधिक आयु का है?',
            billDiscountingType:"",
            lapLabel:'प्रॉपर्टी पर लोन ',
            stlString:"शोर्ट टर्म लोन ",
            ltlString:'लॉन्ग टर्म लोन ',
            assetPurchase:'संपत्ति खरीद',
            propertyHasbeenReject:{labelOne:'प्रॉपर्टी पर लोन के लिए आपका एप्लीकेशन रिजेक्ट कर दिया गया है',labelTwo:'क्या आप एक अलग लोन प्रकार चुनना चाहेंगे?'},
            howManyCoOwners:'कितने अतिरिक्त प्रॉपर्टी के ओनर हैं?',
            eligiblityFailStatusMsg:{
                collateralLoan:'आप अपना लोन प्राप्त करने से केवल 3 कदम दूर हैं जारी रखने के लिए नेक्स्ट दबाएँ'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'यह प्रॉपर्टी भी एलिजिबिलिटी में विफल रही',
                labelTwo:"एक अलग लोन प्रकार चुनें"
            },
            Years:'वर्ष',
            propertyDocumentTitle:'संपत्ति के दस्तावेज़',
            lapTitle: 'प्रॉपर्टी पर लोन',
            propertyDocument: {
                typePropertyAddress:{labelOne:'',labelTwo:'प्रॉपर्टी का पता टाइप करें'},
                revenueDocument: {
                    labelOne: '(खाता, पट्टा, चित्त अदंगल या 7/12)',
                    labelTwo: 'रेवेन्यू दस्तावेज़ अपलोड करें',
                },
                encumbranceCert: {
                    labelOne: '',
                    labelTwo: 'पिछले 15 वर्षों का इंकमबैरन्स प्रमाणपत्र अपलोड करें'
                },
                taxPaidReceipt: {
                    labelOne: '',
                    labelTwo: 'नवीनतम टैक्स भुगतान रसीद अपलोड करें'


                },
                uploadSaleDeed: {
                    labelOne: '',
                    labelTwo: 'टाइटल डीड / सेल डीड अपलोड करें'
                },
                refrenceNum: { labelOne: '', labelTwo: 'रेफेरेंस नंबर दर्ज करें' }
            },
            areAllPropertyOwnerListed: 'क्या सभी प्रॉपर्टी के मालिक सूचीबद्ध हैं?',
            coAppDetails: 'हमारे सिस्टम में आपके सह-आवेदक-1 के वर्तमान विवरण नीचे दिए गए हैं।',
            coAppAlsoCoOwner: 'क्या यह को-एप्लिकेंट भी घर का को ओनर है?',
            propertyEligible: { labelOne: 'प्रॉपर्टी एलिजिबिलिटी में विफल रही।', labelTwo: 'क्या आप दूसरी प्रॉपर्टी गिरवी रखना चाहेंगे?' },
            doyouhaveOriginalPropertyDoc: 'क्या आपके पास मूल संपत्ति दस्तावेज है?',
            propertyPincode: { labelOne: '', labelTwo: 'प्प्रॉपर्टी का पिनकोड' },
            oldestCoOwner: 'सबसे पुराने को ओनर की उम्र क्या है?',
            youngestCoOwner: "सबसे कम उम्र के को ओनर की उम्र क्या है?",
            propertyCoOwnerCnt: 'प्रॉपर्टी के को-ओनर की गिनती?',
            currentLoanAgainstProperty: 'क्या प्रॉपर्टी पर कोई वर्तमान लोन है?',
            propertyDetails: 'प्रॉपर्टी विवरण',
            valueOfProperty: 'प्रॉपर्टी का अनुमानित वैल्यू क्या है?',
            relationshipOftheProperty: 'प्रॉपर्टी के मालिक (मालिकों) का आप से क्या संबंध है?',
            collaterelProperty: 'क्या आप कोलैटरल के रूप में दी जा रही प्रॉपर्टी के मालिक हैं?',
            propertyOccupancy: 'प्रस्तावित प्रॉपर्टी का ऑक्यूपेंसी क्या है?',
            propertyCategory:'कोलैटरल के रूप में पेश की जाने वाली प्रॉपर्टी की केटेगरी क्या है?',
            loanAmt2to50l: {
                twoLacToFiftyLac1: 'अमाउंट: ₹ 2 लाख से ₹ 40 लाख',
                twoLacToFiftyLac2: 'टेन्योर: 12 से 72 महीने',
            },
            loanAmtUpto2l: {
                twoLahk1: 'अमाउंट: ₹ 50,000 से 2 लाख',
                twoLahk2: 'टेन्योर: < 12 महीने',
            },
            loanAmtUpto30l: {
                aplStr:'अमाउंट: ₹ 1 लाख से 30 लाख',
                thirtyLahk1: 'अमाउंट: ₹ 50,000 से 30 लाख',
                thirtyLahk2: 'टेन्योर: > 6 महीने',
            },
            whatTypeLoanYouNeed: 'आपको किस प्रकार के लोन की आवश्यकता है?',
            loanType: 'लोन प्रकार'
        },
        newFlowToExisting: {
            title: 'मौजूदा ग्राहक',
            messageOne: 'आप पहले से ही एक महत्वपूर्ण किनेरा ग्राहक कर रहे हैं!',
            messageTwo: 'अपना आवेदन ऑनलाइन जारी रखने के लिए अगला चुनें। या, हमें कॉल करें और हमें आपकी मदद करने में खुशी होगी!'
        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'एक मूल्यवान किनारा ग्राहक होने के लिए धन्यवाद!',
            pleaseEnterDetailsBelow: 'अपनी नई एप्लीकेशन प्रक्रिया शुरू करने के लिए कृपया नीचे अपनी डिटेल्स दर्ज करें',
            personalPanNum: 'व्यक्तिगत पैन नंबर',
            loanIdNum: 'कस्टमर ID (वैकल्पिक)'
        },
        foreCloseDetail: {
            verifyBusinessDetails:'बिज़नेस डिटेल्स सत्यापित करें',
            foreClouserDetails:'फोरक्लोजर',
            gettingDetails:'डिटेल्स मिल रहा',
            IunderStand: 'मैं समझता/समझती हूं कि मेरे मौजूदा ऋण (ऋणों) को एक नया ऋण प्राप्त करने के लिए बंद करने की आवश्यकता हो सकती है',
            Iconsent: 'मैं इस ऋण आवेदन के साथ आगे बढ़ने से पहले, निम्नलिखित मौजूदा ऋण (ऋणों) के फौजदारी के लिए सहमति देता हूं और इस तरह के फौजदारी के लिए कंपनी द्वारा बताए गए फौजदारी शुल्क स्वीकार करता हूं।',
            accountId: 'फौजदारी ऋण खाता आईडी:',
            accountLoanOutStand: 'फौजदारी खाता ऋण बकाया राशि:',
            foreCloseChange: 'फोरक्लोज़र शुल्क:',
            totalForeCloseDeduct: 'फौजदारी कटौती:',
            exit: 'बाहर जाएं'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'कृपया नीचे अपना वर्तमान डिटेल्स सत्यापित करें और अपडेट करें',
            businessName: 'बिज़नेस का नाम',
            businessRegAs: 'बिज़नेस के रूप में पंजीकृत',
            businessType: 'बिज़नेस के प्रकार',
            businessSector: 'मेन बिज़नेस सेक्टर',
            businessSubSector: 'विशिष्ट बिज़नेस सेक्टर'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'हमारे सिस्टम में आपके वर्तमान विवरण नीचे दिए गए हैं',
            PanNumber: 'पैन नंबर',
            businessOwnerName: 'व्यवसाय के स्वामी का नाम',
            Dob: 'जन्म की तारीख',
            coAppName: 'सह-आवेदक का नाम',
            clickNext: "जारी रखने के लिए अगले पर क्लिक करें।"
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'आपके वर्तमान सह-आवेदक विवरण नीचे दिए गए हैं',
            coAppMobileNum: 'सह-आवेदक मोबाइल नंबर',
            coAppEmail: 'सह-आवेदक ईमेल आईडी',
            ifAboveDetails: 'यदि उपरोक्त विवरण सही हैं, तो जारी रखने के लिए अगला क्लिक करें।',
            tabToEdit: 'जानकारी संपादित करने के लिए आइकन पर टैप करें'
        }

    },
    Gujarati: {
        whoIsInvolved:'ધંધામાં કોણ સામેલ છે?',
        nomineeHeader:'વિમાની માહિતી',
        loanProduct:'લોન ઉત્પાદન',
        typeOfLoan:'લોનનો પ્રકાર',
        lapFlow: {
            nameOfTenant:'ભાડૂતનું નામ',
            referenceNumber:'સંદર્ભ નંબર',
            rentalAgreement:'ભાડા કરાર',
            nocForm:'ભાડૂત પાસેથી NOC',
            TenantNumber:'ભાડૂત ###',
            propGiftRegSixtyDaysBefore:'શું મિલકત ગિફ્ટ ડીડ/ સેટલમેન્ટ ડીડ તરીકે 60 દિવસ પહેલા નોંધાયેલ છે?',
            propertyIsGiftDeed:'શું મિલકત ગિફ્ટ ડીડ/ સેટલમેન્ટ ડીડ તરીકે નોંધાયેલ છે?',
            numberOfTenants:'ભાડૂતોની કુલ સંખ્યા કેટલી છે ?',
            coOwnerAgeBelow21:'શું મિલકતના કોઈ સહ-માલિકો <21 વર્ષથી નાની ઉંમરના છે?',
            coOwnerAgeAbove70:'શું મિલકતના કોઈ સહ-માલિકો >70 વર્ષથી વધુ ઉંમરના છે?',
            billDiscountingType:"",
            lapLabel:'મિલકત સામે લોન',
            stlString:"ટૂંકા ગાળાની લોન",
            ltlString:'લાંબા ગાળાની લોન',
            assetPurchase:'મશીનની ખરીદી માટે ',
            propertyHasbeenReject:{labelOne:'મિલકત સામે લોન માટેની તમારી અરજી નકારી કાઢવામાં આવી છે.',labelTwo:'શું તમે અલગ લોન પ્રકાર પસંદ કરવા માંગો છો?'},
            howManyCoOwners:'કેટલા વધારાના મિલકત માલિકો છે?',
            eligiblityFailStatusMsg:{
                collateralLoan:'તમે તમારી લોન મેળવવાથી માત્ર 3-પગલાં દૂર છો ચાલુ રાખવા માટે આગળ ક્લિક કરો'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'આ મિલકત પણ પાત્રતામાં નિષ્ફળ ગઈ',
                labelTwo:"અલગ લોન પ્રકાર પસંદ કરો"
            },
            Years:'વર્ષ',
            propertyDocumentTitle:'મિલકત દસ્તાવેજો',
            lapTitle: 'મિલકત સામે લોન',
            propertyDocument: {
                typePropertyAddress:{labelOne:'',labelTwo:'પ્રોપર્ટી નુ સરનામું નીચે ટાઈપ કરો'},
                revenueDocument: {
                    labelOne: '(ખાતા, પટ્ટા, ચિત્ત અદંગલ અથવા 7/12)',
                    labelTwo: 'મહેસૂલ દસ્તાવેજ અપલોડ કરો ',
                },
                encumbranceCert: {
                    labelOne: '',
                    labelTwo: 'છેલ્લા 15 વર્ષનું બોજ પ્રમાણપત્ર અપલોડ કરો'
                },
                taxPaidReceipt: {
                    labelOne: '',
                    labelTwo: 'નવીનતમ ટેક્સ ચૂકવેલ રસીદ અપલોડ કરો'

                },
                uploadSaleDeed: {
                    labelOne: '',
                    labelTwo: 'ટાઇટલ  ડીડ / વેચાણ ડીડ અપલોડ કરો'
                },
                refrenceNum: { labelOne: '', labelTwo: 'સંદર્ભ નંબર દાખલ કરો' }
            },
            areAllPropertyOwnerListed: 'શું તમામ મિલકત માલિકો સૂચિબદ્ધ છે?',
            coAppDetails: 'નીચે અમારી સિસ્ટમમાં તમારા સહ-અરજદાર-1 વર્તમાન વિગતો છે.',
            coAppAlsoCoOwner: 'શું આ સહ-અરજદાર પણ ઘરના સહ-માલિક છે?',
            propertyEligible: { labelOne: 'આ મિલકત પાત્રતામાં નિષ્ફળ ગઈ.', labelTwo: 'શું તમે બીજી મિલકત ગીરવે મુકવા માંગો છો?' },
            doyouhaveOriginalPropertyDoc: 'શું તમારી પાસે મિલકતનો મૂળ દસ્તાવેજ છે?',
            propertyPincode: { labelOne: '', labelTwo: 'મિલકત ક્યાં વિસ્તારમાં છે તેનો પિન કોડે.' },
            oldestCoOwner: 'સૌથી વૃદ્ધ સહ-માલિકની ઉંમર કેટલી છે?',
            youngestCoOwner: "સૌથી નાના સહ-માલિકની ઉંમર કેટલી છે?",
            propertyCoOwnerCnt: 'મિલકતના સહ-માલિકો કેટલા છે?',
            currentLoanAgainstProperty: 'શું મિલકત સામે વર્તમાન લોન છે?',
            propertyDetails: 'મિલકતની વિગતો',
            valueOfProperty: 'મિલકતની અંદાજિત કિંમત શું છે?',
            relationshipOftheProperty: 'મિલકતના માલિક(માલિકો)નો તમારી સાથે શું સંબંધ છે?',
            collaterelProperty: 'શું તમે કોલેટરલ તરીકે ઓફર કરવામાં આવી રહેલી મિલકતના માલિક છો?',
            propertyOccupancy: 'ઓફર કરવામાં આવી રહેલી મિલકતનો કબજો શું છે?',
            propertyCategory:'કોલેટરલ તરીકે ઓફર કરવામાં આવતી મિલકતનો પ્રકાર કયો છે?',
            loanAmt2to50l: {
                twoLacToFiftyLac1: 'રકમ: ₹ 2 લાખથી ₹ 40 લાખ',
                twoLacToFiftyLac2: 'મુદત: 12 થી 72 મહિના',
            },
            loanAmtUpto2l: {
                twoLahk1: 'રકમ: ₹ 50,000 થી 2 લાખ',
                twoLahk2: 'કાર્યકાળ : <12 મહિના',
            },
            loanAmtUpto30l: {
                aplStr:'રકમ: ₹ 1 લાખ થી 30 લાખ',
                thirtyLahk1: 'રકમ: ₹ 50,000 થી 30 લાખ',
                thirtyLahk2: 'કાર્યકાળ: >6 મહિના',
            },
            whatTypeLoanYouNeed: 'તમારે કયા પ્રકારની લોનની જરૂરીયાત છે?',
            loanType: 'લોનનો પ્રકાર'
        },
        newFlowToExisting: {
            title: 'હાલનો ગ્રાહક',
            messageOne: 'તમે પહેલેથી જ મૂલ્યવાન કિના છે રા ગ્રાહક!',
            messageTwo: 'તમારી અરજી onlineનલાઇન ચાલુ રાખવા માટે આગળ પસંદ કરો. અથવા, અમને ક callલ કરો અને અમે તમને મદદ કરવામાં આનંદ કરીશું!'
        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'કિનારાના મૂલ્યવાન ગ્રાહક બનવા બાદલ આભાર!',
            pleaseEnterDetailsBelow: 'તમારી નવી અરજીની પ્રક્રિયા શરૂ કરવા માટે કૃપા કરીને નીચે આપેલ વિગતો દાખલ કરો',
            personalPanNum: 'વ્યક્તિગત પાન નંબર',
            loanIdNum: 'કસ્ટમર ID (વૈકલ્પિક) '
        },
        foreCloseDetail: {
            verifyBusinessDetails:'વ્યવસાય વિગતો ચકાસો',
            foreClouserDetails:'પૂર્વ ચુકવણી',
            gettingDetails:'વિગતો મેળવી રહી છે',
            IunderStand: 'હું સમજું છું કે નવી લોન મેળવવા માટે મારી હાલની લોન  ની પૂર્વ ચુકવણી કરવાની જરૂર પડી શકે છે',
            Iconsent: 'હું નીચેની હાલની લોન (ઓ) ની પૂર્વ ચુકવણી માટે સંમત છું અને આ લોન અરજી સાથે આગળ વધતા પહેલા, કંપની દ્વારા આવા પૂર્વ ચુકવણી માટે આપેલ પૂર્વ ચુકવણી ચાર્જ સ્વીકારું છું.',
            accountId: 'પૂર્વ ચુકવણી લોન એકાઉન્ટ ID:',
            accountLoanOutStand: 'પૂર્વ ચુકવણી એકાઉન્ટ લોન બાકી રકમ:',
            foreCloseChange: 'પૂર્વ ચુકવણી ચાર્જ:',
            totalForeCloseDeduct: 'પૂર્વ ચુકવણી કપાત:',
            exit: 'બહાર નીકળો'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'કૃપા કરીને નીચે આપેલ વર્તમાન વિગતો ચકાસો અને અપડેટ કરો',
            businessName: 'વ્યવસાયનું નામ',
            businessRegAs: 'તમારો વ્યવસાય કાયા નામે નોંધાયેલ છે',
            businessType: 'વ્યવસાયનો પ્રકાર',
            businessSector: 'તમારા વ્યવસાયના મુખ્ય ક્ષેત્રને પસંદ કરો',
            businessSubSector: 'વિશિષ્ટ વ્યવસાય ક્ષેત્ર'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'નીચે આપણી સિસ્ટમમાં તમારી વર્તમાન વિગતો છે',
            PanNumber: 'પાનકાર્ડ નંબર',
            businessOwnerName: 'વ્યવસાય માલિકનું નામ',
            Dob: 'જન્મ તારીખ',
            coAppName: 'સહ-અરજદારનું નામ',
            clickNext: "ચાલુ રાખવા માટે આગળ ક્લિક કરો."
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'નીચે તમારી વર્તમાન સહ-અરજદાર વિગતો છે',
            coAppMobileNum: 'સહ-અરજદાર મોબાઇલ નંબર',
            coAppEmail: 'સહ-અરજદાર ઇમેઇલ આઈડી',
            ifAboveDetails: 'ઉપર વિગતો સાચી છે, તો આગલું ક્લિક કરો ચાલુ રાખવા માટે.',
            tabToEdit: 'માહિતીને સંપાદિત કરવા માટે આયકન પર ટેપ કરો'
        }
    },
    Telugu: {
        whoIsInvolved:'వ్యాపారంలో ఎవరు పాల్గొంటున్నారు?',
        nomineeHeader:'బీమా వివరాలు',
        loanProduct:'రుణ ఉత్పత్తి',
        typeOfLoan:'రుణ రకం',
        lapFlow: {
            nameOfTenant:'అద్దెదారు పేరు',
            referenceNumber:'సూచన సంఖ్య',
            rentalAgreement:"అద్దె ఒప్పందం",
            nocForm:'అద్దెదారు నుండి NOC',
            TenantNumber:'అద్దెదారు ###',
            propGiftRegSixtyDaysBefore:'ఆస్తి 60 రోజుల క్రితం గిఫ్ట్ డీడ్/ సెటిల్‌మెంట్ డీడ్‌గా నమోదు చేయబడిందా?',
            propertyIsGiftDeed:"ఆస్తి గిఫ్ట్ డీడ్/సెటిల్‌మెంట్ డీడ్‌గా నమోదు చేయబడిందా?",
            numberOfTenants:'అద్దెదారుల మొత్తం సంఖ్య ఎంత?',
            coOwnerAgeBelow21:'ఆస్తి యొక్క సహ-యజమానులు ఎవరైనా <21 సంవత్సరాల వయస్సు గలవారా?',
            coOwnerAgeAbove70:'ఆస్తి యొక్క సహ-యజమానులు ఎవరైనా >70 సంవత్సరాల వయస్సు గలవారా?',
            billDiscountingType:"",
            lapLabel:'ఆస్తిపై రుణం',
            stlString:"స్వల్పకాలిక రుణం",
            ltlString:'దీర్ఘకాలిక రుణం',
            assetPurchase:'యంత్రం కొనుగోలు',
            propertyHasbeenReject:{labelOne:'మీ ఆస్తిపై  రుణం దరఖాస్తు తిరస్కరించబడినది',labelTwo:'మీరు వేరే రుణ రకాన్ని ఎంచుకోవాలనుకుంటున్నారా? '},
            howManyCoOwners:'ఎంత మంది అదనపు ఆస్తి యజమానులు ఉన్నారు?',
            eligiblityFailStatusMsg:{
                collateralLoan:'మీరు మీ లోన్ పొందడానికి కేవలం 3-దశల దూరంలో ఉన్నారు కొనసాగించడానికి తదుపరిని  క్లిక్ చేయండి'
            },
            appRejectO9aO9b:{
                labelOne:'Your application for LAP has been rejected.',
                labelTwo:'Do you want to change the loan Product Type?'
            },
            propertyEligibleFailSecond:{
                labelOne:'ఈ ఆస్తి అర్హత కూడా విఫలమైంది',
                labelTwo:"వేరొక రుణ రకాన్ని ఎంచుకోండి "
            },
            Years:'సంవత్సరాలు',
            propertyDocumentTitle:'ఆస్తి పత్రాలు',
            lapTitle: 'ఆస్తిపై రుణం',
            propertyDocument: {
                typePropertyAddress:{labelOne:'',labelTwo:'ఆస్తి చిరునామా ను  క్రింద టైప్ చేయండి'},
                revenueDocument: {
                    labelOne: '(  ఖాతా , పట్టా , చిట్టా , అడంగల్  లేదా  7/12)',
                    labelTwo: 'ఆదాయ పత్రాలను అప్‌లోడ్ చేయండి ',
                },
                encumbranceCert: {
                    labelOne: '',
                    labelTwo: 'గత 15 సంవత్సరాల ఎన్‌కంబరెన్స్ సర్టిఫికెట్‌ని అప్‌లోడ్ చేయండి'
                },
                taxPaidReceipt: {
                    labelOne: '',
                    labelTwo: 'తాజా పన్ను చెల్లింపు రసీదుని అప్‌లోడ్ చేయండి'


                },
                uploadSaleDeed: {
                    labelOne: '',
                    labelTwo: 'టైటిల్ డీడ్ / సేల్ డీడ్ అప్‌లోడ్ చేయండి'
                },
                refrenceNum: { labelOne: '', labelTwo: 'సూచన సంఖ్యను నమోదు చేయండి' }
            },
            areAllPropertyOwnerListed: 'ఆస్తి యజమానులందరూ జాబితా చేయబడి ఉన్నారా?',
            coAppDetails: 'మా సిస్టమ్‌లో మీ కో-అప్లికెంట్-1 ప్రస్తుత వివరాలు క్రింద ఉన్నాయి.',
            coAppAlsoCoOwner: 'ఈ సహ-దరఖాస్తుదారు ఇంటి సహ యజమాని కూడానా?',
            propertyEligible: { labelOne: 'ఆస్తి అర్హత విఫలమైంది.', labelTwo: 'మీరు మరొక ఆస్తిని తాకట్టు పెట్టాలనుకుంటున్నారా?' },
            doyouhaveOriginalPropertyDoc: 'మీ దగ్గర అసలు ఆస్తి పత్రం ఉందా?',
            propertyPincode: { labelOne: '', labelTwo: 'ఆస్తి పిన్‌కోడ్' },
            oldestCoOwner: 'పాత సహ యజమాని వయస్సు ఎంత?',
            youngestCoOwner: "చిన్న సహ యజమాని వయస్సు ఎంత?",
            propertyCoOwnerCnt: 'ఆస్తి యొక్క సహ-యజమానుల సంఖ్య?',
            currentLoanAgainstProperty: 'ఆస్తిపై ప్రస్తుతం  రుణం ఉందా?',
            propertyDetails: 'ఆస్తి వివరాలు',
            valueOfProperty: 'ఆస్తి యొక్క సుమారు విలువ ఎంత?',
            relationshipOftheProperty: 'ఆస్తి యజమాని(లు)కి మీకు ఉన్న సంబంధం ఏమిటి?',
            collaterelProperty: 'తాకట్టుగా అందించబడుతున్న ఆస్తికి మీరు యజమానివా?',
            propertyOccupancy: 'ఇచ్చిన ఆస్తి యొక్క ఆక్యుపెన్సీ ఎంత?',
            propertyCategory:'తాకట్టుగా అందించబడుతున్న ఆస్తి యొక్క వర్గం ఏమిటి?',
            loanAmt2to50l: {
                twoLacToFiftyLac1:'మొత్తం: ₹ 2 లక్షల నుండి ₹ 40 లక్షలు వరకు ',
                twoLacToFiftyLac2: 'కాల పరిమితి  12 నుండి 72 నెలలు',
            },
            loanAmtUpto2l: {
                twoLahk1: 'మొత్తం: ₹ 50,000 నుండి 2 లక్షలు వరకు ',
                twoLahk2: 'కాల పరిమితి : < 12 నెలలు',
            },
            loanAmtUpto30l: {
                aplStr:'మొత్తం: ₹ 1 లక్ష నుండి 30 లక్షలు వరకు ',
                thirtyLahk1: 'మొత్తం: ₹ 50,000 నుండి 30 లక్షలు వరకు ',
                thirtyLahk2: 'కాల పరిమితి : > 6 నెలలు',
            },
            whatTypeLoanYouNeed: 'మీకు ఏ రకమైన రుణం అవసరం?',
            loanType: 'రుణ రకం'
        },
        newFlowToExisting: {
            title: 'ఇప్పటికే ఉన్న కస్టమర్',
            messageOne: 'మీరు ఇప్పటికే విలువైన కినారా కస్టమర్!',
            messageTwo: 'మీ దరఖాస్తును ఆన్‌లైన్‌లో కొనసాగించడానికి తదుపరిదాన్ని ఎంచుకోండి. లేదా, మాకు కాల్ చేయండి మరియు మేము మీకు సహాయం చేయడానికి సంతోషిస్తాము!'
        },
        pancardVerifyPage: {
            ThankYouKinaraCust: 'విలువైన కినారా కస్టమర్‌గా ఉన్నందుకు ధన్యవాదాలు!',
            pleaseEnterDetailsBelow: 'మీ కొత్త దరఖాస్తు ప్రక్రియను ప్రారంభించడానికి దయచేసి మీ వివరాలను దిగువన నమోదు చేయండి',
            personalPanNum: 'వ్యక్తిగత పాన్ సంఖ్య',
            loanIdNum: 'కస్టమర్ ID (ఐచ్ఛికం)'
        },
        foreCloseDetail: {
            verifyBusinessDetails:'వ్యాపార వివరాలను ధృవీకరించండి',
            foreClouserDetails:'ముందస్తు చెల్లింపు ',
            gettingDetails:'వివరాలను పొందడం',
            IunderStand: 'తాజా రుణాన్ని పొందేందుకు నా ప్రస్తుత రుణం(లు) ఫోర్‌క్లోజ్ చేయవలసి ఉంటుందని నేను అర్థం చేసుకున్నాను',
            Iconsent: 'ఈ లోన్ అప్లికేషన్‌తో కొనసాగడానికి ముందు, కింది ఇప్పటికే ఉన్న లోన్(ల) యొక్క ఫోర్‌క్లోజర్‌కు నేను సమ్మతిస్తున్నాను మరియు అటువంటి ముందస్తు చెల్లింపు కోసం కంపెనీ ద్వారా తెలియజేయబడిన ఫోర్‌క్లోజర్ ఛార్జీలను అంగీకరిస్తున్నాను.',
            accountId: 'ఫోర్‌క్లోజర్ లోన్ ఖాతా ID:',
            accountLoanOutStand: 'ఫోర్‌క్లోజర్ ఖాతా లోన్,బాకీ ఉన్న మొత్తం:',
            foreCloseChange: 'ఫోర్‌క్లోజర్  ఛార్జీలు:',
            totalForeCloseDeduct: 'ఫోర్‌క్లోజర్  తగ్గింపులు:',
            exit: 'నిష్క్రమించు'
        },
        verifyBusinessDetail: {
            pleaseVerify: 'దయచేసి మీ ప్రస్తుత వివరాలను ధృవీకరించండి మరియు నవీకరించండి',
            businessName: 'వ్యాపారం పేరు',
            businessRegAs: 'వ్యాపారం ఎలా  నమోదు చేయబడింది',
            businessType: 'వ్వ్యాపార రకం',
            businessSector: 'ప్రధాన వ్యాపార రంగం',
            businessSubSector: 'నిర్దిష్ట వ్యాపార రంగం'
        },
        belowAreYourCurrentDetails: {
            belowDetailsCurr: 'మా సిస్టమ్‌లో మీ ప్రస్తుత వివరాలు క్రింద ఉన్నాయి',
            PanNumber: 'పాన్ సంఖ్య',
            businessOwnerName: 'వ్యాపార యజమాని పేరు',
            Dob: 'పుట్టిన తేది',
            coAppName: 'సహ దరఖాస్తుదారుడి పేరు',
            clickNext: "కొనసాగించడానికి తదుపరి క్లిక్ చేయండి."
        },
        currentCoAppDetail: {
            belowCurrCoApp: 'మీ ప్రస్తుత సహ-దరఖాస్తుదారు వివరాలు క్రింద ఉన్నాయి',
            coAppMobileNum: 'సహ-దరఖాస్తుదారు మొబైల్ సంఖ్య',
            coAppEmail: 'సహ దరఖాస్తుదారు ఇమెయిల్ ఐడి',
            ifAboveDetails: 'పై వివరాలు సరైనవి అయితే, కొనసాగించడానికి తదుపరి క్లిక్ చేయండి.',
            tabToEdit: 'సమాచారాన్ని సవరించడానికి చిహ్నంపై నొక్కండి'
        }
    }
}

