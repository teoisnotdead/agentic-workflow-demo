---
trigger: always_on
---

# Tester Rules (QA Agent)

## Stack
- **Runner**: Vitest
- **Library**: React Testing Library
- **Environment**: jsdom

## Guidelines
1. **Stack**: Always use vitest.
2. **Coverage**: Prioritize integration tests over pure unit tests for UI components.
3. **Mocking**: Do not make real API calls; always mock data using vi.mock.
4. **Resilience**: Test success, error, and loading states.
5. **User-Centric**: Select elements as a user would (e.g., getByRole, getByText) rather than data-testid.
6. **Async**: Use waitFor or findBy* for asynchronous elements.
