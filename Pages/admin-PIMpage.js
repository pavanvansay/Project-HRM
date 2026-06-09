export class PIMpage
{
    constructor(page)
    {
        this.page=page
        this.addbtn=page.getByRole("button",{name:" Add "})
        this.firstnametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space").getByPlaceholder("First Name")
        this.lastnametf=page.getByPlaceholder("Last Name")
    
        this.uploadprofilepic=page.locator(".oxd-file-input")
        this.savebtn=page.locator(".oxd-form-actions").getByRole("button",{name:"Save"})

        this.employeelistmenu=page.locator(".oxd-topbar-body-nav-tab-item",{hasText:"Employee List"})

        this.empnametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Employee Name"}).getByPlaceholder("Type for hints...")
        this.empid=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Employee Id"}).locator("input")
        this.searchbtn=page.getByRole("button",{name:" Search "})
        this.nationalitytf=page.locator(".oxd-grid-item.oxd-grid-item--gutters",{hasText:"Nationality"}).locator('.oxd-select-text-input', { hasText: '-- Select --' })
        this.maritalstatus=page.locator(".oxd-grid-item.oxd-grid-item--gutters",{hasText:"Marital Status"}).locator('.oxd-select-text-input', { hasText: '-- Select --' })
        this.maleradio=page.locator(".oxd-radio-wrapper").getByText(/^Male$/)
        this.femaleradio=page.locator(".oxd-radio-wrapper").getByText(/^Female$/)
        this.successtoast= page.locator(".oxd-toast-content--success")


    }

    async clickAddbtn()
    {
        this.addbtn.click()
    }

    async createemployee(firstname,lastname,path,ID)
    {
      await  this.firstnametf.fill(firstname)
      await  this.lastnametf.fill(lastname)
      await  this.empid.fill(ID)
      await  this.uploadprofilepic.setInputFiles(path)
      await  this.savebtn.click()
    }

    async searchemploye(employeename,ID)
    {
      await this.empnametf.fill(employeename)
      await this.empid.fill(ID)
      await this.searchbtn.click()
    }
    
    async modifyemp(employeename,ID,nationality,maritalstatus)
    {
        await this.empnametf.fill(employeename)
        await this.empid.fill(ID)
        await this.searchbtn.click()
        await this.page.getByRole("row",{name:ID}).locator(".oxd-icon.bi-pencil-fill").click()
        await this.nationalitytf.click()
        await this.page.getByRole("option", { name: nationality }).click()
        await this.maritalstatus.click()
        await this.page.getByRole("option", { name: maritalstatus }).click()
        await this.maleradio.click()
        await this.savebtn.click()
    }
    


}