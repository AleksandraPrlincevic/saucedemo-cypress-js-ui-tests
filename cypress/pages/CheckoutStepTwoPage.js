import HeaderComponent from "./HeaderComponent";
export default class CheckoutStepTwoPage {
    constructor(){
        this.header = new HeaderComponent();
    }
    getHeader(){
        return this.header;
    }
    get finishButton(){
        return cy.get('#finish')
    }
    get selectedItem(){
        return cy.get('.cart_item_label')
    }
    get totalPrice(){
        return cy.get('[data-test="total-label"]')
    }
}