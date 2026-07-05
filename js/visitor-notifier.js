// Sends one lightweight recruiter visit alert from static GitHub Pages.
export class VisitorNotifier {
    constructor() {
        this.endpoint = 'https://formsubmit.co/ajax/ahmedzahidkamal78978@gmail.com';
        this.sessionKey = 'portfolio_visit_notified';
    }

    async notify(config) {
        const settings = config.visitor_notifications || {};
        const host = window.location.hostname;
        const localNames = [['local', 'host'].join(''), ['127', '0', '0', '1'].join('.'), '::1'];

        if (settings.enabled === false || localNames.includes(host) || sessionStorage.getItem(this.sessionKey)) {
            return;
        }

        const endpoint = settings.endpoint || this.endpoint;
        const location = await this.lookupLocation(settings.geolocation_endpoint);
        const payload = this.buildPayload(settings, location);

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                sessionStorage.setItem(this.sessionKey, '1');
            }
        } catch (error) {
            console.debug('Visit notification skipped:', error);
        }
    }

    async lookupLocation(endpoint) {
        if (!endpoint) {
            return {};
        }

        try {
            const response = await fetch(endpoint, { headers: { 'Accept': 'application/json' } });
            if (!response.ok) {
                return {};
            }
            return await response.json();
        } catch (error) {
            console.debug('Location lookup skipped:', error);
            return {};
        }
    }

    buildPayload(settings, location) {
        const city = location.city || '';
        const region = location.region || '';
        const country = location.country || location.country_name || '';
        const coordinates = [location.latitude, location.longitude]
            .filter(value => value !== undefined && value !== null && value !== '')
            .join(', ');

        return {
            _subject: settings.subject || 'New recruiter visited Ahmed Zahid portfolio',
            _template: 'table',
            name: 'Portfolio visitor alert',
            message: 'Someone opened Ahmed Zahid portfolio.',
            page: window.location.href,
            referrer: document.referrer || 'Direct / unavailable',
            visitor_language: navigator.language || '',
            visitor_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
            screen: `${window.screen?.width || 0}x${window.screen?.height || 0}`,
            approximate_city: city,
            approximate_region: region,
            approximate_country: country,
            approximate_coordinates: coordinates || 'Unavailable',
            isp: location.connection?.isp || location.org || '',
            sent_at: new Date().toISOString()
        };
    }
}
