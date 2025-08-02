# Web Application Test Cases: E-commerce Website

## Test Case 1: User Registration with Valid Data

**Test Case ID:** TC_REG_001  
**Module:** User Registration  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User is on the registration page
- User has a valid email address

**Test Steps:**
1. Navigate to the registration page
2. Enter valid first name (e.g., "John")
3. Enter valid last name (e.g., "Doe")
4. Enter valid email address (e.g., "john.doe@example.com")
5. Enter valid password (e.g., "Password123!")
6. Confirm password by re-entering the same password
7. Check the "I agree to Terms and Conditions" checkbox
8. Click the "Register" button

**Expected Result:**
- User account is created successfully
- Success message "Registration successful! Please check your email for verification" is displayed
- User is redirected to the login page or dashboard
- Verification email is sent to the provided email address

**Test Data:**
- First Name: John
- Last Name: Doe
- Email: john.doe@example.com
- Password: Password123!

---

## Test Case 2: User Login with Invalid Credentials

**Test Case ID:** TC_LOGIN_002  
**Module:** User Login  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User is on the login page
- User has a registered account

**Test Steps:**
1. Navigate to the login page
2. Enter valid email address (e.g., "john.doe@example.com")
3. Enter invalid password (e.g., "wrongpassword")
4. Click the "Login" button

**Expected Result:**
- Login attempt fails
- Error message "Invalid email or password" is displayed
- User remains on the login page
- Login form is cleared or password field is cleared

**Test Data:**
- Email: john.doe@example.com
- Password: wrongpassword

---

## Test Case 3: Product Search with Valid Keywords

**Test Case ID:** TC_SEARCH_001  
**Module:** Product Search  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User is on the homepage or any page with search functionality
- Products are available in the database

**Test Steps:**
1. Locate the search bar on the page
2. Enter valid product keyword (e.g., "laptop")
3. Click the search button or press Enter

**Expected Result:**
- Search results page is displayed
- Relevant products containing the keyword "laptop" are shown
- Search results include product images, names, prices, and ratings
- Number of search results is displayed (e.g., "Showing 15 results for 'laptop'")
- Products are sorted by relevance or default sorting criteria

**Test Data:**
- Search Keyword: laptop

---

## Test Case 4: Add Product to Cart

**Test Case ID:** TC_CART_001  
**Module:** Shopping Cart  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User is on a product details page
- Product is available and in stock

**Test Steps:**
1. Navigate to a product details page
2. Select product options if available (size, color, etc.)
3. Set quantity to 2
4. Click "Add to Cart" button

**Expected Result:**
- Product is added to the shopping cart
- Cart icon/counter is updated to show the number of items
- Success message "Product added to cart" is displayed
- User can continue shopping or proceed to cart

**Test Data:**
- Product: Sample Laptop
- Quantity: 2

---

## Test Case 5: Checkout Process for Guest User

**Test Case ID:** TC_CHECKOUT_001  
**Module:** Checkout  
**Priority:** High  
**Severity:** Critical  

**Preconditions:**
- User has items in the shopping cart
- User is not logged in (guest checkout)

**Test Steps:**
1. Navigate to the shopping cart page
2. Review items in the cart
3. Click "Proceed to Checkout" button
4. Select "Checkout as Guest" option
5. Fill in shipping information:
   - First Name: Jane
   - Last Name: Smith
   - Email: jane.smith@example.com
   - Phone: +1234567890
   - Address: 123 Main St
   - City: New York
   - State: NY
   - ZIP Code: 10001
6. Select shipping method (e.g., Standard Shipping)
7. Fill in billing information (same as shipping)
8. Select payment method (Credit Card)
9. Enter payment details (use test card number)
10. Review order summary
11. Click "Place Order" button

**Expected Result:**
- Order is processed successfully
- Order confirmation page is displayed with order number
- Confirmation email is sent to the provided email address
- Order appears in the system for processing

**Test Data:**
- Guest Email: jane.smith@example.com
- Shipping Address: 123 Main St, New York, NY 10001
- Payment: Test Credit Card

---

## Test Case 6: Responsive Design - Mobile View

**Test Case ID:** TC_RESPONSIVE_001  
**Module:** Responsive Design  
**Priority:** Medium  
**Severity:** Major  

**Preconditions:**
- Website is accessible
- Browser developer tools are available or physical mobile device

**Test Steps:**
1. Open the website in a desktop browser
2. Open browser developer tools (F12)
3. Toggle device toolbar to simulate mobile view
4. Select iPhone 12 Pro or similar mobile device simulation
5. Navigate through key pages:
   - Homepage
   - Product listing page
   - Product details page
   - Shopping cart
   - Checkout page

**Expected Result:**
- All pages display correctly on mobile screen size
- Navigation menu adapts to mobile (hamburger menu)
- Text is readable without horizontal scrolling
- Buttons and links are easily clickable (appropriate touch targets)
- Images scale appropriately
- Forms are usable on mobile devices
- No content is cut off or overlapping

---

## Test Case 7: Cross-Browser Compatibility - Firefox

**Test Case ID:** TC_BROWSER_001  
**Module:** Cross-Browser Compatibility  
**Priority:** Medium  
**Severity:** Major  

**Preconditions:**
- Mozilla Firefox browser is installed and updated
- Website is accessible

**Test Steps:**
1. Open Mozilla Firefox browser
2. Navigate to the website homepage
3. Perform key user flows:
   - User registration
   - User login
   - Product search
   - Add product to cart
   - Checkout process
4. Verify visual elements and layout
5. Test interactive elements (buttons, forms, dropdowns)

**Expected Result:**
- Website functions identically to Chrome browser
- All visual elements display correctly
- No JavaScript errors in browser console
- All interactive elements work as expected
- Page load times are acceptable
- No layout issues or broken elements


