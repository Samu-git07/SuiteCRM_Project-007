Feature: SuiteCRM 8 Cases Validation

  Scenario: User sees validation when saving a Case without a subject
    Given the user opens the SuiteCRM login page
    When the user logs in with valid credentials
    When the user navigates to the Cases module
    When the user attempts to save an empty Case
    Then the user should see a required field validation message for the Case