![SharpAPI GitHub cover](https://sharpapi.com/sharpapi-github-php-bg.jpg "SharpAPI Node.js Client")

# Skills Database API for Node.js

## 🎯 Access comprehensive skills database — powered by SharpAPI.

[![npm version](https://img.shields.io/npm/v/@sharpapi/sharpapi-node-skills-database.svg)](https://www.npmjs.com/package/@sharpapi/sharpapi-node-skills-database)
[![License](https://img.shields.io/npm/l/@sharpapi/sharpapi-node-skills-database.svg)](LICENSE.md)

**SharpAPI Skills Database** provides access to a comprehensive database of professional skills with detailed information. Perfect for HR tech, recruitment platforms, and career development applications.

Learn more about the [Skills Database API](https://sharpapi.com/en/catalog/utility/skills-database-api) on SharpAPI.com.

---

## 📋 Table of Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Usage](#usage)
4. [API Documentation](#api-documentation)
5. [Examples](#examples)
6. [Use Cases](#use-cases)
7. [API Endpoint](#api-endpoint)
8. [Error Handling](#error-handling)
9. [Related Packages](#related-packages)
10. [License](#license)

---

## Requirements

- Node.js >= 16.x
- npm or yarn

---

## Installation

### Step 1. Install the package via npm:

```bash
npm install @sharpapi/sharpapi-node-skills-database
```

### Step 2. Get your API key

Visit [SharpAPI.com](https://sharpapi.com/) to get your API key.

---

## Usage

```javascript
const { SharpApiSkillsDatabaseService } = require('@sharpapi/sharpapi-node-skills-database');

const apiKey = process.env.SHARP_API_KEY; // Store your API key in environment variables
const service = new SharpApiSkillsDatabaseService(apiKey);

async function listSkills() {
  try {
    // Synchronous: no job, no polling
    const response = await service.getSkillsList({ name: 'JavaScript', per_page: 20 });
    console.log('Total:', response.data.meta.total);
    response.data.data.forEach((skill) => console.log(skill.id, skill.name));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

listSkills();
```

---

## API Documentation

### Methods

This utility provides synchronous data access. Refer to the [Postman Documentation](https://documenter.getpostman.com/view/31106842/2s9Ye8faUp) for query parameters and response format.

- `getSkillsList(options)`: paginated list. Options: `page`, `per_page` (default 15, max 100), `name` (partial match), `include_related` (adds `related_skills` with `weight`).
- `getSkillDetails(uuid)`: one skill with its `related_skills`.

### Response Format

Returns JSON data immediately (synchronous operation). Each method returns the axios response; the body is in `response.data`. Skills have `id`, `name`, `slug`; the list adds `links` and `meta`, the details wrap the skill in `data`.

---

## Examples

### Basic Example

```javascript
const { SharpApiSkillsDatabaseService } = require('@sharpapi/sharpapi-node-skills-database');

const service = new SharpApiSkillsDatabaseService(process.env.SHARP_API_KEY);

async function main() {
  const skill = (await service.getSkillDetails('1ef266de-5a6c-67d6-86a1-06bb2780ed98')).data.data;
  console.log(skill.name);
  skill.related_skills.forEach((related) => console.log(related.name, related.weight));
}

main().catch(console.error);
```

For more examples, visit the [Product Page](https://sharpapi.com/en/catalog/utility/skills-database-api).

---

## Use Cases

- **Skills Assessment**: Enable standardized skills testing and evaluation
- **Resume Building**: Help candidates select relevant skills
- **Job Matching**: Match candidate skills to job requirements
- **Training Programs**: Identify skill gaps and training needs
- **Talent Development**: Track employee skill progression
- **Recruitment Filters**: Enable precise skills-based candidate filtering

---

## API Endpoint

**GET** `/utilities/skills_list`, **GET** `/utilities/skills_details/{uuid}`

For detailed API specifications, refer to:
- [Postman Documentation](https://documenter.getpostman.com/view/31106842/2s9Ye8faUp)
- [Product Page](https://sharpapi.com/en/catalog/utility/skills-database-api)

---

## Error Handling

API errors throw `SharpApiError` (from `@sharpapi/sharpapi-node-core`) with `statusCode` and `message`; a 402 (quota too low) also has `estimatedWords` and `remainingWords`. Results are in `response.data`.

---

## Related Packages

- [@sharpapi/sharpapi-node-related-skills](https://www.npmjs.com/package/@sharpapi/sharpapi-node-related-skills)
- [@sharpapi/sharpapi-node-job-positions-database](https://www.npmjs.com/package/@sharpapi/sharpapi-node-job-positions-database)
- [@sharpapi/sharpapi-node-parse-resume](https://www.npmjs.com/package/@sharpapi/sharpapi-node-parse-resume)

Related APIs on SharpAPI.com:

- [Related Skills Generator API](https://sharpapi.com/en/catalog/ai/hr-tech/related-skills-generator)
- [Job Positions API](https://sharpapi.com/en/catalog/utility/job-positions-api)
- [Resume/CV Parsing API](https://sharpapi.com/en/catalog/ai/hr-tech/resume-cv-parsing)

---

## License

This project is licensed under the MIT License. See the [LICENSE.md](LICENSE.md) file for details.

---

## Support

- **Documentation**: [SharpAPI.com Documentation](https://sharpapi.com/documentation)
- **Issues**: [GitHub Issues](https://github.com/sharpapi/sharpapi-node-skills-database/issues)
- **Email**: contact@sharpapi.com

---

**Powered by [SharpAPI](https://sharpapi.com/) - AI-Powered API Workflow Automation**
