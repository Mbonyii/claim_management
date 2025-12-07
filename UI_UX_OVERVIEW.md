# Claim Management System - UI/UX Design Overview

## Table of Contents
1. [Application Overview](#application-overview)
2. [User Roles & Access](#user-roles--access)
3. [Screen Inventory](#screen-inventory)
4. [Navigation Structure](#navigation-structure)
5. [Detailed Screen Specifications](#detailed-screen-specifications)
6. [Interactive Elements & Actions](#interactive-elements--actions)
7. [Forms & Input Fields](#forms--input-fields)
8. [Modals, Popups & Dialogs](#modals-popups--dialogs)
9. [UI States](#ui-states)
10. [Screen Flow Diagrams](#screen-flow-diagrams)

---

## Application Overview

**Application Name:** Claim Management System / Claim Insta  
**Primary Purpose:** Insurance claim management with quotation processing, loss accessor workflows, and salvage item bidding system.

**Key Features:**
- Multi-role authentication (Admin, Insurance Company, Loss Accessor, Employee, Buyer)
- Quotation/Claim management workflow
- Salvage item bidding marketplace
- User and company management
- Report generation and viewing

---

## User Roles & Access

### 1. **Admin**
- Full system access
- Manages all companies, users, and salvages
- Reviews and approves registrations
- Views all bids and transactions

### 2. **Insurance Company**
- Manages claims/quotations
- Assigns loss accessors
- Reviews submitted quotations
- Manages employees
- Views salvage items and bids

### 3. **Loss Accessor**
- Views assigned quotations
- Submits quotation reports
- Updates quotation status

### 4. **Employee**
- Manages salvage items
- Reviews and manages bids on salvage items
- Accepts/rejects buyer bids

### 5. **Buyer**
- Browses open salvage items
- Places bids on items
- Manages own bids
- Views purchase history

### 6. **Public/Unauthenticated**
- Views landing page
- Browses open-to-bid items (limited)
- Accesses login/register pages

---

## Screen Inventory

### **PUBLIC/LANDING PAGES**

#### 1. **Home/Landing Page** (`/`)
**Purpose:** Public-facing landing page introducing the platform

**Visual Elements:**
- Fixed navigation bar (top)
- Logo: "BuyerPortal" or "SalvagePortal" (changes based on login state)
- Navigation links: Login, Register (if not logged in) OR Dashboard, Open Bids, Logout (if logged in)
- Hero section with:
  - Large heading: "Welcome to Salvage Portal"
  - Subtitle text
  - "See More" CTA button
  - Hero illustration image
- Features section with 3 feature cards:
  - Easy Bidding (shopping bag icon)
  - Secure Transactions (shield icon)
  - Bid Tracking (history icon)
- Call-to-action section with:
  - Heading: "Ready to Get Started?"
  - Description text
  - "Create Free Account" button
- Footer with:
  - Logo
  - Links: About Us, Contact, Privacy Policy, Terms of Service
  - Copyright notice

**Actions:**
- Click "Login" → Navigate to `/buyer` (Buyer Login)
- Click "Register" → Navigate to `/buyer/register`
- Click "See More" → Navigate to `/open-to-bid`
- Click "Create Free Account" → Navigate to `/buyer/register`
- Click "Dashboard" (if logged in) → Navigate to `/buyer/dashboard`
- Click "Open Bids" (if logged in) → Navigate to `/open-to-bid`
- Click "Logout" → Clears localStorage and reloads page

**States:**
- Default: Shows login/register options
- Logged in: Shows dashboard/open bids options

---

#### 2. **Open to Bid Items** (`/open-to-bid`)
**Purpose:** Public marketplace showing salvage items available for bidding

**Visual Elements:**
- Fixed navigation bar (same as landing page)
- Page title: "Items Open to Bid"
- Search and filter bar:
  - Text search input (placeholder: "Search...")
  - Condition dropdown: All Conditions, New, Used - Good, Used - Damaged, Refurbished, Core
  - Part Type dropdown: All Types, Engine, Transmission, Bumper, Door
- Grid of item cards (3 columns on desktop, responsive):
  - Image carousel (auto-rotates every 3 seconds if multiple images)
  - Image counter badge (e.g., "1/3")
  - Item name (card title)
  - Part type and part number
  - List of details:
    - Condition
    - Quantity
    - Reserve Price (Rwf formatted)
    - Estimated Value (Rwf formatted)
  - Two buttons: "View Details" and "Place Bid"
- Pagination controls (Previous, page numbers, Next)
- Footer (same as landing page)

**Actions:**
- Type in search → Filters items by name
- Select condition filter → Filters by condition
- Select part type filter → Filters by part type
- Click "View Details" → Navigate to `/open-to-bid/details/:id`
- Click "Place Bid" → Opens bid modal (if logged in) OR shows login prompt (if not logged in)
- Click pagination → Changes page

**States:**
- Loading: Shows spinner
- Empty: "No items match your search criteria"
- Default: Shows item cards

**Modals:**
- **Bid Modal:** Appears when "Place Bid" clicked
  - Title: "Place a Bid"
  - Item details card (name, part type, condition, reserve price)
  - Bid amount input (number, min = reserve price)
  - Helper text: "Minimum bid: Rwf [amount]"
  - Cancel button
  - Submit Bid button (shows spinner when processing)

---

#### 3. **Open to Bid Item Details** (`/open-to-bid/details/:id`)
**Purpose:** Detailed view of a single salvage item

**Visual Elements:**
- Navigation bar
- Item image gallery/carousel
- Item name (large heading)
- Part type and part number
- Detailed information:
  - Condition
  - Quantity
  - Reserve Price
  - Estimated Value
  - Description (if available)
- "Place Bid" button
- Footer

**Actions:**
- Click "Place Bid" → Opens bid modal
- Navigate back → Returns to items list

---

### **AUTHENTICATION PAGES**

#### 4. **Admin Login** (`/admin`)
**Purpose:** Admin authentication

**Visual Elements:**
- Split-screen layout:
  - Left side: Auth illustration/image (AuthLeft component)
  - Right side: Login form
- Form elements:
  - Heading: "login into" (centered)
  - Large text: "claim insta" (bold, 30px)
  - Email input (required, type="email")
  - Password input (required, with show/hide toggle icon)
  - "Sign in" button (full width, info color)
- Error/success message alert (if applicable)

**Actions:**
- Enter email and password → Submit form
- Click password toggle → Shows/hides password
- Submit → Validates, calls API, shows SweetAlert success, redirects to `/dashboard` after 2 seconds

**States:**
- Default: Empty form
- Error: Shows error message in alert
- Success: Shows success alert, then redirects

---

#### 5. **Insurance Company Login** (`/insurance_company`)
**Purpose:** Insurance company authentication

**Visual Elements:**
- Same split-screen layout as Admin Login
- Heading: "login into" + "Insurance Company Portal"
- Email and password inputs
- Sign in button

**Actions:**
- Same as Admin Login
- Redirects to `/insurance_company/dashboard/` on success

---

#### 6. **Loss Accessor Login** (`/LossAccessor`)
**Purpose:** Loss accessor authentication

**Visual Elements:**
- Same split-screen layout
- Heading: "login into" + "Loss Accessor Portal"
- Email and password inputs
- Sign in button

**Actions:**
- Redirects to `/LossAccessor/dashboard` on success

---

#### 7. **Employee Login** (`/employee`)
**Purpose:** Employee authentication

**Visual Elements:**
- Same split-screen layout
- Heading: "login into" + "Employee Portal"
- Email and password inputs
- Sign in button

**Actions:**
- Redirects to `/employee/dashboard` on success

---

#### 8. **Buyer Login** (`/buyer`)
**Purpose:** Buyer authentication

**Visual Elements:**
- Split-screen layout with AuthLeft component
- Heading: "login into" + "Buyer Portal" (30px, bold)
- Email input (required, autocomplete="username")
- Password input (required, minlength="8", with show/hide toggle)
- "Forgot password?" link (right-aligned, below password)
- "Sign In" button (full width, info color, shows spinner when loading)
- Link to register: "Don't have an account? Register"

**Actions:**
- Enter credentials → Submit
- Click "Forgot password?" → Navigate to `/buyer/forgot-password` (if implemented)
- Click "Register" → Navigate to `/buyer/register`
- Submit → Validates, stores buyer in localStorage, shows success alert, redirects to `/buyer/dashboard`

**States:**
- Loading: Button shows spinner and "Processing..."
- Error: Shows error message in alert
- Success: Shows success alert, redirects

---

#### 9. **Buyer Register** (`/buyer/register`)
**Purpose:** New buyer registration

**Visual Elements:**
- Similar layout to login
- Registration form with fields:
  - Full name
  - Email
  - Phone number
  - Password (with strength indicator)
  - Confirm password
  - Terms and conditions checkbox
- "Register" button
- Link to login

**Actions:**
- Fill form → Submit
- Submit → Creates account, may require email verification
- Click login link → Navigate to `/buyer`

---

#### 10. **Buyer Verify Email** (`/buyer/verify-email`)
**Purpose:** Email verification after registration

**Visual Elements:**
- Verification form
- OTP/verification code input
- "Verify" button
- Resend code link

**Actions:**
- Enter code → Submit
- Click resend → Sends new verification code
- Success → Redirects to login or dashboard

---

### **ADMIN DASHBOARD PAGES**

#### 11. **Admin Dashboard Summary** (`/dashboard`)
**Purpose:** Admin overview with statistics

**Visual Elements:**
- Sidebar navigation (left, fixed, dark background #0e0e23)
- Top bar (header with user info, notifications)
- Page header:
  - Heading: "Dashboard"
  - Subheading: "View dashboard details"
- Summary cards section (grid of stat cards):
  - Total Companies
  - Total Loss Accessors
  - Total Employees
  - Total Buyers
  - Total Salvages
  - Total Bids
  - (Cards show numbers with icons)
- Charts section (optional, commented out):
  - Line/bar chart
  - Pie chart

**Sidebar Navigation Links:**
- Dashboard (home icon)
- Review Company (star icon)
- Loss Accessors (user icon)
- Employee (user fill icon)
- Buyers (user-2 icon)
- Salvages (coins icon)
- Salvage-Bids (auction icon)

**Actions:**
- Click sidebar links → Navigate to respective pages
- Cards may be clickable → Navigate to detail pages

**States:**
- Loading: Shows loading spinner
- Default: Shows all cards and data

---

#### 12. **Review Company** (`/dashboard/review-company`)
**Purpose:** List and manage insurance companies

**Visual Elements:**
- Page header: "Company Management" + "Manage company details"
- Search bar:
  - Text input (search by name, email)
  - Date picker (search by date)
  - "Clear Search" button (appears when filters active)
- "Add New Company" button (primary, with plus icon)
- Table (desktop) with columns:
  - Id
  - Company Name
  - Email
  - Phone Number
  - Number of social media
  - Number of branches
  - Joining Date
  - Action (View, Delete, Update icons)
- Mobile card view (responsive, shows when screen < 1361px):
  - Card for each company with all details
  - Action buttons at bottom
- Pagination:
  - "Showing X - Y of Z results"
  - Previous button
  - Page number buttons
  - Next button

**Actions:**
- Type in search → Filters companies
- Select date → Filters by date
- Click "Clear Search" → Clears filters
- Click "Add New Company" → Opens company modal
- Click View icon (eye) → Navigate to company detail page
- Click Delete icon (trash) → Shows confirmation dialog, deletes on confirm
- Click Update icon (pencil) → Opens company modal with pre-filled data
- Click pagination → Changes page

**Modals:**
- **Company Modal (Add/Update):**
  - Title: "Add Company" or "Update Company"
  - Logo upload section (circular preview, click to upload)
  - Left column:
    - Company Name (text input)
    - Email (email input)
    - Social Media Links (dynamic list, add/remove buttons)
  - Right column:
    - Password Reset button (if updating, shows warning style)
    - Phone Number (tel input)
    - Branches (dynamic list with address and map link, add/remove buttons)
  - Footer: Close button, "Add Company"/"Update Company" button

**States:**
- Loading: Disabled form inputs
- Empty: No companies message
- Default: Shows table/cards

---

#### 13. **Review Company Detail** (`/dashboard/review-company/:id`)
**Purpose:** Detailed view of a single company

**Visual Elements:**
- Company logo (large, centered)
- Company name (heading)
- Email, phone number
- Social media links (list)
- Branches (list with addresses and map links)
- Joining date
- Related data (quotations, employees, etc.)

**Actions:**
- Edit button → Opens update modal
- Back button → Returns to company list

---

#### 14. **All Loss Accessors** (`/dashboard/all-accessor`)
**Purpose:** List and manage loss accessors

**Visual Elements:**
- Similar layout to Review Company
- Table with columns:
  - Id
  - Loss Accessor Name
  - Email
  - Phone Number
  - Status
  - Joining Date
  - Actions (View, Delete, Update)

**Actions:**
- Same as company management (search, filter, add, edit, delete)

---

#### 15. **All Employees** (`/dashboard/all-employee`)
**Purpose:** List and manage employees

**Visual Elements:**
- Similar layout
- Table with employee details
- Actions: View, Delete, Update

**Actions:**
- Same management actions

---

#### 16. **All Buyers** (`/dashboard/all-buyers`)
**Purpose:** List and manage buyers

**Visual Elements:**
- Similar layout
- Table with buyer details
- Actions: View, Delete, Update

**Actions:**
- Same management actions

---

#### 17. **All Salvages** (`/dashboard/all-salvages`)
**Purpose:** List all salvage items

**Visual Elements:**
- Similar layout
- Table with salvage item details:
  - Id
  - Item Name
  - Part Type
  - Condition
  - Reserve Price
  - Status
  - Actions

**Actions:**
- View, Edit, Delete salvage items

---

#### 18. **All Salvage Bids** (`/dashboard/all-bids`)
**Purpose:** View all bids across all salvage items

**Visual Elements:**
- Table with columns:
  - Bid Id
  - Item Name
  - Buyer Name
  - Bid Amount
  - Status
  - Date
  - Actions

**Actions:**
- View bid details
- Accept/Reject bids (if admin has this permission)

---

### **INSURANCE COMPANY DASHBOARD PAGES**

#### 19. **Insurance Company Dashboard Summary** (`/insurance_company/dashboard/`)
**Purpose:** Insurance company overview

**Visual Elements:**
- Similar to Admin Dashboard
- Summary cards:
  - Total Quotations
  - Pending Quotations
  - Submitted Quotations
  - Completed Quotations
  - Total Employees
  - Total Loss Accessors
- Charts (optional)

**Sidebar Navigation:**
- Dashboard
- Review Accessor
- Review Employee
- Claim Management
- Salvage (all)
- Salvage Bids
- Purchases

**Actions:**
- Navigate via sidebar
- Click cards → Filter or navigate to detail pages

---

#### 20. **Claim Management** (`/insurance_company/dashboard/claim-management`)
**Purpose:** Manage insurance claims/quotations

**Visual Elements:**
- Page header: "Claim Management" + "Manage Claim details"
- Search bar:
  - Text input (search by customer name)
  - Date picker
  - "Clear Search" button
- "Add New Quotation" button
- Table with columns:
  - Id
  - Claim number
  - Car Plate Number
  - Client Name
  - Loss Accessor
  - Quotation Amount
  - Due Date
  - Deadline Date
  - Status (PENDING, SUBMITTED, COMPLETED)
  - Actions (View, View Report - if submitted/completed)
- Mobile card view (responsive)
- Pagination

**Actions:**
- Search → Filters quotations
- Click "Add New Quotation" → Opens quotation modal
- Click View icon → Navigate to quotation detail
- Click View Report icon → Navigate to quotation report (if status allows)

**Modals:**
- **Quotation Modal (Add):**
  - Title: "Add Quotation"
  - Two-column layout:
    - Left column:
      - Claim Number (text, required)
      - Customer Name (text, required)
      - Phone Number (text, with validation for Rwandan format: 07[8,9,2,3]XXXXXXX)
      - Loss Accessor (dropdown, with toggle for "with job" vs "without job")
      - Vehicle Plate (text)
      - Insurance cover type (dropdown: Comprehensive insurance, Third party insurance)
      - Insurance starting date (date, must be in past)
    - Right column:
      - Inspection Address (text, required)
      - Quotation File (file upload, PDF only, required)
      - Quotation Value (text, with money formatting)
      - Supporting Documents (file upload, multiple PDFs)
      - Deadline Date (date, must be in future, required)
      - Insurance expire date (date, must be in future)
      - Insured value (text, shown only if comprehensive insurance selected, with money formatting)
  - "Save Quotation" button (disabled if form invalid or loading)
  - Loading state: Shows spinner and "Saving..."

**States:**
- Form validation errors shown below each field
- Loading: Button disabled, shows spinner
- Success: Shows success alert, closes modal, refreshes list

---

#### 21. **Quotation Detail** (`/insurance_company/dashboard/quotations/:id`)
**Purpose:** View detailed quotation information

**Visual Elements:**
- Quotation header with claim number
- Customer information section
- Vehicle information
- Loss accessor assignment
- Quotation details (amount, dates)
- File attachments (quotation PDF, supporting documents)
- Status badge
- Timeline/history (if available)

**Actions:**
- Download files
- Edit quotation (if status allows)
- Assign/change loss accessor

---

#### 22. **Quotation Report** (`/insurance_company/dashboard/quotations/report/:id`)
**Purpose:** View submitted quotation report from loss accessor

**Visual Elements:**
- Report header
- PDF viewer or report content
- Download button
- Print button
- Related quotation details

**Actions:**
- View report
- Download PDF
- Print report

---

#### 23. **Review Accessor** (`/insurance_company/dashboard/review-accessor`)
**Purpose:** List loss accessors assigned to company

**Visual Elements:**
- Similar to admin's accessor list
- Table with accessor details
- Actions: View, Assign to quotation

**Actions:**
- View accessor details
- Assign to new quotations

---

#### 24. **Review Employee** (`/insurance_company/dashboard/review-employee`)
**Purpose:** List employees of the company

**Visual Elements:**
- Similar layout
- Table with employee details
- Actions: View, Edit, Delete

**Actions:**
- Manage employees

---

#### 25. **Review Salvages** (`/insurance_company/dashboard/salvage/all`)
**Purpose:** View all salvage items

**Visual Elements:**
- Similar to admin salvage list
- Table/cards with salvage items

**Actions:**
- View salvage details
- View bids on salvages

---

#### 26. **Salvage Bids** (`/insurance_company/dashboard/salvage/bids/:id`)
**Purpose:** View bids on a specific salvage item

**Visual Elements:**
- Salvage item header (name, images, details)
- Bids table:
  - Bid Id
  - Buyer Name
  - Bid Amount
  - Date
  - Status
  - Actions
- Accept/Reject buttons for each bid

**Actions:**
- Accept bid → Updates status, may trigger purchase flow
- Reject bid → Opens rejection reason modal
- View buyer details

**Modals:**
- **Reject Bid Modal:**
  - Title: "Reject Bid #[id]"
  - Textarea: "Reason for Rejection" (required)
  - Cancel button
  - "Confirm Rejection" button (danger style)

---

#### 27. **Purchases** (`/insurance_company/dashboard/salvages/purchases`)
**Purpose:** View purchase history

**Visual Elements:**
- Table with purchases:
  - Purchase Id
  - Item Name
  - Buyer
  - Purchase Amount
  - Date
  - Status

**Actions:**
- View purchase details
- Filter by date/status

---

### **LOSS ACCESSOR DASHBOARD PAGES**

#### 28. **Loss Accessor Dashboard Summary** (`/LossAccessor/dashboard`)
**Purpose:** Loss accessor overview

**Visual Elements:**
- Summary cards:
  - Total Quotations
  - Pending Quotations
  - Submitted Quotations
  - Completed Quotations
- Charts (optional)

**Sidebar Navigation:**
- Dashboard
- Quotations

**Actions:**
- Navigate to quotations

---

#### 29. **Quotations** (`/LossAccessor/dashboard/quotations`)
**Purpose:** List quotations assigned to loss accessor

**Visual Elements:**
- Page header: "Quotation Management" + "Manage quotation details"
- Search bar (by customer, date)
- Table with columns:
  - Id
  - Claim number
  - Car Plate Number
  - Client Name
  - Quotation Amount
  - Due Date
  - Deadline Date
  - Status
  - Actions (View, View Report if submitted/completed)
- Mobile card view
- Pagination

**Actions:**
- Search → Filters quotations
- Click View → Navigate to quotation detail
- Click View Report → Navigate to report (if available)

---

#### 30. **Quotation Detail** (`/LossAccessor/dashboard/quotations/:id`)
**Purpose:** View and submit quotation report

**Visual Elements:**
- Quotation information (read-only)
- Customer details
- Vehicle details
- File attachments (downloadable)
- Submission form:
  - Report file upload (PDF)
  - Notes/remarks textarea
  - Status update dropdown
- "Submit Quotation" button

**Actions:**
- Download files
- Upload report
- Update status
- Submit quotation → Changes status to SUBMITTED

**States:**
- Pending: Can submit
- Submitted: Read-only, can view report
- Completed: Read-only

---

#### 31. **Quotation Report** (`/LossAccessor/dashboard/quotations/report/:id`)
**Purpose:** View submitted report

**Visual Elements:**
- Report content (PDF viewer or rendered)
- Download button
- Print button

**Actions:**
- View, download, print report

---

### **EMPLOYEE DASHBOARD PAGES**

#### 32. **Employee Dashboard Summary** (`/employee/dashboard`)
**Purpose:** Employee overview

**Visual Elements:**
- Summary cards with salvage-related stats
- Charts (optional)

**Sidebar Navigation:**
- Dashboard
- Review Salvages

**Actions:**
- Navigate to salvages

---

#### 33. **Review Salvages** (`/employee/dashboard/review-salvages`)
**Purpose:** Manage salvage items

**Visual Elements:**
- Page header: "Salvage Management"
- "Add New Salvage" button
- Search and filters
- Table/cards with salvage items:
  - Item Name
  - Part Type
  - Condition
  - Reserve Price
  - Status
  - Actions

**Actions:**
- Add salvage → Opens add modal
- Edit salvage → Opens edit modal
- Delete salvage → Confirmation dialog
- View bids → Navigate to bids page

---

#### 34. **Salvage Bids** (`/employee/dashboard/salvage/bids/:id`)
**Purpose:** Manage bids on a specific salvage item

**Visual Elements:**
- Salvage item header
- Bids table with:
  - Bid Id
  - Buyer Name
  - Bid Amount
  - Date
  - Status
  - Actions
- Accept/Reject buttons

**Actions:**
- Accept bid → Updates status
- Reject bid → Opens rejection modal with reason
- View buyer details

**Modals:**
- **Reject Bid Modal:** Same as insurance company version

---

### **BUYER DASHBOARD PAGES**

#### 35. **Buyer Dashboard Summary** (`/buyer/dashboard`)
**Purpose:** Buyer overview

**Visual Elements:**
- Summary cards:
  - Total Bids
  - Pending Bids
  - Accepted Bids
  - Rejected Bids
  - Total Purchases
- Quick stats

**Sidebar Navigation:**
- Dashboard
- My Bids
- Purchases

**Actions:**
- Navigate to bids or purchases

---

#### 36. **My Bids** (`/buyer/dashboard/bids`)
**Purpose:** View and manage buyer's bids

**Visual Elements:**
- Page header: "My Bids" + "View and manage your placed bids"
- Search and filter bar:
  - Text input (search by item name)
  - Status dropdown (All, Pending, Accepted, Rejected, Withdrawn)
  - "Clear Filters" button
- Table (desktop) with columns:
  - Item (thumbnail image + name + part type)
  - Bid Amount (Rwf formatted)
  - Status (badge with color coding)
  - Date Placed
  - Actions (Withdraw if pending, View Details)
- Mobile card view
- Pagination

**Actions:**
- Search → Filters bids
- Select status filter → Filters by status
- Click item name/image → Opens details modal
- Click "Withdraw" → Shows confirmation dialog, withdraws bid
- Click "View Details" → Opens details modal

**Modals:**
- **Bid Details Modal:**
  - Desktop layout (2 columns):
    - Left: Image carousel with navigation, item name, part type
    - Right: Bid information table (amount, status, dates, notes, rejection reason if applicable)
  - Mobile layout (stacked):
    - Image carousel
    - Item info
    - Bid info list
  - Close button

**States:**
- Status badges:
  - PENDING: Yellow/warning
  - ACCEPTED: Green/success
  - REJECTED: Red/danger
  - WITHDRAWN: Gray/secondary

---

#### 37. **Purchases** (`/buyer/dashboard/purchases`)
**Purpose:** View purchase history

**Visual Elements:**
- Table with purchases:
  - Item Name
  - Purchase Amount
  - Purchase Date
  - Status
  - Actions

**Actions:**
- View purchase details
- Download receipts (if available)

---

### **ERROR PAGES**

#### 38. **404 Page Not Found** (`/:catchAll(.*)`)
**Purpose:** Handle invalid routes

**Visual Elements:**
- Error illustration/image
- "404" large text
- "Page Not Found" heading
- Description text
- "Go Home" button

**Actions:**
- Click "Go Home" → Navigate to `/`

---

## Navigation Structure

### **Hierarchical Navigation Map**

```
ROOT (/)
├── Landing Page (/)
│   ├── Open to Bid (/open-to-bid)
│   │   └── Item Details (/open-to-bid/details/:id)
│   └── Buyer Auth (/buyer)
│       ├── Login (/buyer)
│       ├── Register (/buyer/register)
│       ├── Verify Email (/buyer/verify-email)
│       └── Dashboard (/buyer/dashboard)
│           ├── Summary (/buyer/dashboard)
│           ├── My Bids (/buyer/dashboard/bids)
│           └── Purchases (/buyer/dashboard/purchases)
│
├── Admin Auth (/admin)
│   └── Login (/admin)
│       └── Dashboard (/dashboard)
│           ├── Summary (/dashboard)
│           ├── Review Company (/dashboard/review-company)
│           │   └── Company Detail (/dashboard/review-company/:id)
│           ├── Loss Accessors (/dashboard/all-accessor)
│           ├── Employees (/dashboard/all-employee)
│           ├── Buyers (/dashboard/all-buyers)
│           ├── Salvages (/dashboard/all-salvages)
│           └── Salvage Bids (/dashboard/all-bids)
│
├── Insurance Company Auth (/insurance_company)
│   └── Login (/insurance_company)
│       └── Dashboard (/insurance_company/dashboard/)
│           ├── Summary (/insurance_company/dashboard/)
│           ├── Review Accessor (/insurance_company/dashboard/review-accessor)
│           ├── Review Employee (/insurance_company/dashboard/review-employee)
│           ├── Claim Management (/insurance_company/dashboard/claim-management)
│           │   ├── Quotation Detail (/insurance_company/dashboard/quotations/:id)
│           │   └── Quotation Report (/insurance_company/dashboard/quotations/report/:id)
│           ├── Salvages (/insurance_company/dashboard/salvage/all)
│           ├── Salvage Bids (/insurance_company/dashboard/salvage/bids/:id)
│           └── Purchases (/insurance_company/dashboard/salvages/purchases)
│
├── Loss Accessor Auth (/LossAccessor)
│   └── Login (/LossAccessor)
│       └── Dashboard (/LossAccessor/dashboard)
│           ├── Summary (/LossAccessor/dashboard)
│           └── Quotations (/LossAccessor/dashboard/quotations)
│               ├── Quotation Detail (/LossAccessor/dashboard/quotations/:id)
│               └── Quotation Report (/LossAccessor/dashboard/quotations/report/:id)
│
└── Employee Auth (/employee)
    └── Login (/employee)
        └── Dashboard (/employee/dashboard)
            ├── Summary (/employee/dashboard)
            ├── Review Salvages (/employee/dashboard/review-salvages)
            └── Salvage Bids (/employee/dashboard/salvage/bids/:id)
```

---

## Interactive Elements & Actions

### **Buttons**

1. **Primary Buttons** (Blue/Purple #6259ca)
   - "Sign In", "Register", "Add New", "Save", "Submit"
   - Full width on forms, auto-width elsewhere
   - Hover: Darker shade (#4f48a5)

2. **Secondary Buttons** (Gray)
   - "Cancel", "Clear Search", "Close"
   - Outline style

3. **Danger Buttons** (Red)
   - "Delete", "Reject", "Withdraw"
   - Used for destructive actions

4. **Success Buttons** (Green)
   - "Accept", "Approve"
   - Used for positive actions

5. **Icon Buttons**
   - View (eye icon, orange background #f77428ab)
   - Edit (pencil icon, purple background #9292ff88)
   - Delete (trash icon, red background #c06d7852)
   - Report (file icon, purple background #403994)

### **Links**

- Navigation links in sidebar (active state highlighted)
- Router links for navigation
- External links (footer, social media)

### **Form Inputs**

- Text inputs (standard styling)
- Email inputs (with validation)
- Password inputs (with show/hide toggle)
- Date pickers (with min/max validation)
- File uploads (with preview where applicable)
- Dropdowns/Selects (with search capability for long lists)
- Textareas (for notes, descriptions)
- Checkboxes (for terms, filters)
- Radio buttons (for single selection)

### **Tables**

- Sortable columns (where applicable)
- Hover effects on rows
- Alternating row colors (#f3f6f6)
- Responsive: Switches to card view on mobile (< 1361px)

### **Cards**

- Item cards (salvage items, quotations)
- Summary stat cards
- Mobile card views (replaces tables)

### **Pagination**

- Previous/Next buttons
- Page number buttons (max 5 visible)
- Results counter: "Showing X - Y of Z results"
- Disabled state when at first/last page

---

## Forms & Input Fields

### **Quotation Form (Insurance Company)**

**Fields:**
1. Claim Number (text, required)
2. Customer Name (text, required)
3. Phone Number (text, validation: 07[8,9,2,3]XXXXXXX)
4. Loss Accessor (dropdown, with toggle for job status)
5. Vehicle Plate (text)
6. Insurance Cover Type (dropdown: Comprehensive, Third Party)
7. Insurance Starting Date (date, must be past)
8. Inspection Address (text, required)
9. Quotation File (file, PDF only, required)
10. Quotation Value (text, money formatted with commas)
11. Supporting Documents (files, multiple PDFs)
12. Deadline Date (date, must be future, required)
13. Insurance Expire Date (date, must be future)
14. Insured Value (text, conditional - only if comprehensive, money formatted)

**Validation:**
- Real-time validation on blur/change
- Error messages below fields
- Form submit disabled if invalid
- Phone number format validation
- Date range validation (past/future)
- File type validation (PDF only)

### **Company Form (Admin)**

**Fields:**
1. Company Logo (file upload, image, with preview)
2. Company Name (text, required)
3. Email (email, required)
4. Phone Number (tel)
5. Social Media Links (dynamic array: name + URL, add/remove)
6. Branches (dynamic array: address + map link, add/remove)
7. Password (text, only for new companies, or reset button for existing)

**Validation:**
- Email format
- URL format for social media and map links
- Logo file type (image)

### **Bid Form (Buyer)**

**Fields:**
1. Bid Amount (number, min = reserve price, step 0.01)

**Validation:**
- Must be >= reserve price
- Number format

### **Login Forms (All Roles)**

**Fields:**
1. Email (email, required)
2. Password (password, required, min 8 chars for buyer)

**Validation:**
- Email format
- Password length (buyer: min 8)
- Required fields

### **Registration Form (Buyer)**

**Fields:**
1. Full Name (text, required)
2. Email (email, required, unique)
3. Phone Number (tel, validation)
4. Password (password, min 8, required)
5. Confirm Password (password, must match)
6. Terms & Conditions (checkbox, required)

**Validation:**
- All fields required
- Email uniqueness
- Password match
- Terms acceptance

---

## Modals, Popups & Dialogs

### **1. Bid Modal** (Buyer/Public)
- **Trigger:** Click "Place Bid" on item
- **Content:**
  - Item details card
  - Bid amount input
  - Minimum bid helper text
  - Cancel and Submit buttons
- **Actions:**
  - Submit → Creates bid, shows success, closes modal, refreshes list
  - Cancel → Closes modal
- **States:**
  - Loading: Submit button shows spinner
  - Error: Shows error alert
  - Success: Shows success alert, closes after delay

### **2. Company Modal** (Admin)
- **Trigger:** "Add New Company" or Edit icon
- **Content:**
  - Logo upload (circular preview)
  - Two-column form (see Forms section)
  - Close and Save buttons
- **Actions:**
  - Upload logo → Shows preview
  - Add/remove social media → Dynamic list
  - Add/remove branches → Dynamic list
  - Reset password (if updating) → Confirmation dialog, generates new password
  - Save → Creates/updates company, shows success, closes modal
- **States:**
  - Loading: Buttons disabled
  - Success: Alert, close modal

### **3. Quotation Modal** (Insurance Company)
- **Trigger:** "Add New Quotation"
- **Content:**
  - Two-column form (see Forms section)
  - Save button
- **Actions:**
  - Toggle loss accessor selection (with/without job)
  - Upload files → Validates PDF
  - Format money inputs → Adds commas
  - Save → Creates quotation, shows success, closes modal
- **States:**
  - Validation errors shown per field
  - Loading: Button shows spinner

### **4. Reject Bid Modal** (Employee/Insurance Company/Admin)
- **Trigger:** Click "Reject" on bid
- **Content:**
  - Title: "Reject Bid #[id]"
  - Textarea: "Reason for Rejection" (required)
  - Cancel and "Confirm Rejection" buttons
- **Actions:**
  - Enter reason → Required
  - Confirm → Updates bid status, shows success
  - Cancel → Closes modal

### **5. Bid Details Modal** (Buyer)
- **Trigger:** Click "View Details" on bid
- **Content:**
  - Desktop: 2 columns (images left, info right)
  - Mobile: Stacked layout
  - Image carousel with navigation
  - Bid information table/list
- **Actions:**
  - Navigate images (carousel controls)
  - Close → Closes modal

### **6. Confirmation Dialogs** (SweetAlert2)
- **Delete Confirmation:**
  - Title: "Are you sure?"
  - Text: "This action cannot be undone!"
  - Icon: Warning
  - Buttons: "Yes, delete it!" (danger), "No, cancel!"
- **Withdraw Bid Confirmation:**
  - Title: "Withdraw Bid?"
  - Text: "Are you sure you want to withdraw this bid?"
  - Icon: Warning
  - Buttons: "Yes, withdraw" (warning), "Cancel"
- **Password Reset Confirmation:**
  - Title: "Reset Password?"
  - Text: "This will generate a new default password."
  - Icon: Warning
  - Buttons: "Yes, reset it!" (warning), "Cancel"

### **7. Success/Error Alerts** (SweetAlert2)
- **Success:**
  - Green checkmark icon
  - Success message
  - "OK" button
- **Error:**
  - Red X icon
  - Error message
  - "Try Again" or "OK" button
- **Warning:**
  - Yellow exclamation icon
  - Warning message
  - Action buttons

---

## UI States

### **Loading States**

1. **Page Loading:**
   - Spinner (spinner-border) centered
   - Text: "Loading..."
   - Full page overlay or section-specific

2. **Button Loading:**
   - Spinner icon inside button
   - Text changes to "Processing..." or "Saving..."
   - Button disabled

3. **Form Submission:**
   - All inputs disabled
   - Submit button shows spinner
   - Loading text

### **Empty States**

1. **No Data:**
   - Illustration or icon
   - Heading: "No [items] found"
   - Description text
   - Optional: "Add New" button

2. **No Search Results:**
   - Text: "No items match your search criteria"
   - "Clear Filters" button

3. **Empty List:**
   - Message: "No [items] available"
   - Call-to-action if applicable

### **Error States**

1. **Form Validation Errors:**
   - Red text below field
   - Error message specific to field
   - Submit button disabled

2. **API Errors:**
   - SweetAlert error dialog
   - Error message from API
   - "Try Again" button

3. **Network Errors:**
   - Error message: "Failed to connect. Please check your internet connection."
   - Retry button

4. **404 Error:**
   - Error page with illustration
   - "Page Not Found" message
   - "Go Home" button

### **Success States**

1. **Form Submission:**
   - SweetAlert success dialog
   - Success message
   - Auto-close or redirect

2. **Action Success:**
   - Toast notification or alert
   - Success message
   - Auto-dismiss

### **Disabled States**

1. **Form Disabled:**
   - All inputs grayed out
   - Cursor: not-allowed
   - Opacity: 0.65

2. **Button Disabled:**
   - Gray background
   - Opacity: 0.65
   - Cursor: not-allowed

### **Active/Selected States**

1. **Sidebar Navigation:**
   - Active link: Light background (#eaedf7), purple text (#6259ca)
   - Active icon: Purple background (#6259ca), white icon
   - Hover: Light background, purple text

2. **Table Row Hover:**
   - Background: #e9ecef
   - Smooth transition

3. **Pagination Active:**
   - Active page: Primary color button
   - Other pages: Secondary color

### **Responsive States**

1. **Desktop (> 1361px):**
   - Table view
   - Sidebar visible
   - Multi-column layouts

2. **Tablet (1027px - 1361px):**
   - Card view replaces table
   - Sidebar may collapse
   - Adjusted spacing

3. **Mobile (< 1027px):**
   - Stacked layouts
   - Full-width cards
   - Hamburger menu (if implemented)
   - Touch-friendly button sizes

---

## Screen Flow Diagrams

### **Buyer Journey**

```
Landing Page (/)
    ↓
[Click "Register" or "Create Free Account"]
    ↓
Buyer Register (/buyer/register)
    ↓
[Fill form, Submit]
    ↓
Buyer Verify Email (/buyer/verify-email)
    ↓
[Enter OTP, Verify]
    ↓
Buyer Login (/buyer)
    ↓
[Enter credentials, Login]
    ↓
Buyer Dashboard (/buyer/dashboard)
    ├──→ My Bids (/buyer/dashboard/bids)
    │       ├──→ [Click "View Details"] → Bid Details Modal
    │       └──→ [Click "Withdraw"] → Confirmation → Withdraw Bid
    │
    ├──→ Purchases (/buyer/dashboard/purchases)
    │
    └──→ [Navigate to Landing] → Open to Bid (/open-to-bid)
            ├──→ [Click "View Details"] → Item Details (/open-to-bid/details/:id)
            └──→ [Click "Place Bid"] → Bid Modal → Submit → Success
```

### **Insurance Company Journey**

```
Insurance Company Login (/insurance_company)
    ↓
[Enter credentials, Login]
    ↓
Insurance Company Dashboard (/insurance_company/dashboard/)
    ├──→ Claim Management (/insurance_company/dashboard/claim-management)
    │       ├──→ [Click "Add New Quotation"] → Quotation Modal → Save → Success
    │       ├──→ [Click "View"] → Quotation Detail (/quotations/:id)
    │       └──→ [Click "View Report"] → Quotation Report (/quotations/report/:id)
    │
    ├──→ Review Accessor (/review-accessor)
    │       └──→ [Click "View"] → Accessor Detail
    │
    ├──→ Review Employee (/review-employee)
    │
    ├──→ Salvages (/salvage/all)
    │       └──→ [Click item] → Salvage Bids (/salvage/bids/:id)
    │               ├──→ [Click "Accept"] → Accept Bid → Success
    │               └──→ [Click "Reject"] → Reject Modal → Enter Reason → Confirm
    │
    └──→ Purchases (/salvages/purchases)
```

### **Loss Accessor Journey**

```
Loss Accessor Login (/LossAccessor)
    ↓
[Enter credentials, Login]
    ↓
Loss Accessor Dashboard (/LossAccessor/dashboard)
    └──→ Quotations (/LossAccessor/dashboard/quotations)
            ├──→ [Click "View"] → Quotation Detail (/quotations/:id)
            │       ├──→ [Download files]
            │       ├──→ [Upload report]
            │       └──→ [Submit Quotation] → Status: SUBMITTED
            │
            └──→ [Click "View Report"] → Quotation Report (/quotations/report/:id)
```

### **Employee Journey**

```
Employee Login (/employee)
    ↓
[Enter credentials, Login]
    ↓
Employee Dashboard (/employee/dashboard)
    └──→ Review Salvages (/employee/dashboard/review-salvages)
            ├──→ [Click "Add New"] → Add Salvage Modal → Save
            ├──→ [Click "Edit"] → Edit Salvage Modal → Update
            ├──→ [Click "Delete"] → Confirmation → Delete
            └──→ [Click "View Bids"] → Salvage Bids (/salvage/bids/:id)
                    ├──→ [Click "Accept"] → Accept Bid
                    └──→ [Click "Reject"] → Reject Modal → Confirm
```

### **Admin Journey**

```
Admin Login (/admin)
    ↓
[Enter credentials, Login]
    ↓
Admin Dashboard (/dashboard)
    ├──→ Review Company (/dashboard/review-company)
    │       ├──→ [Click "Add New Company"] → Company Modal → Save
    │       ├──→ [Click "View"] → Company Detail (/review-company/:id)
    │       ├──→ [Click "Edit"] → Company Modal (pre-filled) → Update
    │       └──→ [Click "Delete"] → Confirmation → Delete
    │
    ├──→ Loss Accessors (/dashboard/all-accessor)
    │       └──→ [Manage accessors]
    │
    ├──→ Employees (/dashboard/all-employee)
    │       └──→ [Manage employees]
    │
    ├──→ Buyers (/dashboard/all-buyers)
    │       └──→ [Manage buyers]
    │
    ├──→ Salvages (/dashboard/all-salvages)
    │       └──→ [Manage salvages]
    │
    └──→ Salvage Bids (/dashboard/all-bids)
            └──→ [View all bids]
```

---

## Design System Notes

### **Color Palette**

- **Primary:** #6259ca (Purple/Blue)
- **Primary Hover:** #4f48a5
- **Secondary:** #6c757d (Gray)
- **Success:** #28a745 (Green)
- **Warning:** #ffc107 (Yellow)
- **Danger:** #dc3545 (Red)
- **Info:** #17a2b8 (Cyan)
- **Background:** #ffffff (White)
- **Sidebar:** #0e0e23 (Dark Blue/Black)
- **Active Link BG:** #eaedf7 (Light Purple)
- **Table Row Alt:** #f3f6f6 (Light Gray)
- **View Button:** #f77428ab (Orange)
- **Report Button:** #403994 (Dark Purple)

### **Typography**

- **Font Family:** "Segoe UI", Tahoma, Geneva, Verdana, sans-serif
- **Headings:** 22-30px, bold
- **Body:** 14-16px, regular
- **Small Text:** 12-14px
- **Icons:** Remix Icons (ri-*)

### **Spacing**

- **Page Padding:** 20px
- **Card Padding:** 30px
- **Form Field Margin:** 16px (mb-3)
- **Button Padding:** 12px 24px
- **Table Cell Padding:** 12px 16px

### **Border Radius**

- **Cards:** 10px
- **Buttons:** 4-8px
- **Inputs:** 4px
- **Modals:** 10px

### **Shadows**

- **Cards:** 0 4px 12px rgba(0, 0, 0, 0.05)
- **Navbar:** 0 2px 10px rgba(0, 0, 0, 0.1)
- **Hover:** 0 10px 20px rgba(0, 0, 0, 0.1)

### **Icons**

- **Library:** Remix Icons
- **Size:** 14-24px
- **Color:** Inherits from parent or specific color

---

## Additional Notes for Figma Design

1. **Responsive Breakpoints:**
   - Mobile: < 768px
   - Tablet: 768px - 1027px
   - Desktop: > 1027px
   - Large Desktop: > 1361px

2. **Component Reusability:**
   - Create reusable components for:
     - Buttons (Primary, Secondary, Danger, Success)
     - Form inputs (Text, Email, Password, Date, File, Select)
     - Cards (Item cards, Summary cards)
     - Tables (with responsive card variant)
     - Modals (with header, body, footer)
     - Pagination
     - Status badges

3. **Prototyping:**
   - Set up interactions for:
     - Navigation (sidebar, top bar)
     - Modal open/close
     - Form submission
     - Button states (hover, active, disabled)
     - Pagination clicks
     - Search/filter interactions

4. **States to Design:**
   - Default
   - Hover
   - Active/Selected
   - Disabled
   - Loading
   - Error
   - Success
   - Empty

5. **Accessibility:**
   - Ensure sufficient color contrast
   - Include focus states for keyboard navigation
   - Add alt text for images
   - Use semantic HTML structure

---

**End of Document**

