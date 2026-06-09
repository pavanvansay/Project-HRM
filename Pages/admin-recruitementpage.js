import { expect } from "@playwright/test"

export class RecruitmentPage
{
    constructor(page)
    {   this.page=page
        this.vacanciesmenu=page.getByRole('listitem').filter({ hasText: 'Vacancies' })
        this.candidatemenu=page.getByRole('listitem').filter({ hasText: 'Candidates' })
        this.vacancynametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Vacancy Name"}).locator("input")
        this.jobtitledp=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Job Title"}).locator(".oxd-select-text-input",{hasText:"-- Select --"})
        this.managernametf=page.locator(".oxd-grid-item.oxd-grid-item--gutters",{hasText:"Hiring Manager"}).getByPlaceholder("Type for hints...")
        this.savebtn=page.locator(".oxd-form-actions").getByRole("button",{name:"Save"})
        this.addbtn=page.getByRole("button",{name:" Add "})
        this.searchbtn=page.getByRole("button",{name:" Search "})
        this.successtoast= page.locator(".oxd-toast-content--success")
        this.firstnametf=page.locator(".oxd-input-group.oxd-input-field-bottom-space").getByPlaceholder("First Name")
        this.lastnametf=page.getByPlaceholder("Last Name")
        this.emailtf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Email"}).locator("input")
        this.uploadresume=page.locator(".oxd-file-input")
        this.shortlistbtn=page.locator(".orangehrm-recruitment-actions").getByRole("button",{name:" Shortlist "})
        this.scheduleinterviewbtn=page.locator(".orangehrm-recruitment-actions").getByRole("button",{name:" Schedule Interview  "})
        this.interviewtitletf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Interview Title"}).locator("input")
        this.interviewertf=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Interviewer"}).locator("input")
        this.markinterviewpass=page.locator(".orangehrm-recruitment-actions").getByRole("button",{name:" Mark Interview Passed "})
        this.offerjobbtn=page.locator(".orangehrm-recruitment-actions").getByRole("button",{name:" Offer Job "})
        this.hirebtnbtn=page.locator(".orangehrm-recruitment-actions").getByRole("button",{name:" Hire "})



        this.vacancydp=page.locator(".oxd-input-group.oxd-input-field-bottom-space",{hasText:"Vacancy"}).locator(".oxd-select-text-input",{hasText:"-- Select --"})
    }

    async createvacancy(vacancyname,jobtitle,managername)
    {
        // await this.vacanciesmenu.click()
        // await this.page.waitForLoadState("load")
        // await this.addbtn.click()
        // await this.page.waitForLoadState('load')

        await this.vacancynametf.fill(vacancyname)
        //await this.page.getByRole("option", { name: vacancyname }).click()
        await this.jobtitledp.click()
        await this.page.getByRole("option", { name: jobtitle }).click()
        await this.managernametf.fill(managername)
        await this.page.getByRole("option", { name: managername }).click()
        await this.savebtn.click()
        // await this.page.waitForLoadState("load")
        // await this.vacanciesmenu.click()
    }


    async clickcandidatemenu()
    {
        await this.candidatemenu.click()
    }
   
    async addcandidate(firstname,lastname,email,path)
    {
       await this.addbtn.click()
       
       await this.firstnametf.fill(firstname)
       await this.lastnametf.fill(lastname)
       await this.emailtf.fill(email)
       await this.uploadresume.setInputFiles(path)
       await this.savebtn.click()
    }
    async clickhirebtn()
    {
        await this.hirebtn.click()
    }

    async clickshortlistbtn()
    {
        await this.shortlistbtn.click()
    }

    async clickofferjob()
    {
        await this.offerjobbtn.click()
    }

    async clicksavebtn()
    {
        await this.savebtn.click()
    }

    async clickscheduleinterviewbtn()
    {
        await this.scheduleinterviewbtn.click()
    }

    async scheduleinterview(interviewtitle,interviewer,date)
    {
        await this.interviewtitletf.fill(interviewtitle)
        await this.interviewertf.fill(interviewer)
        await this.page.getByRole("option", { name: interviewer }).click()
        await this.datetf.fill(date)
        await this.savebtn.click()
    }

    async clickmarkinterviewpass()
    {
        await this.markinterviewpass.click()
    }



}