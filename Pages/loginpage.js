export class Loginpage 
{
 constructor(page)
 {  this.page = page
    this.url = 'http://localhost/orangehrm/web/index.php/auth/login'
    this.usernameTF=page.getByRole("textbox",{name:"username"})
    this.passwordTF=page.getByRole("textbox",{name:"password"})
    this.loginBtn=page.getByRole("button",{name:" Login "})
    this.forgotpasswordlink=page.locator('text="Forgot your password? "')
    this.failurealert=page.locator('text="Invalid credentials"')
 }

 async openURL() 
  {
    await this.page.goto(this.url)
  }

async clickforgotpassword()
{
    await this.forgotpasswordlink.click()
}


async login(username,password)
{
     await this.usernameTF.fill(username)
     await this.passwordTF.fill(password)
     await this.loginBtn.click()
}


}
