export class DashboardPage
{
    constructor(page)
    {
        this.userprofile=page.locator(".oxd-userdropdown-tab")

        this.searchTF=page.getByPlaceholder("Search")

        this.adminmenu=page.locator('.oxd-main-menu-item', { hasText: 'Admin' })

        this.pimmenu=page.locator('.oxd-main-menu-item', { hasText: 'PIM' })

        this.leavemenu=page.locator('.oxd-main-menu-item', { hasText: 'Leave' })

        this.timemenu=page.locator('.oxd-main-menu-item', { hasText: 'Time' })

        this.recruitmentmenu=page.locator('.oxd-main-menu-item', { hasText: 'Recruitment' })

        this.infomenu=page.locator('.oxd-main-menu-item', { hasText: 'My Info' })

        this.claimmenu=page.locator('.oxd-main-menu-item', { hasText: 'Claim' })

        this.buzzmenu=page.locator('.oxd-main-menu-item', { hasText: 'Buzz' })

        this.timeAtWork = page.getByText("Time at Work")
        this.myActions = page.getByText("My Actions")
        this.quickLaunch = page.getByText("Quick Launch")
        this.EmployeesonLeaveToday = page.getByText("Employees on Leave Today")
        this.EmployeeDistributionbySubUnit = page.getByText("Employee Distribution by Sub Unit")
        this.EmployeeDistributionbyLocation = page.getByText("Employee Distribution by Location")

        this.userlogout=page.locator(".oxd-userdropdown-link",{hasText:"Logout"})

        
        
    }


    async clickAdminMenu() {
        await this.adminmenu.click();
    }

    async clickPimMenu() {
        await this.pimmenu.click();
    }


    async clickTimeMenu() {
        await this.timemenu.click();
    }

    async clickRecruitmentMenu() {
        await this.recruitmentmenu.click();
    }

    async clickinfoMenu() {
        await this.infomenu.click();
    }


    async clickclaimMenu() {
        await this.claimmenu.click();
    }

      async clickbuzzMenu() {
        await this.buzzmenu.click();
    }

    async search(text) {
        await this.searchTF.fill(text);
    }

    async logout() {
        await this.userprofile.click();
        await this.userlogout.click();
    }
    
}