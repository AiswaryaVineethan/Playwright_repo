Feature:Login functionality
@Validation
Scenario: Valid login
Given user is on login page
When user enters valid username and password
Then user should see Inventory page

Scenario:Invalid login
Given user is on login page
When user enters wrong username "standard_user1" and password "secret_sauce1"
Then user should see error message
