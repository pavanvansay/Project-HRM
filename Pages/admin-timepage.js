export class Timepage
{
    constructor(page)
    {
      this.page=page
      this.empnametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Employee Name"}).getByPlaceholder("Type for hints...")
      this.viewtheuser=page.getByRole("row",{name:username}).getByRole("button")
      this.viewemp=page.getByRole("row",{name:username}).getByRole("button",{name:" View "})
      this.editbtn=page.getByRole("button",{name:" Edit "})

    }
}