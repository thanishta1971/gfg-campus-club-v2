import '@testing-library/jest-dom';

// jsdom does not implement scrolling.
window.scrollTo = jest.fn();
Element.prototype.scrollTo = jest.fn();

// CRA enables resetMocks, and stored drafts or votes must not leak between tests.
beforeEach(() => localStorage.clear());
