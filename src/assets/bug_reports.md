# Sample Bug Reports

## Bug Report 1: Login Button Unresponsive on Mobile Safari

**Bug ID:** BUG-2025-001  
**Date Reported:** January 15, 2025  
**Reported By:** Mohamed Boussad  
**Assigned To:** Development Team  
**Status:** Open  
**Priority:** High  
**Severity:** Major  

**Environment:**
- Device: iPhone 13 Pro
- OS: iOS 17.2
- Browser: Safari 17.2
- Application: E-commerce Website
- Build Version: v2.1.3

**Summary:**
Login button becomes unresponsive after entering credentials on mobile Safari browser, preventing users from logging into their accounts.

**Description:**
When users attempt to log in using the mobile Safari browser on iOS devices, the login button does not respond to touch events after entering valid credentials. The button appears to be clickable (no visual indication of being disabled), but tapping it does not trigger the login process. This issue prevents users from accessing their accounts on mobile Safari.

**Steps to Reproduce:**
1. Open Safari browser on iPhone 13 Pro
2. Navigate to www.example-ecommerce.com
3. Tap on "Login" link in the top navigation
4. Enter valid email address: "testuser@example.com"
5. Enter valid password: "TestPassword123!"
6. Tap the "Login" button
7. Observe that nothing happens

**Expected Result:**
- User should be successfully logged in
- Dashboard or home page should be displayed
- Success message should appear

**Actual Result:**
- Login button does not respond to touch
- User remains on the login page
- No error message is displayed
- No network requests are made (verified in Safari Developer Tools)

**Attachments:**
- Screenshot: login_button_issue.png
- Screen recording: login_issue_safari.mp4
- Console logs: safari_console_errors.txt

**Additional Information:**
- Issue is specific to mobile Safari on iOS
- Works correctly on Chrome mobile browser
- Works correctly on desktop Safari
- JavaScript console shows no errors
- Button has proper CSS styling and appears normal

**Workaround:**
Users can access the site using Chrome mobile browser as an alternative.

---

## Bug Report 2: Incorrect Total Calculation in Shopping Cart

**Bug ID:** BUG-2025-002  
**Date Reported:** January 16, 2025  
**Reported By:** Mohamed Boussad  
**Assigned To:** Backend Development Team  
**Status:** Fixed  
**Priority:** High  
**Severity:** Critical  

**Environment:**
- Platform: Web Application
- Browser: Google Chrome 120.0.6099.109
- OS: Windows 11
- Application: E-commerce Website
- Build Version: v2.1.3

**Summary:**
Shopping cart displays incorrect total amount when multiple items with different quantities are added, leading to potential revenue loss and customer confusion.

**Description:**
The shopping cart calculates an incorrect total when users add multiple items with quantities greater than 1. The issue appears to be related to the tax calculation logic, where tax is being applied to individual item prices rather than the subtotal of each line item.

**Steps to Reproduce:**
1. Navigate to the e-commerce website
2. Add "Wireless Headphones" ($99.99) with quantity 2 to cart
3. Add "Phone Case" ($19.99) with quantity 3 to cart
4. Navigate to shopping cart page
5. Observe the total calculation

**Expected Result:**
- Wireless Headphones: $99.99 × 2 = $199.98
- Phone Case: $19.99 × 3 = $59.97
- Subtotal: $259.95
- Tax (8.5%): $22.10
- **Total: $282.05**

**Actual Result:**
- Wireless Headphones: $99.99 × 2 = $199.98
- Phone Case: $19.99 × 3 = $59.97
- Subtotal: $259.95
- Tax (8.5%): $30.19 (incorrect)
- **Total: $290.14** (incorrect)

**Root Cause Analysis:**
Tax calculation appears to be: (($99.99 × 8.5%) × 2) + (($19.99 × 8.5%) × 3) = $30.19
Instead of: ($199.98 + $59.97) × 8.5% = $22.10

**Impact:**
- Customers are overcharged by $8.09 in this example
- Potential legal and compliance issues
- Customer trust and satisfaction impact
- Revenue reporting inaccuracies

**Attachments:**
- Screenshot: cart_calculation_error.png
- Network request/response: cart_api_response.json

**Additional Testing:**
- Verified issue occurs with different product combinations
- Issue persists across different browsers
- Problem exists for both logged-in and guest users

**Resolution:**
Fixed in build v2.1.4 - Tax calculation logic updated to apply tax to line item subtotals rather than individual item prices.

---

## Bug Report 3: App Crashes When Switching to Background During Transfer

**Bug ID:** BUG-2025-003  
**Date Reported:** January 18, 2025  
**Reported By:** Mohamed Boussad  
**Assigned To:** Mobile Development Team  
**Status:** In Progress  
**Priority:** High  
**Severity:** Critical  

**Environment:**
- Device: Samsung Galaxy S22
- OS: Android 13
- Application: Banking Mobile App
- App Version: 3.2.1
- Build Number: 20250115.1

**Summary:**
Banking mobile application crashes when user switches to background (home button or recent apps) during an active fund transfer process.

**Description:**
When users initiate a fund transfer and switch the app to background before completing the transaction, the application crashes and restarts. This results in loss of transaction data and potential confusion about whether the transfer was processed.

**Steps to Reproduce:**
1. Launch Banking mobile app
2. Log in with valid credentials
3. Navigate to "Transfer Funds" section
4. Select source account: Checking ****1234
5. Select destination account: Savings ****5678
6. Enter transfer amount: $500.00
7. Fill in memo: "Test transfer"
8. Tap "Review Transfer" button
9. On the review screen, press the home button to switch to background
10. Wait 5 seconds
11. Return to the banking app

**Expected Result:**
- App should resume from the review screen
- Transfer details should be preserved
- User can complete or cancel the transfer
- No data loss should occur

**Actual Result:**
- App crashes immediately when returning from background
- App restarts and shows login screen
- All transfer data is lost
- User must start the transfer process again

**Device Logs:**
```
01-18 14:32:15.123 E/AndroidRuntime(12345): FATAL EXCEPTION: main
01-18 14:32:15.123 E/AndroidRuntime(12345): Process: com.bank.mobileapp, PID: 12345
01-18 14:32:15.123 E/AndroidRuntime(12345): java.lang.NullPointerException: Attempt to invoke virtual method 'void com.bank.TransferActivity.saveState()' on a null object reference
```

**Impact:**
- Poor user experience
- Potential customer complaints
- Loss of user trust in app stability
- Increased support calls

**Frequency:**
- Reproducible 100% of the time
- Affects all Android devices tested
- Issue specific to transfer flow

**Attachments:**
- Crash logs: android_crash_log.txt
- Screen recording: transfer_crash_demo.mp4
- Device specifications: galaxy_s22_specs.txt

**Suggested Fix:**
Implement proper state management in TransferActivity to handle background/foreground transitions and save transfer data to prevent loss.

---

## Bug Report 4: Search Results Not Displaying on Tablet Landscape Mode

**Bug ID:** BUG-2025-004  
**Date Reported:** January 20, 2025  
**Reported By:** Mohamed Boussad  
**Assigned To:** Frontend Development Team  
**Status:** Open  
**Priority:** Medium  
**Severity:** Major  

**Environment:**
- Device: iPad Air (5th generation)
- OS: iPadOS 17.2
- Browser: Safari
- Application: E-commerce Website
- Screen Resolution: 2360 × 1640 (landscape)

**Summary:**
Product search results are not displayed when using tablet in landscape orientation, showing only a blank results area despite successful search execution.

**Description:**
When users perform a product search on tablet devices in landscape orientation, the search executes successfully (loading indicator appears), but the results area remains blank. The same search works correctly in portrait mode and on desktop browsers.

**Steps to Reproduce:**
1. Open Safari on iPad Air
2. Navigate to www.example-ecommerce.com
3. Rotate device to landscape orientation
4. Enter "laptop" in the search bar
5. Tap search button or press enter
6. Observe the search results area

**Expected Result:**
- Search results should display in a grid layout
- Products should show images, names, prices, and ratings
- Results should be properly formatted for landscape view
- Pagination should be visible if applicable

**Actual Result:**
- Search results area is completely blank
- No products are displayed
- No error message is shown
- Page header and footer display correctly
- Search term appears in the search bar

**Technical Details:**
- Network requests are successful (verified in developer tools)
- API returns correct product data
- Issue appears to be CSS/layout related
- JavaScript console shows no errors

**Browser Developer Tools Analysis:**
- Search API call returns 200 status with product data
- DOM elements for products are created but not visible
- CSS media query for landscape tablet may be missing
- Container height appears to be 0px in landscape mode

**Workaround:**
Users can rotate device to portrait mode to view search results, then rotate back to landscape for browsing.

**Additional Testing:**
- Issue confirmed on iPad Pro 12.9"
- Issue confirmed on Samsung Galaxy Tab S8
- Works correctly on smaller tablets (iPad Mini)
- Desktop responsive mode simulation works correctly

**Attachments:**
- Screenshot: blank_search_landscape.png
- Developer tools screenshot: dom_inspection.png
- CSS computed styles: landscape_css_analysis.txt

---

## Bug Report 5: Push Notification Not Received for Low Balance Alert

**Bug ID:** BUG-2025-005  
**Date Reported:** January 22, 2025  
**Reported By:** Mohamed Boussad  
**Assigned To:** Backend/Mobile Team  
**Status:** Under Investigation  
**Priority:** Medium  
**Severity:** Major  

**Environment:**
- Device: iPhone 14 Pro
- OS: iOS 17.2
- Application: Banking Mobile App
- App Version: 3.2.1
- Notification Settings: Enabled for all alerts

**Summary:**
Low balance push notifications are not being received when account balance falls below the user-configured threshold of $100.

**Description:**
Users have configured low balance alerts to trigger when their checking account balance falls below $100. Despite the balance dropping below this threshold, no push notification is sent to the mobile device. Email notifications for the same alert are working correctly.

**Steps to Reproduce:**
1. Launch Banking mobile app
2. Navigate to Settings > Notifications
3. Verify "Low Balance Alerts" is enabled
4. Set threshold to $100 for Checking Account ****1234
5. Ensure push notifications are enabled in iOS Settings
6. Perform transactions to bring balance below $100
7. Current balance: $85.50 (confirmed in app and online banking)
8. Wait for notification (tested over 24 hours)

**Expected Result:**
- Push notification should be received immediately when balance drops below $100
- Notification should include account type and current balance
- Notification should deep-link to account details when tapped

**Actual Result:**
- No push notification received
- Email notification was received correctly
- In-app notification center shows the alert
- Balance threshold trigger appears to be working for other channels

**Verification Steps:**
- Confirmed push notifications work for other alerts (login notifications received)
- Verified notification permissions are granted in iOS Settings
- Tested with different threshold amounts ($50, $200) - same issue
- Confirmed issue on multiple devices and user accounts

**Impact:**
- Users may overdraw accounts without timely notification
- Reduced effectiveness of balance monitoring feature
- Potential customer dissatisfaction

**Additional Information:**
- Email notifications working correctly suggests backend logic is functioning
- Issue appears to be specific to push notification delivery
- Other push notifications (login alerts, transfer confirmations) work normally
- Server logs show notification was queued for delivery

**Attachments:**
- App notification settings screenshot: notification_settings.png
- iOS notification permissions: ios_permissions.png
- Email notification received: email_alert.png
- Server logs: push_notification_logs.txt

**Next Steps:**
- Check push notification service configuration
- Verify notification payload format for low balance alerts
- Test with different devices and OS versions

