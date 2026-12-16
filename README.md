<div align="center">
<img src="logo.svg" width="84" alt="Símbolo do Stay">

# Stay

**Um atlas para explorar o Sistema Solar e planejar uma noite de observação.**

[Guia](#guia-de-observação) · [Fontes](#de-onde-vêm-os-dados) · [Execução local](#execução-local) · [Testes](#testes-e-capturas)

![Saturno no atlas do Stay](docs/atlas.jpg)
</div>

## Guia de observação

Comece por Saturno. Abra **Explorar planeta** para conferir o diâmetro equatorial e o período orbital. Depois, selecione **Ver imagens da NASA**. O Stay traduz o nome do planeta para a busca e abre o acervo com o termo preenchido.

| Navegue pelo Sistema Solar | Compare os dados orbitais |
| --- | --- |
| ![Seleção de planetas pelas setas](docs/planetas.gif) | ![Consulta das fichas planetárias](docs/dados.gif) |

### Do atlas ao céu da sua cidade

<img src="docs/mobile.jpg" width="205" align="right" alt="Atlas em uma tela de celular">

1. Em **Sistema Solar**, use as miniaturas ou as teclas ← e →. Pressione Esc para fechar uma ficha. Os planetas são ilustrações artísticas em Canvas, sem escala ou posição orbital real.
2. Em **Constelações**, procure por `Cru` ou `Crux` para encontrar o Cruzeiro do Sul. Os números HIP identificam as estrelas usadas pelo Stellarium no desenho da constelação. Para verificar sua posição no céu, abra o Stellarium Web e ajuste local e horário.
3. Em **Galeria NASA**, procure por `Cassini`, `Orion Nebula` ou `Apollo 11`. Até 36 itens com prévia podem aparecer por pesquisa. Abra a ficha para ler a descrição, consultar créditos disponíveis e seguir para o registro original.
4. Em **Céu local**, digite sua cidade. O primeiro resultado abre automaticamente. Se houver cidades homônimas, confira o estado e o país. As barras mostram a porcentagem prevista de cobertura de nuvens nas próximas 12 horas noturnas disponíveis em uma janela de 36 horas.

Menos nuvens favorecem a observação. Poluição luminosa, transparência atmosférica e brilho da Lua também interferem na visibilidade e ficam fora desse cálculo.

<br clear="right">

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

O [fluxo de capturas](.github/workflows/preview.yml) executa o Chromium em 1280 × 850 e 390 × 844. Verifica navegação, busca local, ausência de rolagem horizontal no celular e falhas de rede. Respostas simuladas exercitam a galeria e o filtro de horas noturnas sem depender dos serviços externos. Os JPEGs e GIFs são gerados a partir da interface e atualizados em `docs/`.
