

describe('Auth Page - Registration and Login Tests', () => {
  const baseUrl = 'http://localhost:5173';

  beforeEach(() => {
    cy.visit(`${baseUrl}/auth`);
  });

  
  it('Valid registration with correct inputs', () => {
    cy.contains('Register').click();
    cy.get('#email').type('t@example.com');       //change
    cy.get('#password').type('456789144');
    cy.get('#confirmPassword').type('456789144');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/`);
  });



  it('Should show error when passwords do not match during registration', () => {
    cy.visit('http://localhost:5173/auth');
    cy.contains('Register').click(); 
  
    cy.get('#email').type('t1@example.com');     //change
    cy.get('#password').type('Password123!');
    cy.get('#confirmPassword').type('DifferentPassword456!'); 
    cy.get('button[type="submit"]').click();
    cy.contains('Passwords do not match').should('be.visible');
  });


  it('Should not allow registration with empty fields', () => {
    cy.visit('http://localhost:5173/auth');
    cy.contains('Register').click(); 
    cy.get('form').within(() => {
      cy.get('#email').should('have.attr', 'required');         
      cy.get('#password').should('have.attr', 'required');      
      cy.get('#confirmPassword').should('have.attr', 'required'); 
      cy.get('button[type="submit"]').click();
    });

    cy.url().should('include', '/auth');
  });


  it('Should show error when use already used email', () => {
    cy.visit('http://localhost:5173/auth');
    cy.contains('Register').click(); 
  
    cy.get('#email').type('t@example.com');  //same in 1
    cy.get('#password').type('124578');
    cy.get('#confirmPassword').type('124578'); 
    cy.get('button[type="submit"]').click();
    cy.contains('Email is already in use.').should('be.visible');
  });

  it('Login using valid credentials', () => {
    cy.visit('http://localhost:5173/auth');
    cy.contains('Login').click(); 
  
    cy.get('#email').type('t@example.com');
    cy.get('#password').type('456789144');
    cy.get('button[type="submit"]').click();

    cy.url().should('eq', `${baseUrl}/`);
  });

});
