import HeaderComponent from "./HeaderComponent";

export default class checkoutStepOnePage {
    constructor() {
        this.header = new HeaderComponent();
}
   get firstNameField(){
        return cy.get('#first-name')
   }
   get lastNameField(){
        return cy.get('#last-name')
   }
   get zipCodeField(){
        return cy.get('#postal-code')
   }
   get continueButton(){
        return cy.get('#continue')
   }
   clickContinueButton(){
        this.continueButton.click()
   }
   fillInInfoForm(firstName, lastName, zipCode){
       this.firstNameField.type(firstName);
       this.lastNameField.type(lastName);
       this.zipCodeField.type(zipCode);
       this.clickContinueButton();
   }
}