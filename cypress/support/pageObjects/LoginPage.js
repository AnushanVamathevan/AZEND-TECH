class Login {

txtUserName="#user-name";
txtPassword="#password";
btnSubmit="#login-button";

setUserName(username) 
{
    cy.get(this.txtUserName).type(username);  //Used Id
}
setPassword(password) 
{
    cy.get(this.txtPassword).type(password);  //Used Id
}

clickSubmit()
{
    cy.get(this.btnSubmit).click();
}

}


export default Login;
