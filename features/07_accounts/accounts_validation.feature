Feature: SuiteCRM 8 Accounts Validation
  As a SuiteCRM user
  I want to see validation when saving an Account without a name
  So that incomplete records are prevented

  Scenario: User sees validation when saving an Account without a name
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Accounts module
    When the user attempts to save an Account without a name
    Then the user should see an Account required field validation message