import HeaderComponent from "../pages/HeaderComponent";
const headerComponent = new HeaderComponent();
import loginData from '../fixtures/LoginData.json';
import NavigationMenuComponent from "../pages/NavigationMenuComponent";
const navigationMenuComponent = new NavigationMenuComponent();
import LoginPage from "../pages/LoginPage";
const loginPage = new LoginPage();

describe('SauceDemo logout', ()=>{
    beforeEach(()=> {
        cy.visit('https://www.saucedemo.com/')
        cy.login(loginData.validLogins.username,
            loginData.validLogins.password)
    })
    it('User can logout', ()=> {
        headerComponent.clickBurgerMenu();
        navigationMenuComponent.clickLogout();
        cy.url().should('eql', 'https://www.saucedemo.com/')
        loginPage.loginButton.should('not.be.visible');
    })
})