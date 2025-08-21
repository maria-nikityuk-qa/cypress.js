describe('Тестирование покупки нового аватара', function () {

     it('Сквозной тест на покупку аватара', function () {
    cy.visit('https://pokemonbattle.ru/');
    cy.get('input[id="k_email"]').type('USER_LOGIN');
    cy.get('input[id="k_password"]').type('USER_PASSWORD');
    cy.get('.MuiButton-root').click();
    cy.wait(2000);
    cy.get('.header_card_trainer').click();
    cy.wait(2000);
    cy.get('[data-qa="shop"]').click(); 
    cy.get('.available > button').first().click(); 
    cy.get('.card_number').type('4486441729154030');
    cy.get('.card_csv').type('125'); 
    cy.get('.card_date').type('1226'); 
    cy.get('.card_name').type('NAME');
    cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click(); 
    cy.get('.threeds_number').type('56456'); 
    cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click();
    cy.get('.payment_status_top_title').should('be.visible');
    cy.get('.payment_status_top_title').contains('Покупка прошла успешно');

 })
 })