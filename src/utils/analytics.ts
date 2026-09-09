import ReactGA from 'react-ga4';

// Initialize Google Analytics with a placeholder ID.
// The user MUST replace this with their actual Measurement ID.
export const initAnalytics = () => {
  const TRACKING_ID = 'G-MNL0KMXHN5'; // Replace with your Google Analytics 4 Measurement ID
  
  try {
    ReactGA.initialize(TRACKING_ID);
    console.log('Analytics initialized');
  } catch (error) {
    console.error('Failed to initialize Analytics', error);
  }
};

/**
 * Tracks when a user views a specific section of the page.
 * @param sectionName The name of the section (e.g., 'Hero', 'Projects', 'About')
 */
export const trackSectionView = (sectionName: string) => {
  ReactGA.send({
    hitType: 'pageview',
    page: `/${sectionName.toLowerCase()}`,
    title: `${sectionName} Section`
  });
};

/**
 * Tracks when a user clicks a button.
 * @param buttonName The name of the button (e.g., 'Download Resume', 'Hire Me')
 * @param section The section where the button is located (e.g., 'Navigation', 'Hero')
 */
export const trackButtonClick = (buttonName: string, section: string) => {
  ReactGA.event({
    category: 'Button Click',
    action: `Clicked ${buttonName}`,
    label: section,
  });
};

/**
 * Tracks interactions with project links.
 * @param projectName The name of the project.
 * @param action The type of link clicked (e.g., 'Live Demo', 'Playstore', 'Github')
 */
export const trackProjectInteraction = (projectName: string, action: string) => {
  ReactGA.event({
    category: 'Project Interaction',
    action: `Viewed ${action} for ${projectName}`,
    label: projectName,
  });
};
