Feature: SuiteCRM 8 Accounts Navigation
  As a SuiteCRM user
  I want to navigate to the Accounts module
  So that I can view customer organizations

  Scenario: User logs in and navigates to the Accounts module
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Accounts module
    Then the user should see the Accounts list page