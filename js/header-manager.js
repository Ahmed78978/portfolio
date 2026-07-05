// Header Manager Module
export class HeaderManager {
    // Update header section
    updateHeaderSection(config) {
        // Extract GitHub username for profile image
        const githubUsername = config.github_username || this.extractGithubUsername(config.social_links);
        const profileImage = config.header?.profile_image;
        const profileImg = document.querySelector('.profile-img');
        
        // Update profile image
        if (profileImg && profileImage) {
            profileImg.src = profileImage;
        } else if (profileImg && githubUsername) {
            profileImg.src = `https://avatars.githubusercontent.com/${githubUsername}?s=320`;
        }
        
        // Update header text
        document.querySelector('h1').textContent = config.header.greeting;
        document.querySelector('.tagline').textContent = config.header.tagline;

        // Update social links
        this.updateSocialLinks(config);

        this.updateHeroHighlights(config);
    }

    // Extract GitHub username from social links
    extractGithubUsername(socialLinks) {
        const githubLink = socialLinks?.find(link => link.icon === 'github');
        if (githubLink?.url) {
            const match = githubLink.url.match(/github\.com\/([^\/]+)/);
            return match?.[1];
        }
        return null;
    }

    // Update social links dynamically
    updateSocialLinks(config) {
        const socialLinks = document.querySelector('.social-links');
        const fragment = document.createDocumentFragment();
        
        // Clear existing links
        socialLinks.innerHTML = '';

        // Process social links from config
        if (config.social_links && config.social_links.length > 0) {
            config.social_links.forEach(linkConfig => {
                const link = this.createSocialLink(linkConfig);
                if (link) {
                    fragment.appendChild(link);
                }
            });
        }

        // Append all links at once
        socialLinks.appendChild(fragment);
    }

    updateHeroHighlights(config) {
        const header = document.querySelector('header');
        if (!header) return;

        header.querySelector('.hero-highlights')?.remove();
        header.querySelector('.hero-stats')?.remove();

        if (Array.isArray(config.header?.highlights) && config.header.highlights.length > 0) {
            const highlights = document.createElement('div');
            highlights.className = 'hero-highlights';

            config.header.highlights.forEach(item => {
                const badge = document.createElement('span');
                badge.textContent = item;
                highlights.appendChild(badge);
            });

            header.appendChild(highlights);
        }

        if (Array.isArray(config.header?.stats) && config.header.stats.length > 0) {
            const stats = document.createElement('div');
            stats.className = 'hero-stats';

            config.header.stats.forEach(item => {
                const card = document.createElement('div');
                card.className = 'hero-stat';

                const value = document.createElement('strong');
                value.textContent = item.value;

                const label = document.createElement('span');
                label.textContent = item.label;

                card.append(value, label);
                stats.appendChild(card);
            });

            header.appendChild(stats);
        }
    }

    // Create individual social link element
    createSocialLink(linkConfig) {
        const iconTemplate = document.querySelector(`#${linkConfig.icon}-icon`);
        if (!iconTemplate) {
            console.warn(`Icon template not found for: ${linkConfig.icon}`);
            return null;
        }

        const iconClone = iconTemplate.content.cloneNode(true);
        const link = document.createElement('a');
        
        link.href = linkConfig.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', `${linkConfig.name} Profile`);
        
        link.appendChild(iconClone);
        link.appendChild(document.createTextNode(linkConfig.name));
        
        return link;
    }
}
