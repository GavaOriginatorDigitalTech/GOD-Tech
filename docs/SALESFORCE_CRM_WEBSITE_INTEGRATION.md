# Gava Originator Digital Tech — Salesforce CRM and Website Integration

**Documentation date:** 30 December 2026  
**Project:** Gava Lead Management  
**CRM platform:** Salesforce Developer Edition  
**Website hosting:** GitHub Pages  
**Integration:** Salesforce Web-to-Lead

## 1. Project purpose

Gava Originator Digital Tech is developing a CRM process to capture and manage prospective-client enquiries submitted through its website. Salesforce is used as the central place to store and manage these enquiries as Lead records.

The initial objective is to reduce manual copying of website enquiries, capture useful project information, and establish a foundation for follow-ups, reporting and a dedicated Gava Lead Management App.

## 2. Website and Salesforce environment

- **Website:** https://gavaoriginatordigitaltech.github.io/GOD-Tech/
- **Enquiry page:** https://gavaoriginatordigitaltech.github.io/GOD-Tech/client-brief.html
- **GitHub repository:** https://github.com/GavaOriginatorDigitalTech/GOD-Tech
- **Salesforce organisation:** Gava Originator Agency (Developer Edition)
- **Primary Salesforce object:** Lead
- **Integration method:** Web-to-Lead

The current build uses Leads as the primary enquiry records. Contacts were not available in the current organisation, so Contacts are not part of the initial implementation.

## 3. Salesforce configuration

### 3.1 Lead object

A Lead represents a prospective client or organisation that has expressed interest in Gava's services. Website enquiries are intended to create Lead records that can be reviewed and managed in Salesforce.

Standard Lead information used by the integration includes:

- First Name
- Last Name
- Company
- Email
- Phone
- Lead Source
- Lead Status
- Lead Owner

The Lead Source value submitted by the website is `Web`.

### 3.2 Custom Lead fields

The Lead object was extended with fields relevant to Gava's enquiry process:

| Field | Purpose |
|---|---|
| Service Interested In (`Service_Interested_In__c`) | Categorises the service requested |
| Estimated Budget (`Estimated_Budget__c`) | Stores a numeric estimated budget as currency |
| Preferred Contact Method | Records the visitor's preferred communication method |
| Project Requirements | Stores the visitor's project description and additional requirements |

The Service Interested In picklist was configured with these values:

- Web & Applications
- CRM Systems
- Automation
- Creative & Branding
- Data & Reporting
- Personal Digital Profiles
- Other

The Lead page layout was customised using the **Custom: Sales Profile** layout to make the additional Gava fields available when reviewing a Lead.

**Budget mapping note:** Estimated Budget is a Salesforce Currency field and should receive a numeric value. Text ranges such as “R500–R1,000” should not be submitted directly into this field. If a visitor selects a budget range, that range can instead be retained in the Project Requirements text unless the website is changed to submit a numeric amount.

## 4. Website enquiry form

The Gava enquiry form is located in `client-brief.html`. It collects information intended to help Gava understand and respond to a project enquiry.

The visible form includes information such as:

- Client name and business name
- Contact details
- Role or position
- Requested service
- Service-specific questions
- Estimated budget range
- Project timing
- Additional project details
- Privacy consent

The website's JavaScript processes the visible form values and prepares the Salesforce submission. The implementation maps the visitor's name into first-name and last-name fields, applies a fallback company value where required, maps the selected service to the Salesforce picklist, and prepares project requirements.

## 5. Salesforce Web-to-Lead connection

Salesforce Web-to-Lead accepts form submissions from a website and can create Lead records in the Salesforce organisation.

The website uses the Salesforce Web-to-Lead endpoint:

```text
https://web.to.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=00Dd200000kady2
```

The form includes Salesforce-generated field identifiers so that submitted values can be mapped to the correct standard and custom Lead fields.

The current implementation uses a hidden Salesforce form and an iframe target named `gava-salesforce-response`. This allows the form submission to take place without navigating the visitor away from the visible enquiry page.

**Verification requirement:** The iframe submission mechanism alone does not prove that Salesforce accepted the submission. Confirm successful processing by checking that the expected Lead record appears in Salesforce and that its fields contain the expected values.

## 6. reCAPTCHA verification

Google reCAPTCHA verification was restored to the website enquiry form using the Salesforce-generated configuration.

The implementation includes:

- Google's reCAPTCHA JavaScript library
- A visible reCAPTCHA checkbox
- Salesforce CAPTCHA settings
- A hidden `g-recaptcha-response` field
- Client-side validation that prevents submission when the visitor has not completed the checkbox
- Timestamp updating for the Salesforce form submission

The public reCAPTCHA Site Key may appear in the website code. The Secret Key must remain private and must only be configured in the appropriate Salesforce settings. Never commit a Secret Key to GitHub or include it in public documentation.

The Site Key and Secret Key must be a valid matching pair, and Salesforce's Web-to-Lead reCAPTCHA requirement must be configured consistently.

## 7. WhatsApp communication

The enquiry page also provides a separate WhatsApp communication action for Gava:

- **WhatsApp:** +27 70 679 7350

The website can prepare a WhatsApp message containing a copy of the visitor's enquiry information.

WhatsApp and Salesforce are separate actions:

- The Salesforce form submission is responsible for sending the enquiry to the CRM.
- The WhatsApp action opens WhatsApp with a prepared message.

Opening WhatsApp does not prove that a Lead was created, and a successful Salesforce submission does not prove that a WhatsApp message was sent.

## 8. GitHub implementation and deployment

The Salesforce integration was implemented in the existing `client-brief.html` file in the `GavaOriginatorDigitalTech/GOD-Tech` repository.

The reCAPTCHA restoration and related form integration update was committed as:

`942e71bbb60d78db74056c6f5cb55f21d35ee75c`

GitHub Pages serves the website from the repository. The website's existing enquiry page design was retained while the Salesforce submission functionality and CAPTCHA verification were restored.

## 9. Testing and current status

The website enquiry process, CAPTCHA display/validation, Salesforce form configuration and WhatsApp action were reviewed. The user reported that the integration was working at the end of the testing session.

A complete acceptance test should still confirm each submitted Lead directly in Salesforce. Recommended checks include:

| Test | Expected result |
|---|---|
| Submit a valid enquiry | A new Lead appears in Salesforce |
| Submit without completing CAPTCHA | The website blocks submission |
| Select CRM Systems | The Lead's service field shows CRM Systems |
| Select Web & Applications | The Lead's service field shows Web & Applications |
| Enter an email address | The Lead contains the submitted email |
| Enter a phone number | The Lead contains the submitted phone |
| Enter project details | Project Requirements contains the submitted details |
| Use the WhatsApp action | WhatsApp opens with the prepared enquiry |

If a submission does not appear, check Salesforce Lead list filters and confirm the actual Lead record before concluding that the integration succeeded.

## 10. Reports and dashboard work

Development has started on a Salesforce dashboard named:

`Gava Lead Management Dashboard`

The first planned report is:

`Gava - Total Leads`

The report is being prepared in Salesforce Report Builder. The intended initial filters are **All Leads** (if available) and **Created Date: All Time**. No row grouping is required for the initial total.

The report and dashboard components were still in progress at the time of this documentation. Planned dashboard measures are:

1. Total Leads
2. Leads by Status
3. Leads by Service
4. Leads requiring follow-up
5. Overdue follow-up Tasks

## 11. Gava Lead Management App roadmap

The selected approach is to build a dedicated Salesforce Lightning App using existing Salesforce functionality rather than creating a separate database.

Planned app navigation and capabilities:

- **Dashboard:** overview of enquiry and follow-up activity
- **Leads:** view, search, review and update prospective-client records
- **Tasks:** organise calls and other follow-up activities
- **Reports:** review lead volume, status, service interest and activity
- **Dashboards:** display selected CRM reports

Contacts are excluded from the initial design because they were not available in the current organisation.

## 12. Current limitations and considerations

- The current Salesforce Developer Edition is being used for development, learning and demonstration. It should not be treated as a production multi-user deployment without reviewing licensing and production requirements.
- Contacts are not included in the current build.
- Dashboard reports and components are not yet complete.
- Follow-up automation and notifications have not yet been configured.
- Duplicate prevention, robust error handling and a clear visitor-facing submission confirmation need further consideration.
- The Web-to-Lead integration should be tested with real end-to-end record verification.
- Personal information collected through the form should be handled in line with applicable privacy requirements, including POPIA where applicable.
- Credentials and secret keys must never be committed to the public repository.

## 13. Development status

| Work item | Status |
|---|---|
| Configure Salesforce Developer Edition organisation | Completed |
| Create custom Lead fields | Completed |
| Customise Lead page layout | Completed |
| Enable and configure Web-to-Lead | Completed |
| Connect website enquiry form | Implemented |
| Restore reCAPTCHA verification | Implemented |
| Review website form and WhatsApp behaviour | User-confirmed working |
| Verify all field mappings through end-to-end record checks | Further testing recommended |
| Create Total Leads report | In progress |
| Build dashboard components | Pending |
| Configure Salesforce Lightning App | Pending |
| Configure follow-up Tasks and processes | Pending |
| Create additional reports | Pending |
| Configure automation and notifications | Pending |

## 14. Summary

Gava Originator Digital Tech has configured Salesforce as the CRM platform for managing website enquiries. The Gava website's enquiry form has been connected to Salesforce through Web-to-Lead, with custom Lead fields for service interest, estimated budget, preferred contact method and project requirements.

The form also includes reCAPTCHA verification and a separate WhatsApp communication action. The next phase is to complete the Total Leads report, build the dashboard, and configure the Gava Lead Management Lightning App around Leads, Tasks, Reports and Dashboards.

The intended outcome is a practical CRM workflow that captures prospective-client enquiries from the website and supports their management and follow-up in Salesforce.
