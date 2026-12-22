import InventoryPage from "../pages/InventoryPage";
import ItemComponent from "../pages/ItemComponent";
import loginData from '../fixtures/LoginData.json';
import CartPage from "../pages/CartPage";
import CartItemComponent from "../pages/CartItemComponent";

const inventoryPage = new InventoryPage();
const cartPage = new CartPage();
const cartIconComponent = new CartItemComponent();

describe('Saucedemo remove items', ()=> {
    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/');
        cy.env(['PASSWORD']).then(({PASSWORD}) => {
            cy.login(loginData.validLogins.username,
                PASSWORD)
        })
        inventoryPage.addMultipleRandomItems(4);
    })
    it('Removes all items from cart', () => {
        inventoryPage.header.clickCartIcon()
        cartPage.makeCartItemComponentsFromList().then((items) => {
            items.forEach((item) => {
                item.clickRemoveFromCartButton();
            })
        })
        cartPage.header.cartIconBadge
            .should('not.exist')
        cartPage.cartItemsList
            .should('not.exist')
    })
    it('Removes random items from cart', ()=> {
        inventoryPage.header.clickCartIcon();
        cartPage.removeChosenItems(3).then((deletedItemsInfo)=> {
            deletedItemsInfo.forEach((item)=> {
                cartPage.cartItemsList
                    .find('[data-test="inventory-item-name"]')
                    .should('not.contain', item.name);
            })
        })
        cartPage.header.cartIcon
            .should('have.text', '1');
        cartPage.cartItemsList
            .should('have.length', '1');
    })
})
