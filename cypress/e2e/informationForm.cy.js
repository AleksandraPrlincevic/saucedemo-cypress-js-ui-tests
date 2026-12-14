import loginData from '../fixtures/LoginData.json';
import informationForm from '../fixtures/informationForm.json';
import HeaderComponent from "../pages/HeaderComponent";
import InventoryPage from "../pages/InventoryPage";
import CartPage from "../pages/CartPage";
import CheckoutStepOnePage from "../pages/CheckoutStepOnePage";
import CheckoutStepTwoPage from "../pages/CheckoutStepTwoPage";

const inventoryPage = new InventoryPage();
const headerComponent = new HeaderComponent;
const cartPage = new CartPage();
const checkoutStepOnePage = new CheckoutStepOnePage();
const checkoutStepTwoPage = new CheckoutStepTwoPage();
describe('SauceDemo Information form', ()=> {
    beforeEach(()=> {
        cy.visit('https://www.saucedemo.com/');
        cy.env(['PASSWORD']).then(({PASSWORD})=> {
            cy.login(loginData.validLogins.username, PASSWORD);

            inventoryPage.getRandomItemComponent()
                .then((item)=> {
                    item.clickAddToCartButton()
                })
        })

        headerComponent.clickCartIcon();
        cartPage.clickCheckoutButton();
    })
    it('Navigates to Checkout Overview after submitting valid information', ()=> {
        checkoutStepOnePage.firstNameField.type(informationForm.validInfo.firstName);
        checkoutStepOnePage.lastNameField.type(informationForm.validInfo.lastName);
        checkoutStepOnePage.zipCode.type(informationForm.validInfo.zipCode);
        checkoutStepOnePage.clickContinueButton();
        cy.url().should('eql', 'https://www.saucedemo.com/checkout-step-two.html');
        checkoutStepTwoPage.finishButton.should('be.visible');
        checkoutStepTwoPage.selectedItem.should('be.visible');
        checkoutStepTwoPage.totalPrice.should('be.visible');
    })
})
