
import {test,expect} from "@playwright/test"
import { Loginpage } from "../Pages/loginpage"
import { DashboardPage } from "../Pages/adminDashboardpage"
import testdata from "../test-data/testdata.json"

test("TC001-Login as admin verify dashboard widgets",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboard = new DashboardPage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)
    
  await expect(page).toHaveURL(/dashboard/);    
  await expect(dashboard.timeAtWork).toBeVisible()
  await expect(dashboard.myActions).toBeVisible()
  await expect(dashboard.EmployeesonLeaveToday).toBeVisible()
  await expect(dashboard.EmployeeDistributionbySubUnit).toBeVisible()
  await expect(dashboard.EmployeeDistributionbyLocation).toBeVisible()


})