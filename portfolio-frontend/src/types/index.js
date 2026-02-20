// Type definitions (converted from TypeScript interfaces)
// These are now JSDoc comments for documentation purposes

/**
 * @typedef {Object} Project
 * @property {string} [id] - Project ID
 * @property {string} [_id] - MongoDB ID
 * @property {string} title - Project title
 * @property {string} description - Project description
 * @property {string} image - Project image URL
 * @property {string[]} technologies - List of technologies used
 * @property {string} [demoLink] - Demo link
 * @property {string} [githubLink] - GitHub link
 * @property {boolean} featured - Whether project is featured
 * @property {string} date - Project date
 */

/**
 * @typedef {Object} Skill
 * @property {string} id - Skill ID
 * @property {string} name - Skill name
 * @property {string} category - Skill category
 */

/**
 * @typedef {Object} Profile
 * @property {string} [_id] - MongoDB ID
 * @property {string} name - Profile name
 * @property {string} title - Job title
 * @property {string} bio - Biography
 * @property {string} email - Email address
 * @property {string} [phone] - Phone number
 * @property {string} [location] - Location
 * @property {Object} socialLinks - Social media links
 * @property {string} [socialLinks.github] - GitHub URL
 * @property {string} [socialLinks.linkedin] - LinkedIn URL
 * @property {string} [socialLinks.twitter] - Twitter URL
 * @property {string} [socialLinks.website] - Website URL
 * @property {string} [resume] - Resume URL
 */
