# Split Dinner MVP - Feature Vision Document

## High-Level Vision
Create a simple, offline desktop application that allows groups of people to fairly split restaurant bills by dynamically assigning receipt items to individuals, handling shared items, and calculating each person's portion including tip, tax, and discounts.

## Core Objectives
- [x] Allow dynamic addition and removal of people from the bill split
- [x] Enable assignment of receipt items to one or more people (shared items)
- [x] Calculate varied tip, tax, and discount percentages applied to the whole bill
- [x] Display individual subtotals for each person showing their fair share
- [x] Work completely offline as a native desktop application
- [x] Use vanilla HTML, CSS, and JavaScript for simplicity

## UI/UX Principles & Technical/Domain Constraints

### UI/UX Principles
- Keep the interface simple and intuitive for use during/after dining
- Minimize clicks needed to assign items to people
- Clear visual distinction between shared and individual items
- Real-time calculation updates as items are assigned
- Responsive design that works on various screen sizes

### Technical Constraints
- Vanilla HTML/CSS/JavaScript only (no frameworks)
- Native desktop application (likely using Electron for cross-platform support)
- Must work completely offline
- No external dependencies or APIs for MVP

### Domain Constraints
- Tip calculation applies to the total bill before splitting
- Tax and discount apply to the whole bill
- Items can be shared among multiple people with equal splitting
- All monetary calculations must be precise (avoid floating point issues)

## Explicitly Out-of-Scope Items
*Clear boundaries for MVP - these are future enhancements*
- Receipt OCR/photo scanning
- Data persistence between sessions
- Export functionality (PDF, text)
- Preset tip percentage buttons
- Multiple receipt management
- Online synchronization
- Advanced sharing ratios (e.g., one person pays 70% of shared appetizer)

## Open Questions
- [ ] Should shared items show individual cost per person in the UI?
- [ ] How should we handle rounding when splitting shared items?
- [ ] What's the preferred method for input validation (real-time vs on-submit)?

## Resolved Questions
- ✅ **Q:** What technology stack should we use?
  **A:** Vanilla HTML/CSS/JavaScript with Electron for desktop packaging
- ✅ **Q:** Should people be able to share items?
  **A:** Yes, multiple people should be able to share items with equal splitting
- ✅ **Q:** How should tip calculation work?
  **A:** Apply tip to the total bill, then split proportionally
- ✅ **Q:** Should tax and discount be per-item or whole bill?
  **A:** Apply to the whole bill
- ✅ **Q:** Should this work offline?
  **A:** Yes, completely offline for MVP
- ✅ **Q:** Complexity level for first version?
  **A:** Simple MVP, add features iteratively

## Relevant Files
*Will be populated as we create the application structure*

### Directly Involved Files
- `index.html` - Main application interface
- `styles.css` - Application styling
- `script.js` - Core application logic and calculations
- `package.json` - Electron configuration and dependencies
- `main.js` - Electron main process file

### Adjacent Files (Context)
- `README.md` - Project documentation and setup instructions

## Implementation Notes

### Task Breakdown

#### Task 1: Project Setup & Structure
- [x] 1.1: Initialize npm project and install Electron
- [x] 1.2: Create basic Electron main process (main.js)
- [x] 1.3: Create basic HTML structure (index.html)
- [x] 1.4: Set up basic CSS file (styles.css)
- [x] 1.5: Create basic JavaScript file (script.js)
- [x] 1.6: Configure Electron to load the app

#### Task 2: People Management System
- [ ] 2.1: Create UI for adding people (input field + button)
- [ ] 2.2: Create UI for displaying people list
- [ ] 2.3: Implement add person functionality
- [ ] 2.4: Implement remove person functionality (with confirmation)
- [ ] 2.5: Add input validation for person names

#### Task 3: Receipt Items Management
- [ ] 3.1: Create UI for adding receipt items (name + price inputs)
- [ ] 3.2: Create UI for displaying receipt items list
- [ ] 3.3: Implement add item functionality with price validation
- [ ] 3.4: Implement remove item functionality
- [ ] 3.5: Add input validation for item names and prices

#### Task 4: Item Assignment System
- [ ] 4.1: Add checkboxes/selection UI next to each item for each person
- [ ] 4.2: Implement assignment logic (multiple people per item)
- [ ] 4.3: Visual indicators for assigned vs unassigned items
- [ ] 4.4: Handle shared item cost calculation (divide equally)

#### Task 5: Bill Calculation Engine
- [ ] 5.1: Create UI inputs for tip, tax, and discount percentages
- [ ] 5.2: Implement total bill calculation (items + tax - discount)
- [ ] 5.3: Implement tip calculation on final total
- [ ] 5.4: Calculate individual subtotals based on assignments
- [ ] 5.5: Handle precise monetary calculations (avoid floating point errors)

#### Task 6: Results Display & UI Polish
- [ ] 6.1: Create individual subtotal display section
- [ ] 6.2: Show breakdown per person (items + share of tip/tax/discount)
- [ ] 6.3: Add real-time updates when assignments change
- [ ] 6.4: Style the application for better UX
- [ ] 6.5: Add responsive design considerations

#### Task 7: Testing & Validation
- [ ] 7.1: Test with various scenarios (shared items, different tip percentages)
- [ ] 7.2: Validate calculation accuracy
- [ ] 7.3: Test edge cases (no people, no items, etc.)
- [ ] 7.4: Cross-platform testing (Windows/Mac/Linux)

### Progress Updates

**Phase 1 Foundation - COMPLETED ✅**
- ✅ **Task 1 Complete:** Full Electron app structure created and running
- ✅ **Checkpoint Achieved:** Electron app launches and displays a fully functional UI
- ✅ **Test Passed:** Running `npm start` opens desktop window with Split Dinner interface
- ✅ **Bonus:** Already implemented comprehensive UI structure for all planned features
- ✅ **Bonus:** Core JavaScript foundation includes people/items management and calculations

**Current Status:** 
- Desktop app is running and functional
- All basic UI components are in place and styled
- Ready to enhance with full people management functionality (Task 2)

*Next: Proceed to Task 2 - People Management System*

### Bugs & Fixes
*Record issues encountered and solutions*

### Refactoring Opportunities
*Note potential improvements for future consideration*

### Todos & Insights
*Small tasks and lessons learned*

## Handoff Notes

### What We've Accomplished
- Created project structure and vision document
- Established technology stack (Vanilla JS + Electron)
- Defined core MVP scope and constraints

### What's Next
- Define execution order with testable checkpoints ✅
- Begin implementation phase

### Execution Order & Checkpoints

#### Phase 1: Foundation (Tasks 1-2)
**Order:** Task 1 → Task 2
**Rationale:** Need working Electron app before building features

**Task 1: Project Setup & Structure**
- *Checkpoint:* Electron app launches and displays "Hello World" window
- *Test:* Run `npm start` and see desktop window open

**Task 2: People Management System** 
- *Checkpoint:* Can add/remove people with names displayed in a list
- *Test:* Add "Alice", "Bob", remove "Alice", verify "Bob" remains

#### Phase 2: Core Data Management (Task 3)
**Order:** Task 3 after Task 2
**Rationale:** Need people list established before item assignment

**Task 3: Receipt Items Management**
- *Checkpoint:* Can add/remove receipt items with names and prices
- *Test:* Add "Burger $12.50", "Fries $4.25", remove "Burger", verify "Fries" remains with correct price

#### Phase 3: Assignment Logic (Task 4)
**Order:** Task 4 after Tasks 2+3
**Rationale:** Requires both people and items to exist

**Task 4: Item Assignment System**
- *Checkpoint:* Can assign items to people, see visual feedback for assignments
- *Test:* Assign "Fries" to "Bob", "Pizza" to both "Alice" and "Bob", verify checkboxes reflect assignments

#### Phase 4: Calculation Engine (Task 5)
**Order:** Task 5 after Task 4
**Rationale:** Assignment logic must work before calculating splits

**Task 5: Bill Calculation Engine**
- *Checkpoint:* Entering tip/tax/discount percentages updates calculations correctly
- *Test:* $20 item assigned to 2 people, 20% tip, 8% tax = $10.80 each person

#### Phase 5: Display & Polish (Tasks 6-7)
**Order:** Task 6 → Task 7
**Rationale:** Polish the working features, then validate everything

**Task 6: Results Display & UI Polish**
- *Checkpoint:* Individual subtotals update in real-time, clean professional appearance
- *Test:* Change assignments and see immediate updates in person totals

**Task 7: Testing & Validation**
- *Checkpoint:* All edge cases handled gracefully, calculations verified accurate
- *Test:* Complex scenario: 3 people, 5 items (some shared), tip/tax/discount all applied

### Critical Context for Resumption
- This is an MVP focused on core splitting functionality
- All advanced features (persistence, OCR, exports) are explicitly out of scope
- Must work completely offline
- Equal sharing only for shared items (no custom ratios)
