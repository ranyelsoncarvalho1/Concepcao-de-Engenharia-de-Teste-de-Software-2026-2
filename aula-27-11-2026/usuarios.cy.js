describe('Teste de sistema - CRUD de usuários', () => {

    beforeEach(() => {
        cy.visit('http://localhost:3000');
    });

    it('Deve cadastrar um usuário pela interface', () => {
        cy.get('#nome').type('Carlos');
        cy.get('#email').type('carlos@email.com');

        cy.get('#btnSalvar').click();

        cy.get('#mensagem')
            .should('contain', 'Usuário criado com sucesso');

        cy.get('#tabelaUsuarios')
            .should('contain', 'Carlos')
            .and('contain', 'carlos@email.com');
    });

    it('Deve preparar a edição de um usuário', () => {
        cy.on('window:confirm', () => true);

        cy.contains('Carlos')
            .parent()
            .contains('Editar')
            .click();

        cy.get('#nome')
            .should('have.value', 'Carlos');

        cy.get('#email')
            .should('have.value', 'carlos@email.com');

        cy.get('#btnSalvar')
            .should('contain', 'Atualizar');
    });

    it('Deve atualizar um usuário pela interface', () => {
        cy.on('window:confirm', () => true);

        cy.contains('Carlos')
            .parent()
            .contains('Editar')
            .click();

        cy.get('#nome').clear().type('Carlos Silva');
        cy.get('#email').clear().type('carlos.silva@email.com');

        cy.get('#btnSalvar').click();

        cy.get('#mensagem')
            .should('contain', 'Usuário atualizado');

        cy.get('#tabelaUsuarios')
            .should('contain', 'Carlos Silva')
            .and('contain', 'carlos.silva@email.com');
    });

    // it('Deve excluir um usuário pela interface', () => {
    //     cy.on('window:confirm', () => true);

    //     cy.contains('Carlos Silva')
    //         .parent()
    //         .contains('Excluir')
    //         .click();

    //     cy.get('#mensagem')
    //         .should('contain', 'Usuário removido');

    //     cy.get('#tabelaUsuarios')
    //         .should('not.contain', 'Carlos Silva');
    // });

});
