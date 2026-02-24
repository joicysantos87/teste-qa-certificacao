describe('Validação da página Certificação', () => {

  it('Deve retornar status 200 ao acessar a página', () => {

    cy.request({
      method: 'GET',
      url: 'https://qualidade.apprbs.com.br/certificacao',
      failOnStatusCode: false
    }).then((response) => {

      expect(response.status).to.eq(200)

    })

  })

})