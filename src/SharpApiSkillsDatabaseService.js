const { SharpApiCoreService } = require('@sharpapi/sharpapi-node-core');

/**
 * Service for accessing Skills Database API using SharpAPI.com
 */
class SharpApiSkillsDatabaseService extends SharpApiCoreService {
  /**
   * Creates a new SharpApiSkillsDatabaseService instance
   * @param {string} apiKey - Your SharpAPI API key
   * @param {string} [apiBaseUrl='https://sharpapi.com/api/v1'] - API base URL
   */
  constructor(apiKey, apiBaseUrl = 'https://sharpapi.com/api/v1') {
    super(apiKey, apiBaseUrl, '@sharpapi/sharpapi-node-skills-database/1.0.1');
  }

  /**
   * Get list of all available skills
   *
   * @returns {Promise<object>} - List of skills
   */
  async getSkillsList() {
    const response = await this.makeRequest('GET', '/utilities/skills_list');
    return response.data;
  }

  /**
   * Get detailed information about a specific skill by UUID
   *
   * @param {string} uuid - The UUID of the skill
   * @returns {Promise<object>} - Skill information
   */
  async getSkillDetails(uuid) {
    const response = await this.makeRequest('GET', `/utilities/skills_details/${uuid}`);
    return response.data;
  }

  /**
   * Get information about a specific skill by ID (alias for getSkillDetails)
   *
   * @param {string} skillId - The ID of the skill
   * @returns {Promise<object>} - Skill information
   */
  async getSkillById(skillId) {
    return this.getSkillDetails(skillId);
  }

  /**
   * Search for skills by name or keyword
   *
   * @param {string} query - The search query
   * @param {object} [options] - Additional options for search
   * @param {number} [options.limit=20] - Maximum number of results to return
   * @param {number} [options.offset=0] - Number of results to skip
   * @param {string} [options.category] - Filter by skill category
   * @param {string} [options.type] - Filter by skill type
   * @returns {Promise<object>} - Search results
   */
  async searchSkills(query, options = {}) {
    const data = { query, ...options };
    const response = await this.makeRequest('GET', '/utility/skills/search', data);
    return response.data;
  }

  /**
   * Get all skill categories
   *
   * @returns {Promise<object>} - List of skill categories
   */
  async getSkillCategories() {
    const response = await this.makeRequest('GET', '/utility/skills/categories');
    return response.data;
  }

  /**
   * Get all skill types
   *
   * @returns {Promise<object>} - List of skill types
   */
  async getSkillTypes() {
    const response = await this.makeRequest('GET', '/utility/skills/types');
    return response.data;
  }

  /**
   * Get related skills for a specific skill
   *
   * @param {string} skillId - The ID of the skill
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=10] - Maximum number of related skills to return
   * @returns {Promise<object>} - Related skills
   */
  async getRelatedSkills(skillId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/skills/${skillId}/related`, data);
    return response.data;
  }

  /**
   * Get skills by category
   *
   * @param {string} categoryId - The ID of the category
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=20] - Maximum number of skills to return
   * @param {number} [options.offset=0] - Number of skills to skip
   * @returns {Promise<object>} - Skills in the category
   */
  async getSkillsByCategory(categoryId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/skills/category/${categoryId}`, data);
    return response.data;
  }

  /**
   * Get skills by type
   *
   * @param {string} typeId - The ID of the type
   * @param {object} [options] - Additional options
   * @param {number} [options.limit=20] - Maximum number of skills to return
   * @param {number} [options.offset=0] - Number of skills to skip
   * @returns {Promise<object>} - Skills of the type
   */
  async getSkillsByType(typeId, options = {}) {
    const data = { ...options };
    const response = await this.makeRequest('GET', `/utility/skills/type/${typeId}`, data);
    return response.data;
  }

  /**
   * Validate if a skill exists in the database
   *
   * @param {string} skillName - The name of the skill to validate
   * @returns {Promise<object>} - Validation result
   */
  async validateSkill(skillName) {
    const data = { skill: skillName };
    const response = await this.makeRequest('POST', '/utility/skills/validate', data);
    return response.data;
  }
}

module.exports = { SharpApiSkillsDatabaseService };