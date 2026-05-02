describe('Feedback Page - Feedback Tests', () => {
  const baseUrl = 'http://localhost:5173';

  beforeEach(() => {
    cy.visit(`${baseUrl}/feedback`);
  });

  
  it('Successful feedback submission', () => {
    
    cy.get('#name').type('Sansala');
    cy.get('#email').type('silva@gmail.com');
    cy.get('div.flex.items-center.mt-1 button').eq(3).click();
    cy.get('#comment').type('Event was amazing.');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/feedback`);
  });

  it('Cannot submit without rating', () => {
    
    cy.get('#name').type('Sansala');
    cy.get('#email').type('silva@gmail.com');
    cy.get('#comment').type('Event was amazing.');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/feedback`);
  });

    it('Can not add invalid email format', () => {
    
    cy.get('#name').type('Sansala');
    cy.get('#email').type('silva_gmail.com');
    cy.get('div.flex.items-center.mt-1 button').eq(3).click();
    cy.get('#comment').type('Event was amazing.');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/feedback`);
  });

    it('Cannot submit feedback without comment ', () => {
    
    cy.get('#name').type('Sansala');
    cy.get('#email').type('silva@gmail.com');
    cy.get('div.flex.items-center.mt-1 button').eq(3).click();
    cy.get('#comment').should('have.attr', 'required');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/feedback`);
  });

  it('Cannot input numerical values in username field', () => {
    
    cy.get('#name').type('12345');
    cy.get('#email').type('silva@gmail.com');
    cy.get('div.flex.items-center.mt-1 button').eq(3).click();
    cy.get('#comment').type('Event was amazing.');
    cy.get('button[type="submit"]').click();
    cy.url().should('eq', `${baseUrl}/feedback`);

    cy.url().then((currentUrl) => {
      cy.get('button[type="submit"]').click();
      cy.url().should('eq', currentUrl);
      cy.contains('Numerical values cannot be in username field').should('exist');
    });
  });




 



});