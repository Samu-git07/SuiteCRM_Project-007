Feature: SuiteCRM 8 Cases Navigation

  Scenario: User navigates to the Cases module
    Given the user opens the SuiteCRM login page
    When the user logs in with valid credentials
    When the user navigates to the Cases module
    Then the user should see the Cases list page