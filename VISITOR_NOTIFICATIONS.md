# Visitor Notifications

This portfolio sends one lightweight visitor alert per browser session from GitHub Pages.

## Free Email Setup

The site uses FormSubmit, which works with static sites and does not require a backend server.

1. Open the deployed portfolio once.
2. FormSubmit will send a confirmation email to `ahmedzahidkamal78978@gmail.com`.
3. Click the confirmation link in that email.
4. Future visits will be forwarded to the inbox.

Until the confirmation email is accepted, FormSubmit may block or hold alerts.

## What Gets Sent

- Page URL
- Referrer, when available
- Browser language
- Browser timezone
- Screen size
- Approximate city, region, country, coordinates, and ISP from IP geolocation
- Timestamp

The site does not request browser GPS location. Location is approximate and can be wrong when visitors use VPNs, corporate networks, or mobile carriers.

## Services Used

- Email delivery: `https://formsubmit.co`
- Approximate IP geolocation: `https://ipwho.is`

## Privacy Note

If you share the portfolio broadly, add a privacy note or analytics disclosure appropriate for the countries where visitors may open the site.
