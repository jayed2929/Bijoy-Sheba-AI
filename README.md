# Bijoy Sheba AI — Role-based Frontend Prototype

A Bangla-first, mobile-first frontend-only hackathon prototype with separate Patient and Doctor experiences.

## Included features

### Login and roles
- Bangla login screen with the slogan **“সব সমাধান একসাথে”**.
- Patient and Doctor role selection.
- Demo quick-login buttons for judges.
- Separate navigation and dashboards for patients and doctors.

### Patient interface
- Doctor directory with specialty filtering.
- Appointment registration form with date, time, brief reason, consultation fee, and simulated payment method selection (bKash/Nagad/Card).
- Appointment serial and payment-demo confirmation.
- Upload list for previous prescriptions, lab reports, X-rays, and other image/PDF files.
- Blood donor search by blood group and location, with simulated message/poke notifications.
- Ambulance search by location with demo service rates and clearly marked placeholder phone numbers.
- Sample pharmacy search.
- In-app demo notification center.

### Doctor interface
- Doctor dashboard with today's queue summary.
- Patient queue ordered by serial number.
- Patient detail and report filename view.
- “Prepare next patient” alert / poke flow.
- Consultation completion and next-patient transition.
- In-app demo notifications that appear for the target patient account in the same open browser session.

## Run locally

Open `index.html` directly in a modern browser, or run a static server:

```bash
npx serve .
```

## Deploy as submission #4

This is a static site and can be published through Netlify Drop, Vercel, or GitHub Pages. Upload/publish the project folder containing `index.html`.

## Important limitations — prototype only

- No backend, database, real authentication, OTP, accounts, or cloud file storage.
- Uploaded documents are held only in the current browser tab's memory; they are not sent to a server and disappear after refresh or logout.
- Doctor profiles and fees, donors and availability, ambulance providers/rates/numbers, pharmacy stock, appointments, and notifications are sample data.
- The displayed ambulance phone number is a placeholder (`01XXXXXXXXX`) and is not callable.
- The payment screen is simulated; no money is charged. Real bKash/Nagad/card payments require a compliant payment gateway and server-side verification.
- Donor requests and doctor queue alerts are in-app demo notifications only. They do not send SMS, WhatsApp, or push messages.
- No medical diagnosis, treatment recommendation, or prescription is provided.
- Before a real launch, add secure backend authentication, role/permission checks, encrypted medical-record storage, explicit patient consent, verified doctors and donors, real ambulance partners, emergency workflows, payment verification, audit logs, and compliance review.

## Font

The interface loads **Noto Sans Bengali** and **Hind Siliguri** from Google Fonts. An internet connection is needed to download these fonts; system fallbacks are provided.

## Suggested demo walkthrough

1. Use **রোগী হিসেবে দেখুন**. Open **রিপোর্ট**, add a sample PDF/image, then open **ডাক্তার** and take a serial. The payment step is simulated.
2. Log out and use **ডাক্তার হিসেবে দেখুন**. Open **রোগীর সিরিয়াল**. Choose the next patient and send an alert; the target patient's in-app notifications can be seen by logging in as that patient name.
3. In the patient account, open **রক্তদাতা**, select a blood group and location, then use **বার্তা / পোক দিন**.
4. Open **অ্যাম্বুলেন্স**, search an area such as কাপ্তাই or রাঙামাটি সদর, and inspect the sample rate and placeholder phone number.
5. Test the screens on a mobile viewport; the navigation changes to a bottom bar.
