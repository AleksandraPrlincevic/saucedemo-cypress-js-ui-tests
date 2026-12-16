import NavigationMenuComponent from "./NavigationMenuComponent";

export default class HeaderComponent {
    constructor(){
        this.navigationMenu = new NavigationMenuComponent()
    }

    get cartIcon(){
        return cy.get('[data-test="shopping-cart-link"]')
    }
    get cartIconBadge(){
        return cy.get('[data-test="shopping-cart-badge"]')
    }
    get burgerMenu(){
        return cy.get('#react-burger-menu-btn')
    }
    clickCartIcon(){
        this.cartIcon.click();
    }
    clickBurgerMenu(){
        this.burgerMenu.click();
    }
}