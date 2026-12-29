describe('API_BASE', () => {
  const original = process.env.NEXT_PUBLIC_API_BASE;
  afterEach(() => {
    if (original === undefined) delete process.env.NEXT_PUBLIC_API_BASE;
    else process.env.NEXT_PUBLIC_API_BASE = original;
    jest.resetModules();
  });

  const load = () => {
    let value = '';
    jest.isolateModules(() => {
      value = require('@/lib/api').API_BASE;
    });
    return value;
  };

  it('points at the local Django server by default', () => {
    delete process.env.NEXT_PUBLIC_API_BASE;
    expect(load()).toBe('http://localhost:8000');
  });

  it('uses the configured address', () => {
    process.env.NEXT_PUBLIC_API_BASE = 'http://203.0.113.7:8000';
    expect(load()).toBe('http://203.0.113.7:8000');
  });

  it('can be empty so requests go to the address of the page itself', () => {
    process.env.NEXT_PUBLIC_API_BASE = '';
    expect(load()).toBe('');
  });
});
