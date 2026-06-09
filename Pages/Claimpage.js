export class Claimpage
{
 constructor(page)
 {
    this.page=page
    this.submitclaim=page.getByRole("button",{name:" Submit Claim "})
    this.eventdp=page.locator(".oxd-input-group").filter({hasText:"Event"}).locator('.oxd-select-text-input', { hasText: '-- Select --' })
    this.

 }

}