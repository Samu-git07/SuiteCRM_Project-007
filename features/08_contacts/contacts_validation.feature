Feature: SuiteCRM 8 Contacts Validation
  As a SuiteCRM user
  I want to see validation when saving a Contact without a last name
  So that incomplete contact records are prevented

  Scenario: User sees validation when saving a Contact without a last name
    Given the user opens the SuiteCRM login page
    Given the user is logged in with valid credentials from environment variables
    When the user navigates to the Contacts module
    When the user attempts to save a Contact without a last name
    Then the user should see a Contact required field validation message