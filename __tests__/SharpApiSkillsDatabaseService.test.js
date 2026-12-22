const { SharpApiSkillsDatabaseService } = require('../src');
const { version } = require('../package.json');

describe('SharpApiSkillsDatabaseService', () => {
  let service;

  beforeEach(() => {
    service = new SharpApiSkillsDatabaseService('test-api-key');
  });

  test('gets /utilities/skills_list without filters', async () => {
    const response = { data: { data: [{ id: 'abc', name: 'Laravel', slug: 'laravel' }], links: {}, meta: { total: 1 } } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const result = await service.getSkillsList();

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/skills_list', {});
    expect(result).toBe(response);
  });

  test('passes the list options as query parameters', async () => {
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { data: [] } });
    const options = { page: 2, per_page: 50, name: 'Laravel', include_related: true };

    await service.getSkillsList(options);

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/skills_list', options);
  });

  test('gets one skill from /utilities/skills_details/{uuid}', async () => {
    const response = { data: { data: { id: '5de4887a-0dfd-49b6-8edb-9280e468c210', name: 'Laravel' } } };
    const makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue(response);

    const result = await service.getSkillDetails('5de4887a-0dfd-49b6-8edb-9280e468c210');

    expect(makeRequest).toHaveBeenCalledWith('GET', '/utilities/skills_details/5de4887a-0dfd-49b6-8edb-9280e468c210');
    expect(result).toBe(response);
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-skills-database/${version}`);
  });
});
