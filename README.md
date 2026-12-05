# Bijoy Sheba AI — V3.3.1 (Raozan Pilot Edition)

**Bangla-first rural healthcare access platform prototype**  
**Pilot area:** Raozan Upazila, Chattogram, Bangladesh  
**Team:** CoderGEN

## Team

- **Mohammad Abu Jayed**
- **Sayed Safayat Habib Tihan**

## Project overview

Bijoy Sheba AI is a frontend prototype for improving access to specialist healthcare for people living in rural and upazila areas. The Raozan pilot concept connects patients with doctors, helps organize medical records, supports remote health checks through local health-centre candidates, and brings medicine and emergency blood-request coordination into one platform.

The platform is designed to support two patient access pathways:

1. **Direct access:** patients use the platform themselves to find doctors, book appointments, manage records and request services.
2. **Assisted access:** patients can receive help through a participating local healthcare facility. The separate Community Health Assistant login option is hidden from the V3.3.1 public login screen; the assisted-care concept and related source modules are retained for possible future use.

## Current demo roles

The V3.3.1 login screen exposes six demo roles:

1. **Patient** — doctor discovery, symptom-guided specialist finder, appointments, medical records, health checks, medicine requests and blood requests.
2. **Doctor** — patient queue, next-patient alerts, patient-record preview, prepared AI briefing, consultation notes, prescriptions and remote test review.
3. **Centre Operator** — demo health-centre inventory updates, health-check requests and measurement entry.
4. **Pharmacy** — pharmacy registration submission, medicine listings, stock and price updates, medicine requests, pickup and delivery status.
5. **Donor** — demo donor profile, availability, matching blood-request notifications and response.
6. **Platform Admin** — demo pharmacy application review, inventory and medicine-request monitoring, blood-request monitoring and reports.

**Note:** The Community Health Assistant is not a separate selectable login role in V3.3.1. Its dedicated login card and shortcut were removed as requested. Related assisted-registration and booking modules remain in the source code but are not presented as a public login option.

## Main features

### Patient and doctor care

- Bangla-first patient and doctor interfaces.
- Specialist directory with specialty filtering.
- Scripted AI Specialist Finder that asks about symptoms and suggests a possible care department; it does not diagnose or prescribe.
- Doctor list sorting by consultation fee (low-to-high and high-to-low) and minimum/maximum fee filters.
- Sample doctor profiles with specialty, qualifications, experience, chamber details, fees and appointment information.
- Appointment booking, serial generation and simulated payment confirmation.
- Temporary medical report upload and patient medical-record view.
- Prepared sample Bangla report explanation and doctor-facing patient briefing.
- Doctor queue with waiting, ready, consulting and completed workflow states.
- In-app demo notification when a doctor marks the next patient ready.
- Sample consultation notes, doctor-created sample prescriptions and follow-up information.

### Raozan Remote Health Check Point — V3.2

- Patient can select health checks such as blood pressure, blood glucose, SpO2, temperature, weight, ECG or CBC.
- Smart Health Centre Finder lists Raozan candidate centres and contact details.
- Device/test availability defaults to **Unknown / Call to Confirm** unless updated in the demo by a centre operator.
- Patients can call a centre using its published phone link and submit a demo health-check request.
- Centre Operator can update demo inventory after acknowledging that the equipment was physically checked, and enter fictional measurements.
- Doctors can review submitted demo measurements with centre, operator, date and time information.
- Patients can view their submitted sample results.

### Medicine & Emergency Supply Network — V3.3

**Patient: Find Medicine**
- Search fictional demo medicine inventory using Bangla or English terms, including sample brand and generic names.
- Filter by Raozan area and reported stock state.
- View pharmacy, medicine name, strength, sample quantity, sample price, last-confirmed time and contact/request options where configured.
- Unknown or stale stock is shown as **Needs Confirmation / ফোনে নিশ্চিত করুন**, not as confirmed live stock.
- Submit medicine requests and select pharmacy pickup or delivery request.
- Track medicine-request status in My Medicine Requests.

**Pharmacy dashboard**
- Submit a pharmacy registration application.
- Add, edit and remove demo medicine listings.
- Update quantity, price and availability status.
- Review, accept or reject patient medicine requests.
- Update preparation, pickup and delivery-request status.

**Emergency Blood Request and donor network**
- Submit a request with blood group, units, hospital/facility, location, required date/time, contact person and consent.
- Register a demo donor with blood group, location, availability and consent to receive requests.
- Match synthetic demo donors by blood group and approximate area.
- Donors can respond to matching demo requests and update availability.
- Track request states such as pending, donors notified, donor responded, connected with facility, fulfilled or cancelled.
- Donor private contact details are not publicly exposed.

**Platform Admin**
- Review and approve/reject demo pharmacy applications.
- Monitor demo pharmacy inventory and medicine requests.
- Monitor blood requests and user reports.

## Demo accounts

Use the role buttons on the login screen. Sample accounts include:

| Role | Demo name | Demo phone |
|---|---|---|
| Patient | মোঃ রহিম | 01700000000 |
| Doctor | ডা. নুসরাত জাহান | 01800000000 |
| Centre Operator | রাউজান কেন্দ্র অপারেটর | 01600000000 |
| Pharmacy | রাউজান সেবা ফার্মেসি | 01500000000 |
| Donor | মোঃ সোহেল (নমুনা) | 01700000000 |
| Platform Admin | Bijoy Sheba Admin | 01400000000 |

These are fictional demo identities and numbers, not real users or service contacts. The Raozan facility contact details shown separately in the centre finder are sourced from public directories and must be rechecked before use.

## Recommended demo journeys

### Journey 1 — Patient to doctor

1. Log in as Patient.
2. Open the AI Specialist Finder and complete the scripted symptom questions.
3. Review the suggested care department (not a diagnosis).
4. Filter the sample doctor list by specialty and consultation-fee range.
5. Select a sample doctor and create an appointment.
6. Log out and log in as Doctor.
7. Open the patient queue, review the prepared AI briefing and source-record preview.
8. Send the next-patient alert, complete the sample consultation and create a sample prescription.
9. Return to the Patient account to view appointment status and the sample prescription.

### Journey 2 — Remote Health Check Point

1. Log in as Patient and open Remote Health Check.
2. Select required measurements and browse Raozan candidate centres.
3. Confirm that device availability is unknown until a centre reports it; use the call-to-confirm link where needed.
4. Submit a demo health-check request.
5. Log in as Centre Operator and update demo inventory only for the demonstration; enter fictional measurement values.
6. Log in as Doctor and review the submitted remote-test result.
7. Return to Patient to view the sample result.

### Journey 3 — Medicine request

1. Log in as Patient and open Find Medicine.
2. Search by Bangla or English medicine name.
3. Review sample pharmacy listings and stock-confirmation status.
4. Submit a demo pickup or delivery request.
5. Log in as Pharmacy and accept/reject the request or update its preparation status.
6. Return to Patient and view the request timeline.

### Journey 4 — Emergency blood request

1. Log in as Patient and submit a demo blood request with blood group, units, facility and location.
2. Log in as Donor and review a matching synthetic demo request.
3. Respond to the request and update availability.
4. Return to Patient to view the demo response status.

### Journey 5 — Admin review

1. Log in as Platform Admin.
2. Review a demo pharmacy registration application.
3. Inspect demo inventory and medicine requests.
4. Review blood requests and reports.

## Raozan centre information and data provenance

The centre finder includes candidate facilities for the Raozan pilot. Their presence in the prototype does **not** mean they have partnered with CoderGEN or Bijoy Sheba AI.

- **Raozan Upazila Health Complex:** the DGHS Facility Registry profile lists phone **01701248422**, landline **0302656104**, location and services including OPD, Pharmacy, IPD, Pathology, Ambulance and Emergency. The listing does not confirm the current availability or working condition of any specific device/test.  
  Official profile: https://hrm.dghs.gov.bd/public/facility-registry/facilities/812/profile?tab=detailed-information
- **Apollo Diagnostic Center:** the DGHS Facility Registry lists a Consultancy & Diagnostic Center at School Market, Noapara Patherhat, Raozan, phone **01819305032**. Its registry summary does not establish individual device inventory; the detailed major-service field marks Pathology as No. Confirm services and contacts directly before visiting.  
  Official profile: https://hris.mohfw.gov.bd/public/facility-registry/facilities/33091/profile?tab=detailed-information
- **Raozan Newlife General Hospital & Diagnostics Centre:** name, address and phone **01805100041** appear in a third-party public directory. This is not presented as an independently verified DGHS facility record.  
  Public listing: https://bdhealth.online/hospitals/raozan-newlife-general-hospital-diagnostics-centre

All device availability starts as unknown unless updated inside the demo. A demo inventory change is not a real-time equipment feed or independent verification. Phone numbers, service hours, test menus and prices must be reconfirmed with each facility. Obtain permission and a written agreement before presenting any facility as an official project partner.

## Run locally

1. Download and extract `bijoy-sheba-ai-v3.3.1-raozan-updated.zip`.
2. Open `bijoy-sheba-ai-v3/index.html` in a modern browser.
3. Select one of the six visible demo roles on the login screen.
4. Use the demo journeys above to explore the prototype.

The project is a static, single-page frontend and does not require a build step or package installation.

## Technology and implementation status

- HTML, CSS and JavaScript in a static frontend prototype.
- Bangla typography uses Noto Sans Bengali and Hind Siliguri where available.
- Responsive layouts for desktop and mobile.
- Demo workflows share in-memory state when switching roles in the same open browser tab.
- No production backend, database, external AI service, live device connection, payment gateway, SMS/push notification provider or delivery API is connected.

## Important limitations and safety

- This is a **frontend-only hackathon demo**, not a live healthcare service.
- All patient, doctor, pharmacy, medicine, donor, appointment, measurement, test-result and prescription examples are fictional demo data.
- Demo AI Specialist Finder is scripted. AI report explanations and doctor briefings are prepared sample outputs; no AI model or clinical inference is connected.
- The app does not diagnose, prescribe, determine medicine substitutions, interpret medical-device readings or replace a clinician.
- A suggested specialty is not a diagnosis. A qualified clinician determines the appropriate care pathway.
- Health-check values must not be taken from the demo as real measurements. Real measurements require appropriate devices, trained operators, quality control and clinical review.
- Pharmacy inventory is not live. Unknown/stale stock must be confirmed directly with the pharmacy. Prescription-only medicines require appropriate prescription review by authorized pharmacy professionals before dispensing.
- Blood donor matching is only a coordination aid. A blood-group match does not guarantee compatibility or safe transfusion. Medical screening, crossmatching, collection and transfusion must be handled by an appropriate licensed facility/blood bank. Donor data must remain private and request notifications require donor consent.
- No real medicine order, delivery, blood request, donor contact, ambulance dispatch, appointment, payment or clinic booking is created.
- Uploaded files are held temporarily in browser memory; they are not securely stored on a server. Do not upload real patient records or personal health information.
- Demo state resets when the page is refreshed or closed.

Before any live pilot, obtain applicable DGHS/DGDA and other required approvals, written facility and provider partnerships, verified doctor/pharmacy onboarding, device approval and quality controls, staff training, infection-prevention and sharps/waste procedures, secure in-country health-data hosting, consent and revocation, role-based access controls, audit logs, prescription controls and reliable notification/payment integrations. Medical decisions and prescriptions must remain with appropriately registered clinicians.

## Round 1 submission note

This version is intended as a publicly accessible static frontend mockup/prototype. It intentionally contains no backend, database, external AI model/API, payment gateway or external delivery integration. Confirm the current hackathon rules and deadlines before adding restricted functionality.

## Public static deployment

The project is a single-page static frontend. To publish the mockup, upload the extracted `bijoy-sheba-ai-v3` folder to a static hosting service such as Netlify Drop, or publish it using GitHub Pages. Open the resulting public URL on both desktop and mobile and test the key demo journeys before submitting.
