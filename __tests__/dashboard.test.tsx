
import { expect, test, describe } from 'vitest'
import { render, screen } from '@testing-library/react'
import Page from '../app/page'

describe('Dashboard Smoke Test', () => {
    test('renders dashboard correctly', () => {
        // Render the page
        const { container } = render(<Page />)

        // 1. Verify "Staffing Dashboard" title is visible
        expect(screen.getByRole('heading', { level: 1, name: /Staffing Dashboard/i })).toBeDefined()

        // 2. Verify exactly 6 consultant cards are rendered
        // We look for the "Allocation" text which appears in the footer of every card
        const allocationElements = screen.getAllByText(/Allocation/i)
        expect(allocationElements).toHaveLength(6)

        // Alternatively, checking via data-slot attribute if we want to be more specific to structure
        // const cards = container.querySelectorAll('[data-slot="card"]')
        // expect(cards.length).toBe(6)

        // 3. Verify "Alice Johnson" appears on screen
        expect(screen.getByText('Alice Johnson')).toBeDefined()
    })
})
