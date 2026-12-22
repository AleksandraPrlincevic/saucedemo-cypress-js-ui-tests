import HeaderComponent from "./HeaderComponent";
import CartItemComponent from "./CartItemComponent";

export default class CartPage {
    constructor() {
        this.header = new HeaderComponent();
    }

    get cartItemsList() {
        return cy.get('[data-test="inventory-item"]');
    }

    get checkoutButton(){
        return cy.get('#checkout');
    }

    makeCartItemComponentsFromList() {
        let cartComponentsList = [];
        return this.cartItemsList.each(item => {
            cartComponentsList.push(new CartItemComponent(item));
        }).then(() => {
            return cartComponentsList
        });
    }

    getFirstCartItemComponent() {
        return this.cartItemsList.eq(0)
            .then((cartItem) => {
                return new CartItemComponent(cartItem)
            })
    }

    clickCheckoutButton(){
        this.checkoutButton.click();
    }
    getRandomCartComponents(x) {
        let chosenIndexes = [];
        let chosenCartComponents = [];
        return this.cartItemsList
            .then((items)=> {
                while(chosenIndexes.length < x) {
                    let randomIndex = Math.floor(Math.random()*items.length);
                    if(!chosenIndexes.includes(randomIndex)) {
                        chosenIndexes.push(randomIndex);
                        chosenCartComponents.push(new CartItemComponent(items.eq(randomIndex)));
                    }
                }
                return chosenCartComponents;
            })
    }
    removeChosenItems(x) {
        let deletedItemsInfo = [];
        return this.getRandomCartComponents(x)
            .then((components=> {
                components.forEach((component=> {
                    const price = Number(component.cartItemPrice.text().replace(/[^0-9.]/g));
                    deletedItemsInfo.push({name: component.cartItemName.text(), price: price})
                    component.clickRemoveFromCartButton();
                }))
                return cy.wrap(deletedItemsInfo);
            }))
    }

}
