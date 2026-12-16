import loginData from '../fixtures/LoginData.json';
import informationForm from '../fixtures/informationForm.json';
import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutStepOnePage from '../pages/CheckoutStepOnePage';
import CheckoutStepTwoPage from '../pages/CheckoutStepTwoPage';

const inventoryPage = new InventoryPage();
const cartPage = new CartPage();
const checkoutStepOnePage = new CheckoutStepOnePage();
const checkoutStepTwoPage = new CheckoutStepTwoPage();

describe ('Checkout Step Two - Overview & Price Calculation', ()=> {
    beforeEach(()=> {
        cy.visit('https://www.saucedemo.com');
        cy.env(['PASSWORD']).then(({PASSWORD})=> {
            cy.login(loginData.validLogins.username, PASSWORD);
        })
    })
    it('Calculates total of one selected items plus tax', ()=> {
        let itemPrice;
        inventoryPage.getRandomItemComponent().then((item)=> {
            itemPrice = item.inventoryItemPrice.text();
            item.clickAddToCartButton();
        })
        inventoryPage.header.clickCartIcon();
        cartPage.clickCheckoutButton();
        checkoutStepOnePage.fillInInfoForm(informationForm.validInfo.firstName, informationForm.validInfo.lastName,
            informationForm.validInfo.zipCode)
        cy.then(()=> {
            checkoutStepTwoPage.itemsPrice.should('include.text',itemPrice);
            const itemPriceNumber = Number(itemPrice.replace(/[^0-9.]/g, ''));
            const expectedTotalPrice = Number((itemPriceNumber*1.08).toFixed(2));
            checkoutStepTwoPage.totalPrice.invoke('text').then((text)=> {
               const itemsTotalPriceNumber = Number((text.replace(/[^0-9.]/g, '')));
               expect(itemsTotalPriceNumber).to.equal(expectedTotalPrice)
           })
        })
    })
})
