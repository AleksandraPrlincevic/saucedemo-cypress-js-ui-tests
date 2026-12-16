export default class NavigationMenuComponent {

    get allItems(){
        return cy.get('#inventory_sidebar_link')
    }
    get about(){
        return cy.get('#about_sidebar_link')
    }
    get logout(){
        return cy.get('#logout_sidebar_link')
    }
    get resetAppState() {
        return cy.get('#reset_sidebar_link')
    }
    get closeMenuButton(){
        return cy.get('#react-burger-cross-btn')
    }

    clickLogout(){
        this.logout.click();
    }
    clickCloseMenuButton(){
        this.closeMenuButton.click()
    }
}