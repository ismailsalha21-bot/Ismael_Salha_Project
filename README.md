# Smile Dental Clinic Website (عيادة الابتسامة)

<div dir="rtl">

**موقع عيادة الابتسامة:** موقع عربي متجاوب (من اليمين لليسار) لعيادة أسنان، مبني بـ HTML و CSS و JavaScript فقط. يضم صفحة رئيسية، صفحة الخدمات والأسعار، نموذج حجز موعد، صفحة تفاصيل الزيارة مع إمكانية إلغاء الحجز أو حجز موعد جديد بدلاً منه، نموذج تسجيل الحالة الطبية وصفحة تواصل.

</div>

## Overview

A responsive, Arabic (right-to-left) front-end website for a dental clinic in Gaza. It is built with plain HTML, CSS and vanilla JavaScript, with no frameworks and no build step.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero section, most-requested services, clinic stats, patient testimonials, a call to action and working hours |
| Services | `services.html` | Six services with images, short descriptions and prices in shekels (aligners from 1,200; implants priced case by case): cleaning and polishing, cosmetic fillings, root canal treatment, clear aligners, dental implants and professional whitening |
| Book an appointment | `booking.html` | Form for name, service and date; the booking is saved in the browser and the visitor is taken to the visit page |
| Visit details | `visit.html` | Shows the saved booking, with a button to cancel it and a link back to the booking form to replace it with a new one |
| Patient record | `record.html` | Form for name, a description of the symptoms and any chronic conditions |
| Contact | `contact.html` | Form for name, e-mail and message |

## Features

- Full Arabic RTL layout using the Tajawal font from Google Fonts
- Responsive design with breakpoints at 960px, 640px and 480px and a mobile menu toggle
- Appointment saved to and read from `localStorage`, so the visit page shows the booking and can cancel it
- Required-field checks (the browser's built-in validation, plus a script check that rejects input made only of spaces) and toast notifications for success messages
- Shared stylesheet with a color palette in CSS custom properties and reusable card, button and form styles

The forms work in the browser only: there is no back end, so record and contact submissions are not sent anywhere.

## Project structure

```
web_ismail/web_ismail/
├── index.html      # Home page
├── services.html   # Services and prices
├── booking.html    # Appointment booking form
├── visit.html      # Booking details (cancel / book again)
├── record.html     # Patient record form
├── contact.html    # Contact form
├── style.css       # Shared styles
└── script.js       # Menu, toasts, forms and localStorage logic
```

## How to run

No installation is needed:

1. Download or clone this repository.
2. Open `web_ismail/web_ismail/index.html` in any web browser.

You can also serve the folder with a local server such as the VS Code **Live Server** extension.

## Tech stack

HTML5 · CSS3 · JavaScript (vanilla) · localStorage

## Author

**Ismail Salha**, Computer & Intelligent Systems Engineer

[Portfolio](https://ismailsalha.vercel.app) · [GitHub](https://github.com/ismailsalha) · [LinkedIn](https://www.linkedin.com/in/ismail-salha-b571633b6)
