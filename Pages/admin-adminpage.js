  export class Adminpage 
  {
    constructor(page)
    {
      this.page=page
      this.usernametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:/^Username$/}).locator("input")
      this.userroledp=page.locator('.oxd-input-group').filter({ hasText: 'User Role' }).locator('.oxd-select-text-input', { hasText: '-- Select --' })
      this.searchbtn=page.getByRole("button",{name:" Search "})
      this.addbtn=page.getByRole("button",{name:" Add "})
      this.passwordtf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:/^Password$/}).locator('input[type="password"]')
      this.confirmpasswordtf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:/^Confirm Password$/}).locator('input[type="password"]')
      this.statusdp=page.locator(".oxd-input-group").filter({hasText:"Status"}).locator('.oxd-select-text-input', { hasText: '-- Select --' })
      this.employeenametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:/^Employee Name$/}).getByPlaceholder("Type for hints...")
      this.savebtn=page.getByRole("button",{name:"Save"})
      this.successtoast= page.locator(".oxd-toast-content--success")
      this.yesbtn=page.getByRole("button",{name:" Yes, Delete "})
      this.jobmenu=page.locator(".oxd-topbar-body-nav-tab-item",{hasText:"Job"})
      this.jobtitletf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:/^Job Title$/}).locator("input")


    }


    async searchUser(username)
    {
        await this.usernametf.fill(username)
        await this.searchbtn.click()
    }

    async edituserstatus(username,status)
    {
        await this.usernametf.fill(username)
        await this.searchbtn.click()
        await this.page.getByRole("row",{name:username}).locator(".oxd-icon.bi-pencil-fill").click()
        await this.statusdp.click()
        await this.page.getByRole("option", { name:status}).click()
        await this.savebtn.click()
    }

     async deleteuser(username)
    {
        await this.usernametf.fill(username)
        await this.searchbtn.click()
        await this.page.getByRole("row",{name:username}).locator(".oxd-icon.bi-trash").click()
        await this.yesbtn.click()
        
    }

    async clickaddUser()
    {
     await this.addbtn.click()
    }
    
    async createUser(employeeName, username, password,usertype) 
    {
    await this.userroledp.click()
    await this.page.getByRole("option", { name:usertype }).click()

    await this.statusdp.click()
    await this.page.getByRole("option", { name: "Enabled" }).click()

    await this.employeenametf.fill(employeeName)

    await this.page.getByRole("option",{name:employeeName}).click()

    await this.usernametf.fill(username)

    await this.passwordtf.fill(password)

    await this.confirmpasswordtf.fill(password)

    await this.savebtn.click()
  }


  async addjobtitle(title)
  {
    await this.jobmenu.click()
    await this.page.getByRole("menuitem",{name:/^Job Titles$/}).click()
    await this.addbtn.click()
    await this.jobtitletf.fill(title)
    await this.savebtn.click()

  }


  }