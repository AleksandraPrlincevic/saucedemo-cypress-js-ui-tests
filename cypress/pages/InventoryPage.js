import HeaderComponent from "./HeaderComponent";
import ItemComponent from "./ItemComponent";

export default class InventoryPage {
    constructor() {
        this.header = new HeaderComponent();
    }

    get inventoryItemsList() {
        return cy.get('[data-test="inventory-item"]')
    }
    get inventoryItemsPrice(){
        return cy.get('[data-test="inventory-item-price"]')
    }
    get inventoryItemsName(){
        return cy.get('[data-test="inventory-item-name"]')
    }
    get sortingButton(){
        return cy.get('.select_container')
    }
    clickSortingButton(){
        this.sortingButton.click()
    }
    selectSortFromZToA(){
       return cy.get('[data-test="product-sort-container"]').select("za")
    }
    selectSortFromAToZ(){
        return cy.get('[data-test="product-sort-container"]').select("az")
    }
    selectSortFromLowToHighPrice(){
        return cy.get('[data-test="product-sort-container"]').select("lohi")
    }
    selectSortFromHighToLowPrice(){
        return cy.get('[data-test="product-sort-container"]').select("hilo")
    }

    get itemsImgs(){
        return cy.get('.inventory_item_img img')
    }
    get addToCartButtons(){
        return cy.get('.btn.btn_primary.btn_small.btn_inventory ')
    }
    clickAddToCartButtons(){
        this.addToCartButtons
            .each(($button)=> {cy.wrap($button).click()})
    }
    getChosenItemComponent(index) {
        return this.inventoryItemsList.eq(index).then((el) => {
            return new ItemComponent(el);
        })
    }
    getRandomItemComponent() {
        return this.inventoryItemsList
            .then((items) => {
                const randomIndex = Math.floor(Math.random() * items.length);
                const el = items.eq(randomIndex);
                return new ItemComponent(el);
            });
    }

    getRandomItemComponents(numberOfItems){
        let chosenIndexes=[];
        let chosenItemsComponents=[];
        return this.inventoryItemsList
            .then((items)=>{
                while(chosenItemsComponents.length < numberOfItems) {
                    let randomIndex = Math.floor(Math.random() * items.length);
                    if (!chosenIndexes.includes(randomIndex)) {
                        chosenIndexes.push(randomIndex);
                        const el = items.eq(randomIndex);
                        chosenItemsComponents.push(new ItemComponent(el));
                    }
                }
                 return chosenItemsComponents;
            })
    }

    addMultipleRandomItems(x){
        const addedItemsInfo = [];
        return this.getRandomItemComponents(x).each((component)=>{
            addedItemsInfo.push({name: component.inventoryItemName.text(), price: component.inventoryItemPrice.text()})
            component.clickAddToCartButton();
    }).then(()=> {
        return addedItemsInfo;
        })
}

}