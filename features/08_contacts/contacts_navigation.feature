Feature: SuiteCRM 8 Contacts Navigation
  As a SuiteCRM user
  I want to navigate to the Contacts module
  So that I can view customer contacts

  Scenario: User logs in and navigates to the Contacts module
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Contacts module
    Then the user should see the Contacts list page