const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');
const { name, version } = require('../package.json');

/**
 * Service for accessing Skills Database API using SharpAPI.com
 *
 * Provides access to a comprehensive database of professional skills with detailed information.
 * All endpoints are synchronous and return immediate responses.
 */
class SharpApiSkillsDatabaseService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiSkillsDatabaseService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, `${name}/${version}`);
  }

  /**
   * Get list of all available skills (synchronous endpoint)
   *
   * Retrieves a paginated list of skills with optional filtering.
   *
   * @param {object} [options={}] - Query options
   * @param {number} [options.page=1] - Page number for pagination
   * @param {number} [options.per_page=10] - Items per page (default 10, min 0, max 100)
   * @param {boolean} [options.include_related] - Include related skills with their weights
   * @param {string} [options.name] - Filter by skill name
   * @returns {Promise<object>} - Paginated list of skills with data, links, and meta
   *
   * @example
   * const skills = await service.getSkillsList({ page: 2, per_page: 50, name: 'JavaScript' });
   * console.log('Total skills:', skills.meta.total);
   * console.log('Current page:', skills.meta.current_page);
   * skills.data.forEach(skill => console.log(skill.name));
   */
  async getSkillsList(options = {}) {
    const response = await this.makeRequest('GET', '/utilities/skills_list', options);
    return response;
  }

  /**
   * Get detailed information about a specific skill by UUID (synchronous endpoint)
   *
   * @param {string} uuid - The UUID of the skill
   * @returns {Promise<object>} - Detailed skill information including name, description, related skills, etc.
   *
   * @example
   * const skill = await service.getSkillDetails('1ef266de-5a6c-67d6-86a1-06bb2780ed98');
   * console.log('Skill:', skill.name);
   * console.log('Description:', skill.description);
   */
  async getSkillDetails(uuid) {
    const response = await this.makeRequest('GET', `/utilities/skills_details/${uuid}`);
    return response;
  }
}

module.exports = { SharpApiSkillsDatabaseService };