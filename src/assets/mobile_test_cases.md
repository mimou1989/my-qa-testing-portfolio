# Mobile Application Test Cases: Banking Mobile App

## Test Case 1: User Login with Valid Credentials

**Test Case ID:** TC_MOB_LOGIN_001  
**Module:** User Authentication  
**Platform:** iOS/Android  
**Priority:** High  
**Severity:** Critical  

**Preconditions:**
- Banking app is installed on the device
- User has a valid account with username and password
- Device has internet connectivity

**Test Steps:**
1. Launch the Banking mobile application
2. Verify the login screen is displayed
3. Enter valid username in the username field
4. Enter valid password in the password field
5. Tap the "Login" button

**Expected Result:**
- User is successfully authenticated
- Dashboard/Home screen is displayed
- User's account information is visible
- Navigation menu is accessible
- Session is established securely

**Test Data:**
- Username: testuser@bank.com
- Password: SecurePass123!

**Device Specific Notes:**
- Test on both portrait and landscape orientations
- Verify keyboard behavior and input field focus

---

## Test Case 2: Biometric Authentication (Fingerprint/Face ID)

**Test Case ID:** TC_MOB_BIOMETRIC_001  
**Module:** Biometric Authentication  
**Platform:** iOS/Android  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User has previously logged in and enabled biometric authentication
- Device supports and has configured fingerprint/Face ID
- App is closed or in background

**Test Steps:**
1. Launch the Banking mobile application
2. Verify biometric authentication prompt is displayed
3. Use registered fingerprint or Face ID to authenticate
4. Observe the authentication result

**Expected Result:**
- Biometric authentication prompt appears immediately
- Successful biometric authentication logs user into the app
- Dashboard is displayed without requiring username/password
- Authentication is completed within 2-3 seconds

**Alternative Flow:**
- If biometric authentication fails, fallback to username/password login should be available

---

## Test Case 3: Account Balance Inquiry

**Test Case ID:** TC_MOB_BALANCE_001  
**Module:** Account Management  
**Platform:** iOS/Android  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User is logged into the application
- User has at least one active account

**Test Steps:**
1. Navigate to the Dashboard/Home screen
2. Locate the account balance section
3. Verify current balance is displayed
4. Tap on "View Details" or account name
5. Verify detailed account information is shown

**Expected Result:**
- Current account balance is displayed prominently
- Balance is formatted correctly with currency symbol
- Account type and account number (masked) are visible
- Available balance and current balance are differentiated if applicable
- Last updated timestamp is shown

**Test Data:**
- Account: Checking Account ****1234
- Expected Balance: $2,500.00

---

## Test Case 4: Fund Transfer Between Own Accounts

**Test Case ID:** TC_MOB_TRANSFER_001  
**Module:** Fund Transfer  
**Platform:** iOS/Android  
**Priority:** High  
**Severity:** Critical  

**Preconditions:**
- User is logged into the application
- User has multiple accounts (e.g., Checking and Savings)
- Sufficient balance in source account

**Test Steps:**
1. Navigate to "Transfer" or "Send Money" section
2. Select "Between My Accounts" option
3. Choose source account (Checking Account)
4. Choose destination account (Savings Account)
5. Enter transfer amount ($100.00)
6. Add optional memo/description
7. Review transfer details
8. Confirm the transfer
9. Enter authentication (PIN/Password if required)
10. Submit the transfer

**Expected Result:**
- Transfer is processed successfully
- Confirmation screen with transaction ID is displayed
- Source account balance is debited
- Destination account balance is credited
- Transaction appears in transaction history
- Confirmation notification/email is sent

**Test Data:**
- From Account: Checking ****1234
- To Account: Savings ****5678
- Amount: $100.00
- Memo: "Monthly savings transfer"

---

## Test Case 5: Bill Payment Functionality

**Test Case ID:** TC_MOB_BILLPAY_001  
**Module:** Bill Payment  
**Platform:** iOS/Android  
**Priority:** High  
**Severity:** Major  

**Preconditions:**
- User is logged into the application
- User has sufficient balance in account
- Payee is already added to the system

**Test Steps:**
1. Navigate to "Pay Bills" or "Bill Payment" section
2. Select existing payee (e.g., "Electric Company")
3. Enter payment amount ($75.50)
4. Select payment date (today or future date)
5. Choose source account for payment
6. Add memo/reference number if applicable
7. Review payment details
8. Confirm the payment
9. Authenticate if required
10. Submit the payment

**Expected Result:**
- Payment is scheduled/processed successfully
- Confirmation screen with reference number is displayed
- Account balance is updated (for immediate payments)
- Payment appears in scheduled payments (for future payments)
- Confirmation notification is sent
- Payee receives payment on scheduled date

**Test Data:**
- Payee: Electric Company
- Amount: $75.50
- Payment Date: Today
- Account: Checking ****1234

---

## Test Case 6: Transaction History with Filtering

**Test Case ID:** TC_MOB_HISTORY_001  
**Module:** Transaction History  
**Platform:** iOS/Android  
**Priority:** Medium  
**Severity:** Major  

**Preconditions:**
- User is logged into the application
- Account has transaction history

**Test Steps:**
1. Navigate to "Transaction History" or "Account Activity"
2. Select account to view transactions
3. Verify default transaction list is displayed
4. Apply date filter (Last 30 days)
5. Apply transaction type filter (Debits only)
6. Tap on a specific transaction to view details
7. Verify transaction details are displayed

**Expected Result:**
- Transaction list displays recent transactions by default
- Transactions show date, description, amount, and balance
- Filtering works correctly and updates the list
- Transaction details include complete information
- List supports scrolling for older transactions
- Search functionality works if available

---

## Test Case 7: App Behavior During Phone Call Interruption

**Test Case ID:** TC_MOB_INTERRUPT_001  
**Module:** Interruption Handling  
**Platform:** iOS/Android  
**Priority:** Medium  
**Severity:** Major  

**Preconditions:**
- User is logged into the banking application
- User is in the middle of a transaction (e.g., fund transfer)
- Device can receive phone calls

**Test Steps:**
1. Start a fund transfer process
2. Fill in transfer details but don't submit
3. Simulate incoming phone call (or receive actual call)
4. Answer the phone call
5. Complete the phone call and hang up
6. Return to the banking application
7. Verify the application state

**Expected Result:**
- App gracefully handles the interruption
- User session remains active (within session timeout)
- Previously entered data is preserved
- User can continue the transaction from where they left off
- No data loss occurs
- App doesn't crash or become unresponsive

---

## Test Case 8: Network Connectivity Loss and Recovery

**Test Case ID:** TC_MOB_NETWORK_001  
**Module:** Network Handling  
**Platform:** iOS/Android  
**Priority:** Medium  
**Severity:** Major  

**Preconditions:**
- User is logged into the application
- Device has active internet connection

**Test Steps:**
1. Navigate to account balance or transaction history
2. Turn off Wi-Fi and mobile data (airplane mode)
3. Try to refresh account information
4. Observe app behavior and error messages
5. Turn on internet connectivity
6. Try to refresh account information again
7. Verify data loads correctly

**Expected Result:**
- App displays appropriate error message when offline
- "No internet connection" or similar message is shown
- App doesn't crash when network is unavailable
- Previously loaded data remains visible (cached)
- When connectivity is restored, app automatically retries
- Fresh data loads successfully after reconnection
- User is notified when connection is restored

---

## Test Case 9: App Installation and First Launch

**Test Case ID:** TC_MOB_INSTALL_001  
**Module:** Installation  
**Platform:** iOS/Android  
**Priority:** Medium  
**Severity:** Major  

**Preconditions:**
- Device meets minimum system requirements
- Sufficient storage space is available
- App is available in App Store/Google Play Store

**Test Steps:**
1. Search for the banking app in App Store/Google Play
2. Tap "Install" or "Get" button
3. Wait for installation to complete
4. Launch the app for the first time
5. Go through initial setup/onboarding screens
6. Verify app permissions requests
7. Complete initial setup

**Expected Result:**
- App downloads and installs successfully
- App icon appears on home screen
- First launch shows welcome/onboarding screens
- App requests necessary permissions (camera, location, etc.)
- Terms and conditions are presented
- User can proceed to login screen
- App size is within expected limits

---

## Test Case 10: Cross-Platform UI Consistency

**Test Case ID:** TC_MOB_UI_001  
**Module:** User Interface  
**Platform:** iOS vs Android  
**Priority:** Medium  
**Severity:** Minor  

**Preconditions:**
- Banking app is installed on both iOS and Android devices
- Same user account is used for testing

**Test Steps:**
1. Launch app on iOS device
2. Navigate through key screens (Dashboard, Transfer, Bill Pay)
3. Take screenshots of major screens
4. Launch app on Android device
5. Navigate through the same screens
6. Take screenshots of major screens
7. Compare UI elements, layout, and functionality

**Expected Result:**
- Core functionality is identical on both platforms
- UI follows platform-specific design guidelines (iOS Human Interface Guidelines, Android Material Design)
- Color scheme and branding are consistent
- Navigation patterns follow platform conventions
- Text and button sizes are appropriate for each platform
- Overall user experience is consistent across platforms

