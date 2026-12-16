import HeaderComponent from "./HeaderComponent";

export default class CheckoutStepTwoPage {
    constructor(){
        this.header = new HeaderComponent();
    }

    get finishButton(){
        return cy.get('#finish')
    }
    get selectedItem(){
        return cy.get('.cart_item_label')
    }
    get itemsPrice(){
        return cy.get('[data-test ="subtotal-label"]')
    }
    get totalPrice(){
        return cy.get('[data-test="total-label"]')
    }
}