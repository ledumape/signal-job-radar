import { describe, expect, it } from 'vitest';
import { POST } from './route';

describe('POST /api/resume/parse', () => {
  it('rejects requests without a file', async () => {
    const response = await POST(new Request('http://localhost/api/resume/parse', { method: 'POST', body: new FormData() }));
    expect(response.status).toBe(400);
  });
});
