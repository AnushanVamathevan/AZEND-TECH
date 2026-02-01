class Inventory {

    txtAddToCart="//div[@class='inventory_item'][1]//button";
    badgeNumber="//a[@class='shopping_cart_link']//span";

  addFirstItemToCart() {
    //cy.get('.inventory_item').first().find('button').click();
    cy.xpath(this.txtAddToCart).click();
      
  }

  assertCartCount() {
    cy.xpath(this.badgeNumber).should('have.text','1');
      
  }
  


}

export default  Inventory;
