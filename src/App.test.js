import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

const renderAt = (path) => {
  window.history.pushState({}, '', path);
  return render(<App />);
};

test.each([
  ['/', /build\. ship\./i],
  ['/about', 'We Build Builders'],
  ['/events', 'All Events'],
  ['/leaderboard', /top coders/i],
  ['/resources', /learning hub/i],
  ['/team', 'Meet the Crew'],
  ['/ai-tutor', /dsa doubt solver/i],
  ['/contact', "Let's Talk Code"],
])('%s shows its page heading', (path, heading) => {
  renderAt(path);
  expect(screen.getByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
});

test('a Register button on the home page opens the events page', () => {
  renderAt('/');
  fireEvent.click(screen.getAllByRole('button', { name: /register/i })[0]);
  expect(screen.getByRole('heading', { level: 1, name: 'All Events' })).toBeInTheDocument();
});

test('events can be filtered by type', () => {
  renderAt('/events');
  fireEvent.click(screen.getByRole('button', { name: /^workshop/i }));
  expect(screen.getByText('Web Dev Bootcamp')).toBeInTheDocument();
  expect(screen.queryByText('Winter Hackathon 2025')).not.toBeInTheDocument();
});

test('the leaderboard can be sorted by contests', () => {
  renderAt('/leaderboard');
  fireEvent.click(screen.getByRole('button', { name: 'Contests' }));
  const counts = screen.getAllByRole('row').slice(1)
    .map((row) => Number(within(row).getAllByRole('cell')[5].textContent));
  expect(counts).toEqual([...counts].sort((a, b) => b - a));
});

test('a blog vote can be undone and is saved in the browser', () => {
  renderAt('/');
  const upvote = screen.getAllByTitle('Upvote')[0];
  const savedVotes = () => JSON.parse(localStorage.getItem('gfg_blog_votes'))[0].up;

  fireEvent.click(upvote);
  expect(upvote).toHaveTextContent('1');
  expect(savedVotes()).toBe(1);

  fireEvent.click(upvote);
  expect(upvote).toHaveTextContent('0');
  expect(savedVotes()).toBe(0);
});

test('the contact form shows an error for each missing field', () => {
  renderAt('/contact');
  fireEvent.click(screen.getByRole('button', { name: /send message/i }));
  expect(screen.getByText('Name is required')).toBeInTheDocument();
  expect(screen.getByText('Valid email required')).toBeInTheDocument();
  expect(screen.getByText('Message is required')).toBeInTheDocument();
});

test('a contact draft is saved, restored and cleared', () => {
  jest.useFakeTimers();
  const nameField = () => screen.getByPlaceholderText('Arjun Sharma');

  const firstVisit = renderAt('/contact');
  fireEvent.change(nameField(), { target: { name: 'name', value: 'Demo' } });
  act(() => jest.advanceTimersByTime(600));
  firstVisit.unmount();

  renderAt('/contact');
  expect(nameField()).toHaveValue('Demo');
  expect(screen.getByText(/draft restored/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Clear Draft' }));
  act(() => jest.advanceTimersByTime(3000));
  expect(nameField()).toHaveValue('');
  expect(localStorage.getItem('gfg_contact_form')).toBeNull();
  jest.useRealTimers();
});
