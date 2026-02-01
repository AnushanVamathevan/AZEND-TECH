import Login from "../support/pageObjects/LoginPage.js";
import Inventory from "../support/pageObjects/InventoryPage.js";



describe('SauceDemo E2E Test', () => {

  it('LoginTest', () => {

    cy.visit("https://www.saucedemo.com");

    cy.fixture('credentials').then((creds)=>{
    const ln=new Login();

    
    //ln.login(creds.username,creds.password);
    

    ln.setUserName(creds.username);
    ln.setPassword(creds.password);
    ln.clickSubmit();

    const ac=new Inventory();
    ac.addFirstItemToCart();

    //let expValue="1";    //Added to check
    ac.assertCartCount(1);

  }) 

  })

})


