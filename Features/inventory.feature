Feature: Inventory Page
Scenario: Verify inventory items count inventory items for different users
Given User is on application login page
When User logs in with username "<username>" and password "<password>"
Then User should see "<result>"
And Inventory item count should be "<count>"

Examples:
    | username       | password      | result         | count |
    | standard_user  | secret_sauce  | inventory page | 6     |
    | problem_user   | secret_sauce  | inventory page | 6     |
    | locked_out_user| secret_sauce  | error message  | 0     |


