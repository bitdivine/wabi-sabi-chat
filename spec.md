# wabi sabi chat

## Summary
**Goal:** Make it obvious and easy for authenticated users to open profile settings and edit their username from anywhere they are in the authenticated UI, with robust input validation to ensure data quality.

**Planned changes:**
- Add a clearly visible profile entry point (e.g., a profile button in the top-right header) that only appears when the user is authenticated.
- Wire the profile entry point to open the existing `ProfileSettingsDialog` reliably as an in-place dialog (no separate page navigation).
- Ensure the profile entry point is present across relevant authenticated views (including the chat page) and that saving an updated username immediately reflects in the UI.
- Implement comprehensive input validation for username changes with real-time feedback and error prevention.

**User-visible outcome:** When logged in, users can always find a profile control, open profile settings to edit their pre-filled username with validation guidance, save it only when valid, and see the updated name reflected right away without logging out or reloading.

## Profile Name Validation Requirements
- **Length validation:** Username must be between 3 and 30 characters long
- **Character validation:** Only allow letters, digits, spaces, and common punctuation marks
- **Real-time feedback:** Show inline validation messages as the user types
- **Error messages:** Display clear, helpful error messages in English (e.g., "Name must be at least 3 characters", "Invalid characters in name")
- **Save button state:** Disable the save button when input is invalid
- **Toast notifications:** Show success messages when username is updated successfully, and error messages for failed attempts
- **Backend validation:** The backend must validate usernames before saving and reject invalid data
- **Visual consistency:** Maintain jungle-themed styling and overall application design consistency

## QR Code Implementation
- **Library-based generation:** Use a proper QR code generation library (such as `qrcode.react` or `qrcode-generator`) to replace the existing `DynamicQRCode` implementation
- **Target URL:** Generate QR code for the fixed URL `https://clean-gray-h9m-draft.dev.caffeine.xyz`
- **Visual specifications:** Render with white background and black foreground, without any overlays or decorative elements
- **Scannability:** Ensure the QR code passes standard scannability checks across major mobile QR readers
- **Styling:** Maintain sufficient padding and contrast against the jungle-themed background
- **Accessibility:** Include accessible alt text: "QR code linking to https://clean-gray-h9m-draft.dev.caffeine.xyz"
- **Location:** Display in both the top bar and homepage within the existing layout structure
- **Language:** App content in English
