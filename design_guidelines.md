# Design Guidelines: Sales Kanban CRM System

## Design Approach

**Reference-Based Approach** drawing from modern CRM and project management leaders:
- **Primary inspiration**: Linear (clean, minimal, fast-feeling interfaces)
- **Secondary references**: Pipedrive (CRM-specific patterns), Trello (classic Kanban interactions), Notion (data-rich cards)
- **Key principle**: Professional efficiency with visual clarity - every pixel serves the user's workflow

## Typography System

**Font Stack**: 
- Primary: "Inter" from Google Fonts (400, 500, 600 weights)
- Fallback: -apple-system, sans-serif

**Hierarchy**:
- Board title/header: text-xl, font-semibold (20px)
- Column headers: text-sm, font-semibold, uppercase, tracking-wide (14px)
- Card titles/lead names: text-base, font-medium (16px)
- Card metadata (email, phone, value): text-sm, font-normal (14px)
- Buttons/CTAs: text-sm, font-medium (14px)
- Stats/counters: text-xs, font-medium (12px)

## Layout System

**Spacing Scale**: Use Tailwind units of **2, 3, 4, 6, 8** for consistent rhythm
- Column gaps: gap-4 (16px between columns)
- Card spacing: space-y-3 (12px between cards in column)
- Internal card padding: p-4 (16px)
- Section padding: p-6 for headers, p-8 for main container
- Compact elements: p-2, gap-2 for tight groupings

**Container Structure**:
- Full viewport height application: h-screen with overflow handling
- Horizontal scroll for columns: flex with overflow-x-auto
- Fixed header height: h-16 for top navigation/controls
- Columns: min-w-80 (320px minimum width), max-w-sm (384px max)

## Component Library

### A. Board Layout
**Header Bar** (fixed top):
- Board title on left
- "Add New Lead" button (primary action, right-aligned)
- Optional filters/search (center or right)
- Height: h-16, shadow-sm for subtle elevation

**Column Container**:
- Horizontal scrolling flex container
- Each column has equal min-width, natural height
- Smooth scroll behavior
- Padding: px-6 pb-6

### B. Column Design
**Column Structure**:
- Header section with title + lead count + total value
- Scrollable card area (overflow-y-auto)
- Subtle border or shadow to define boundaries
- Background treatment to distinguish from board

**Column Header**:
- Title (uppercase, medium weight)
- Badge with count (rounded-full, text-xs)
- Total value display (if applicable) - format as currency
- Spacing: pb-3 mb-3 with border-b

### C. Lead Cards
**Card Anatomy** (from top to bottom):
1. **Primary info row**: Lead name (bold) + drag handle icon (subtle, right-aligned)
2. **Contact row**: Phone icon + number, Email icon + address (truncated if long)
3. **Metadata row**: Deal value (prominent) + contact date (subtle)
4. **Action row**: Edit icon, Delete icon (small, subtle, right-aligned)

**Card Styling**:
- Rounded corners: rounded-lg
- Padding: p-4
- Shadow on hover: hover:shadow-md transition
- Cursor: cursor-move for drag affordance
- Border: border with subtle contrast

**Card States**:
- Default: Neutral background, subtle border
- Hover: Slightly elevated (shadow-md)
- Dragging: Increased opacity/shadow, rotate-1 for dynamic feel
- Drop target: Dashed border or highlight on column

### D. Buttons & Actions

**Primary Button** (Add New Lead):
- Solid background, medium weight text
- Padding: px-4 py-2
- Rounded: rounded-md
- Icon + text combination

**Icon Buttons** (Edit, Delete on cards):
- Size: w-8 h-8
- Rounded: rounded
- Transparent by default, subtle hover state
- Icons from Heroicons (outline style)

### E. Modal/Form (Add/Edit Lead)
**Structure**:
- Centered overlay with backdrop blur
- Max width: max-w-md
- Rounded: rounded-xl
- Shadow: shadow-2xl
- Padding: p-6

**Form Fields**:
- Label above input: text-sm, font-medium, mb-2
- Input height: h-10
- Rounded inputs: rounded-md
- Full width: w-full
- Spacing between fields: space-y-4

**Form Layout**:
1. Modal title (text-lg, font-semibold)
2. Input: Nome (Full name)
3. Input: Telefone (Phone - with Brazilian format hint)
4. Input: Email
5. Input: Valor do Negócio (Deal value - currency input)
6. Date picker: Data de Contato (Contact date)
7. Action buttons: Cancel (secondary) + Save (primary)

### F. Data Visualization
**Column Statistics**:
- Lead count badge: Compact circular badge with count
- Total value: Formatted as R$ currency below column title
- Use icons from Heroicons for visual anchors (users-outline, currency-dollar)

## Animations & Interactions

**Keep Minimal**:
- Card drag: Subtle lift (translateY(-2px)) + shadow increase
- Button hover: Gentle scale or brightness shift
- Modal enter/exit: Fade + scale animation (duration-200)
- Column scroll: Smooth native scrolling
- **No** unnecessary loading spinners or skeleton screens for basic interactions

## Responsive Behavior

**Desktop-First** (primary target):
- Horizontal layout with scrollable columns
- All 7 columns visible with scroll
- Full CRUD functionality

**Tablet** (md: breakpoint):
- Maintain horizontal scroll
- Slightly narrower columns (min-w-72)

**Mobile** (base):
- Stack columns vertically OR
- Horizontal scroll with one column at a time visible
- Simplified card view (show only essential info)

## Visual Hierarchy Principles

1. **Information Density**: Cards are information-rich but organized - use clear visual groupings
2. **Scanability**: Icons precede text for quick scanning (phone icon + number, email icon + address)
3. **Action Clarity**: Primary actions prominent, secondary actions subtle but accessible
4. **Status Communication**: Column position indicates lead stage - reinforce with subtle visual cues if needed
5. **Progressive Disclosure**: Show core info on cards, reveal details in modal/expanded view

## Accessibility

- Keyboard navigation for drag-and-drop (space to grab, arrows to move)
- Clear focus states on all interactive elements (ring-2 ring-offset-2)
- ARIA labels for icon-only buttons
- Sufficient contrast ratios (WCAG AA minimum)
- Form labels properly associated with inputs

## Icons

**Use Heroicons via CDN** (outline style for consistency):
- phone-outline (contact info)
- envelope-outline (email)
- currency-dollar-outline (deal value)
- calendar-outline (dates)
- pencil-outline (edit action)
- trash-outline (delete action)
- plus-outline (add lead button)
- arrows-up-down (drag handle)

## Images

**No large images required** for this application. This is a data-focused tool where clarity and efficiency take precedence over visual imagery.