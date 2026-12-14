import loginData from '../fixtures/LoginData.json';
import NavigationMenuComponent from "../pages/NavigationMenuComponent";
const navigationMenuComponent = new NavigationMenuComponent();
import LoginPage from "../pages/LoginPage";
const loginPage = new LoginPage();
import InventoryPage from "../pages/InventoryPage";
const inventoryPage = new InventoryPage();

describe('SauceDemo logout', ()=>{
    beforeEach(()=> {
        cy.visit('https://www.saucedemo.com/')
        cy.env(['PASSWORD']).then(({PASSWORD}) => {
            cy.login(loginData.validLogins.username,
               PASSWORD)
        })
    })
    it('User can logout', ()=> {
        inventoryPage.header.clickBurgerMenu();
        navigationMenuComponent.clickLogout();
        cy.url().should('eql', 'https://www.saucedemo.com/')
        loginPage.loginButton.should('be.visible');
    })
})