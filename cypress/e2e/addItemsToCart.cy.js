import InventoryPage from "../pages/InventoryPage";
import ItemComponent from "../pages/ItemComponent";
import loginData from '../fixtures/LoginData.json';
import CartPage from "../pages/CartPage";
import CartItemComponent from "../pages/CartItemComponent";

const inventoryPage = new InventoryPage();
const cartPage = new CartPage();
const cartIconComponent = new CartItemComponent();

  describe('SauceDemo add items', ()=>{
      beforeEach(()=>{
          cy.visit('https://www.saucedemo.com/');
          cy.env(['PASSWORD']).then(({PASSWORD}) => {
              cy.login(loginData.validLogins.username,
                 PASSWORD);
          })
      });
        it('Adds one item to the Cart', ()=>{
            let itemName;
            let itemPrice;
         inventoryPage.getRandomItemComponent()
             .then((item)=>{
                 itemName = item.inventoryItemName.text();
                 itemPrice = item.inventoryItemPrice.text();
                 item.clickAddToCartButton();
            })
            inventoryPage.header.cartIconBadge
                .should('be.visible')
                .and('have.text', '1');
            inventoryPage.header.clickCartIcon();
             cartPage.getFirstCartItemComponent()
                 .then((item)=>{
                   cy.wrap(item.cartItemName).should('have.text', itemName);
                   cy.wrap(item.cartItemPrice).should('have.text', itemPrice);
            })
        })

      it('Adds multiple random items to Cart',()=>{
          inventoryPage.addMultipleRandomItems(4).then((addedItemsInfo)=>{
              inventoryPage.header.cartIconBadge
                  .should('be.visible')
                  .and('have.text', '4')
              inventoryPage.header.clickCartIcon()
              cartPage.makeCartItemComponentsFromList().then((items)=>{
                  expect(items).to.have.length( addedItemsInfo.length)
                  items.forEach((item)=> {
                      let match = addedItemsInfo.find(addedItem=>
                          addedItem.name === item.cartItemName.text() && addedItem.price === item.cartItemPrice.text());
                      expect(match).to.exist;
                  })
              })
          })
      })
  })

