Feature: SuiteCRM 8 Accounts Create
  As a SuiteCRM user
  I want to create an Account using test data
  So that I can track customer organizations accurately

  Scenario: User creates an Account using test data
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Accounts module
    When the user creates an Account from test data
    Then the user should see the created Account in the list