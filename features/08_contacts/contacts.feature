Feature: SuiteCRM 8 Contacts Module
  As a SuiteCRM user
  I want to manage Contacts
  So that I can maintain accurate customer stakeholders

  Scenario: User logs in and navigates to the Contacts module
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Contacts module
    Then the user should see the Contacts list page
