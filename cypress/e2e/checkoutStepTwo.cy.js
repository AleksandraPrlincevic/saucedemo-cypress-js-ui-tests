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
            const expectedTotalPrice = Math.round(itemPriceNumber*1.08*100)/100;
            checkoutStepTwoPage.totalPrice.invoke('text').then((text)=> {
               const itemsTotalPriceNumber = Number((text.replace(/[^0-9.]/g, '')));
               expect(itemsTotalPriceNumber).to.equal(expectedTotalPrice)
           })
        })
    })
    it('Calculates total of three selected items plus tax', ()=> {
        let itemsPriceList = [];
        inventoryPage.getRandomItemComponents(3)
            .then((items)=> {
                items.forEach((item)=> {
                    const price = Number(item.inventoryItemPrice.text().replace(/[^0-9.]/g, ''));
                    itemsPriceList.push(price);
                    item.clickAddToCartButton();
                })
            })
        inventoryPage.header.clickCartIcon();
        cartPage.clickCheckoutButton();
        checkoutStepOnePage.fillInInfoForm(informationForm.validInfo.firstName, informationForm.validInfo.lastName,
            informationForm.validInfo.zipCode);
        cy.then(()=> {
            let expectedPrice=0;
            for(let x=0; x<itemsPriceList.length; x++){
                expectedPrice += itemsPriceList[x];
            }
            checkoutStepTwoPage.itemsPrice.should('include.text', expectedPrice);
            let expectedTotalPrice = Math.round(expectedPrice * 1.08*100)/100;
            checkoutStepTwoPage.totalPrice.invoke('text').then((text)=> {
                const actualTotalPrice = Number(text.replace(/[^0-9.]/g, ''));
                expect(actualTotalPrice).to.equal(expectedTotalPrice);
            })
        })
    })

})
