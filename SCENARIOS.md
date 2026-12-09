# Shared test scenarios

Every framework in this repository implements **exactly** these five scenarios,
with the same steps, the same test data and the same assertions, against
https://the-internet.herokuapp.com/.

| # | Scenario | Steps | Assertion |
| --- | --- | --- | --- |
| TC01 | Login with valid credentials | Open `/login`, enter `tomsmith` / `SuperSecretPassword!`, submit | Flash shows "You logged into a secure area!" and the URL contains `/secure` |
| TC02 | Login with invalid password | Open `/login`, enter `tomsmith` / `wrongpassword`, submit | Flash shows "Your password is invalid!" |
| TC03 | Add and remove element | Open `/add_remove_elements/`, click **Add Element**, then click the **Delete** button | Exactly one Delete button appears, then none remain |
| TC04 | Dropdown selection | Open `/dropdown`, select **Option 1**, then **Option 2** | Selected value is `1`, then `2` |
| TC05 | Dynamic loading | Open `/dynamic_loading/1`, click **Start**, wait for the hidden element | "Hello World!" becomes visible |

The login credentials are the site's public, documented demo credentials.
