 
 
 
          function menuShow() {
    const button = document.getElementById('mybutton');
    const iconAbre = document.getElementById('abre');
    const iconfecha = document.getElementById('fecha');
    let menuMobile = document.querySelector('.mobile-menu');
    if(menuMobile.classList.contains('open')){
        menuMobile.classList.remove('open');
        iconAbre.style.display = 'inline';
        iconfecha.style.display = 'none';
    }else{
        menuMobile.classList.add('open');
        iconAbre.style.display = 'none';
        iconfecha.style.display = 'inline';
    }
         
}



 function exibirValorSelecionado(event) {
                const nome = document.getElementById('nome');
                const email = document.getElementById('e-mail');
                const telefone = document.getElementById('telefone');
                const nasc = document.getElementById('nasc')
                const cidade = document.getElementById('cidade');
                const data = new Date(nasc.value);
                const dataFormatada = data.toLocaleDateString('pt-BR', {dateStyle: 'short', timeZone:'UTC'});
                const uf = document.getElementById('uf');
                const button = document.getElementById('button');
                const radios = document.getElementsByName('sexo');
            
            let valorSelecionado = 'Nenhum valor selecionado';

            // 3. Iterar sobre os botões para encontrar o que está marcado
            for (let i = 0; i < radios.length; i++) {
                if (radios[i].checked) {
                    valorSelecionado = radios[i].value;
                    // Opcional: parar o loop assim que encontrar o valor
                    break;
                    
                }
            }  
             
            const cadastro = document.getElementById('cadastro')
            cadastro.innerHTML = 'Nome: '+(nome.value)+'<br><br><br>E-mail: '+
            (email.value)+'<br><br><br>Telefone: '+(telefone.value)+'<br><br><br>Sexo: '+
            (valorSelecionado)+'<br><br><br>Cidade: '+(cidade.value)+'<br><br><br>UF: '+
            (uf.value)+'<br><br><br>Data de nascimento: '+(dataFormatada);
            event.preventDefault()
            } 

            button.addEventListener('click',exibirValorSelecionado);         
            // 4. Inserir o valor encontrado no innerHTML do elemento de destino

             


            
            
            

            