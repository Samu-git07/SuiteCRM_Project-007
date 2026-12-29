Feature: SuiteCRM 8 Contacts Create
  As a SuiteCRM user
  I want to create a Contact using test data
  So that I can track customer contacts accurately

  Scenario: User creates a Contact using test data
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Contacts module
    When the user creates a Contact from test data
    Then the user should see the created Contact in the list