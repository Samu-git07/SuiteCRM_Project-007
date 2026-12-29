Feature: SuiteCRM 8 Cases Create

  Scenario: User creates a Case using test data
    Given the user opens the SuiteCRM login page
    When the user logs in with valid credentials
    When the user navigates to the Cases module
    When the user creates a Case using valid test data
    Then the newly created Case should be visible