
import {test,expect} from "@playwright/test"
import { Loginpage } from "../Pages/loginpage"
import { DashboardPage } from "../Pages/adminDashboardpage"
import { Adminpage } from "../Pages/admin-adminpage"
import { PIMpage } from "../Pages/admin-PIMpage"
import { Timepage } from "../Pages/admin-timepage"

import testdata from "../test-data/testdata.json"
import { RecruitmentPage } from "../Pages/admin-recruitementpage"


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

test("TC002-Create new user",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await expect(page).toHaveURL(/dashboard/)    

    await dashboardpage.clickAdminMenu()

    await adminpage.clickaddUser()

    await adminpage.createUser(testdata.essUser.employeeName,testdata.essUser.username,testdata.essUser.password,"ESS")

    await expect(adminpage.successtoast).toBeVisible()
 })

 test("TC003-Edit existing user",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await expect(page).toHaveURL(/dashboard/)
    
    await dashboardpage.clickAdminMenu()

    await adminpage.searchUser(testdata.username.user)

    await adminpage.edituserstatus(testdata.username.user,"Disabled")

    await expect(adminpage.successtoast).toBeVisible()
})
 

test("TC004-Delete existing user",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await expect(page).toHaveURL(/dashboard/)  
    
    await dashboardpage.clickAdminMenu()

    await adminpage.searchUser(testdata.username.user)

    await adminpage.deleteuser(testdata.username.user)
    
    await expect(adminpage.successtoast).toBeVisible()


})

test("TC005-Create ESS User and login",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await expect(page).toHaveURL(/dashboard/)

    await dashboardpage.clickAdminMenu()

    await adminpage.clickaddUser()

    await adminpage.createUser(testdata.essUser.employeeName,testdata.essUser.username,testdata.essUser.password,"ESS")

    await expect(adminpage.successtoast).toBeVisible()

    await dashboardpage.logout()

    await expect(page).toHaveURL(/login/)

    await loginpage.login(testdata.essUser.username,testdata.essUser.password)

    await expect(page).toHaveURL(/dashboard/)

    await expect(dashboardpage.timeAtWork).toBeVisible()
    await expect(dashboardpage.myActions).toBeVisible()
    await expect(dashboardpage.EmployeesonLeaveToday).toBeVisible()

})

test("TC006-Add new employee",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)
    const pimpage=new PIMpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await dashboardpage.clickPimMenu()

    await pimpage.clickAddbtn()

    await pimpage.createemployee(testdata.User.firstname,testdata.User.lastname,"./Profile pic/profile.jpg",testdata.User.ID)

    await expect(pimpage.successtoast).toBeVisible()

})

test("TC007-Modify employee",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)
    const pimpage=new PIMpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await dashboardpage.clickPimMenu()

    await pimpage.modifyemp(testdata.User.empname,testdata.User.ID,testdata.User.nationality,testdata.User.maritalstatus)

    await expect(pimpage.successtoast).toBeVisible()
  
})

test("TC008-Search employee",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)
    const pimpage=new PIMpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await dashboardpage.clickPimMenu()

    await pimpage.searchemploye(testdata.User.empname,testdata.User.ID)

   await expect(page.getByRole('row').filter({hasText: /1001.*Arjun.*Sharma/})).toBeVisible()
})


test("TC009-Add Job title",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    const adminpage = new Adminpage(page)

    await loginpage.openURL()

    await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

    await dashboardpage.clickAdminMenu()

    await adminpage.addjobtitle(testdata.title)

    await page.waitForURL(/viewJobTitleList/)

    await expect(page.getByRole("row",{name:testdata.title})).toBeVisible()
    

})


test("TC010-claim llifecycle",async({page})=>
{
    const loginpage=new Loginpage(page)
    const dashboardpage = new DashboardPage(page)
    

  

})

// test.only("TC010-Recruitment Lifecycle",async({page})=>
// {
//     const loginpage=new Loginpage(page)
//     const dashboardpage = new DashboardPage(page)
//     const recruitementpage=new RecruitmentPage(page)

//     await loginpage.openURL()

//     await loginpage.login(testdata.adminCreds.username,testdata.adminCreds.password)

//     await dashboardpage.clickRecruitmentMenu()

//     await page.waitForURL(/viewCandidates/)

//     await recruitementpage.vacanciesmenu.click()
//     await recruitementpage.page.waitForLoadState("load")

//     await recruitementpage.addbtn.click()
//     await recruitementpage.page.waitForLoadState('load')

//     await recruitementpage.createvacancy(testdata.vacancyname,testdata.title,testdata.essUser.employeeName)

//     await recruitementpage.page.waitForLoadState("domcontentloaded")


//    // await expect(page.getByRole('row',{name:"Software"})).toBeVisible()
   
//     await recruitementpage.clickcandidatemenu()

//     await expect(page).toHaveURL(/viewCandidates/)

//     await recruitementpage.addcandidate(testdata.candidatefirstname,testdata.candidatelastname,testdata.candidateemail,"Profile pic/Resume.txt.txt")

//     await recruitementpage.page.waitForLoadState("domcontentloaded")

//     await expect(page.getByText("Status: Application Initiated")).toBeVisible()

//     // await recruitementpage.clickshortlistbtn()

//     // await recruitementpage.clicksavebtn()

//     // await expect(page.getByText("Status: Shortlisted")).toBeVisible()

//     // await recruitementpage.clickscheduleinterviewbtn()

//     // await recruitementpage.scheduleinterview(testdata.interviewtitle,testdata.interviewer,testdata.date)

//     // await expect(page.getByText("Status: Interview Scheduled")).toBeVisible()

//     // await recruitementpage.clickmarkinterviewpass()
 
//     // await recruitementpage.clicksavebtn()

//     // await expect(page.getByText("Status: Interview Passed")).toBeVisible()

//     // await recruitementpage.clickofferjob()

//     // await recruitementpage.clicksavebtn()

//     // await expect(page.getByText("Status: Job Offered")).toBeVisible()

//     // await recruitementpage.clickhirebtn()

//     // await recruitementpage.clicksavebtn()

//     // await expect(page.getByText("Status: Hired")).toBeVisible()

// })


