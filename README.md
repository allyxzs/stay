<div align="center">
<img src="logo.svg" width="84" alt="Símbolo do Stay">

# Stay

**Um atlas para explorar o Sistema Solar e planejar uma noite de observação.**

[Constelações](#constelações) · [Galeria NASA](#galeria-nasa) · [Céu local](#céu-local) · [Guia](#guia-de-observação) · [Fontes](#de-onde-vêm-os-dados) · [Execução local](#execução-local) · [Testes](#testes-e-capturas)

![Saturno no atlas do Stay](docs/atlas.jpg)
</div>

## Constelações

![Passeio por Órion, Cruzeiro do Sul, Escorpião e Cisne no Stay](docs/constelacoes.gif)

Digite `Ori` na busca e abra Órion. Troque por `Cru` para descobrir quais estrelas formam o Cruzeiro do Sul. A cada seleção, a ilustração do Stellarium aparece ao lado dos identificadores do catálogo Hipparcos.

| Órion · Ori | Cruzeiro do Sul · Cru |
| --- | --- |
| [![Ficha de Órion](docs/orion.jpg)](docs/orion.jpg) | [![Ficha do Cruzeiro do Sul](docs/crux.jpg)](docs/crux.jpg) |
| **Escorpião · Sco** | **Cisne · Cyg** |
| [![Ficha de Escorpião](docs/scorpius.jpg)](docs/scorpius.jpg) | [![Ficha do Cisne](docs/cygnus.jpg)](docs/cygnus.jpg) |

*Abra qualquer captura para ver os detalhes em tamanho original. Ilustrações do [catálogo moderno do Stellarium](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern).*

## Galeria NASA

![Busca por Saturno e pela Nebulosa de Órion, com abertura das fichas](docs/acervo.gif)

Para ver outra face de Órion, pesquise **Orion Nebula**. Selecione uma imagem para abrir a descrição e seguir até o registro original na [NASA Image and Video Library](https://images.nasa.gov/).

| Saturno | Nebulosa de Órion |
| --- | --- |
| [![Resultados para Saturno](docs/saturn-nasa.jpg)](docs/saturn-nasa.jpg) | [![Resultados para a Nebulosa de Órion](docs/nebula.jpg)](docs/nebula.jpg) |
| [![Ficha de uma imagem de Saturno](docs/saturn-nasa-detalhe.jpg)](docs/saturn-nasa-detalhe.jpg) | [![Ficha de uma imagem da Nebulosa de Órion](docs/nebula-detalhe.jpg)](docs/nebula-detalhe.jpg) |

## Céu local

![Troca de Natal para Recife na consulta de nebulosidade](docs/noite.gif)

Quanto mais curta a barra, menor a cobertura de nuvens prevista para aquela hora. **As capturas usam dados simulados** para mostrar a mudança entre cidades. No Stay, a consulta usa as previsões do Open-Meteo.

[Ver Natal em tela cheia](docs/natal.jpg) · [Ver Recife em tela cheia](docs/recife.jpg)

### No celular

| Sistema Solar | Cruzeiro do Sul | Céu de Recife |
| --- | --- | --- |
| ![Saturno no celular](docs/mobile.jpg) | ![Crux no celular](docs/crux-mobile.jpg) | ![Exemplo de nebulosidade no celular](docs/ceu-mobile.jpg) |

## Guia de observação

Comece por Saturno. Abra **Explorar planeta** para conferir o diâmetro equatorial e o período orbital. Depois, selecione **Ver imagens da NASA**. O Stay traduz o nome do planeta para a busca e abre o acervo com o termo preenchido.

| Navegue pelo Sistema Solar | Compare os dados orbitais |
| --- | --- |
| ![Seleção de planetas pelas setas](docs/planetas.gif) | ![Consulta das fichas planetárias](docs/dados.gif) |

### Do atlas ao céu da sua cidade


1. Em **Sistema Solar**, use as miniaturas ou as teclas ← e →. Pressione Esc para fechar uma ficha. Os planetas são ilustrações artísticas em Canvas, sem escala ou posição orbital real.
2. Em **Constelações**, procure por `Cru` ou `Crux` para encontrar o Cruzeiro do Sul. Os números HIP identificam as estrelas usadas pelo Stellarium no desenho da constelação. Para verificar sua posição no céu, abra o Stellarium Web e ajuste local e horário.
3. Em **Galeria NASA**, procure por `Cassini`, `Orion Nebula` ou `Apollo 11`. Até 36 itens com prévia podem aparecer por pesquisa. Abra a ficha para ler a descrição, consultar créditos disponíveis e seguir para o registro original.
4. Em **Céu local**, digite sua cidade. O primeiro resultado abre automaticamente. Se houver cidades homônimas, confira o estado e o país. As barras mostram a porcentagem prevista de cobertura de nuvens nas próximas 12 horas noturnas disponíveis em uma janela de 36 horas.

Menos nuvens favorecem a observação. Poluição luminosa, transparência atmosférica e brilho da Lua também interferem na visibilidade e ficam fora desse cálculo.


## De onde vêm os dados

| Fonte | Uso no Stay | Disponibilidade |
| --- | --- | --- |
| [NASA Science](https://science.nasa.gov/solar-system/planets/) | Fichas locais com valores aproximados em quilômetros e dias terrestres | Incluídas no projeto |
| [NASA Image and Video Library](https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf) | Busca pública em `images-api.nasa.gov/search`, com filtro de imagens | Sob demanda |
| [Stellarium · cultura moderna](https://github.com/Stellarium/stellarium/tree/master/skycultures/modern) | Índice local de 88 constelações. Nomes em inglês, ilustrações disponíveis e estrelas do traçado vêm do catálogo JSON oficial | Consulta ao repositório público do Stellarium |
| [Open-Meteo](https://open-meteo.com/en/docs) | [Geocodificação](https://open-meteo.com/en/docs/geocoding-api), fuso local, cobertura de nuvens e indicador de dia ou noite | Previsão horária |

As consultas partem do navegador. O termo de busca vai para a NASA e o nome da cidade e as coordenadas selecionadas vão para o Open-Meteo. O Stay não solicita GPS, conta ou chaves de API. Em caso de falha, use **Tentar novamente**. O atlas e o índice de constelações continuam acessíveis com os arquivos locais.

As imagens externas mantêm os créditos de origem. Consulte as condições de uso de cada acervo antes de reutilizar conteúdo, incluindo os [créditos do Stellarium](https://github.com/Stellarium/stellarium/blob/master/skycultures/modern/description.md) e a [atribuição do Open-Meteo](https://open-meteo.com/en/licence). Projeto independente de [@allyxzs](https://github.com/allyxzs).

## Execução local

Na raiz do projeto, com Python 3 instalado, execute

```bash
python3 -m http.server 8123 --bind 127.0.0.1
```

Abra [localhost:8123](http://localhost:8123). Qualquer servidor estático pode servir o projeto. Não há etapa de compilação.

| Arquivo | Responsabilidade |
| --- | --- |
| `index.html` e `style.css` | Navegação, diálogo e disposições para computador e celular |
| `render.js` | Campo estelar, iluminação e texturas procedurais dos planetas |
| `names.js` | Siglas e nomes em latim para consulta local |
| `app.js` | Fichas, rotas, busca, cancelamento de consultas antigas e limite de espera de 12 segundos |

## Testes e capturas

Com o servidor local em execução, em outro terminal e num ambiente Python isolado, rode

```bash
python -m pip install playwright pillow
python -m playwright install chromium
python docs/capture.py
```

O [fluxo de capturas](.github/workflows/preview.yml) executa o Chromium em 1440 × 960, 1280 × 850 e 390 × 844. Verifica navegação, busca local, ausência de rolagem horizontal no celular e falhas de rede. Respostas simuladas exercitam a galeria e o filtro de horas noturnas sem depender dos serviços externos. A etapa de demonstração consulta o Stellarium e a NASA pela rede e usa exemplos fixos de nebulosidade. Os JPEGs e GIFs são gerados a partir da interface e atualizados em `docs/`.
