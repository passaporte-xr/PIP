# Passaporte Digital XR – Uma viagem pelo património cultural

Minijogo educativo 2D (3 a 5 minutos) que funciona diretamente no navegador, em computador e telemóvel, sem instalação.

O participante controla um pequeno explorador num mapa ilustrado e visita três locais:

| Local | Tecnologia | Selo |
|---|---|---|
| Ruínas Romanas | Realidade Aumentada (RA) | coluna romana |
| Castelo Medieval | Realidade Virtual (RV) | castelo |
| Museu Arqueológico | Realidade Mista (RM) | ânfora |

Ao entrar no círculo luminoso de cada local abre-se uma janela com explicação, ilustração, exemplo de aplicação ao turismo cultural e uma pergunta. Com a resposta certa ganha-se o selo; com a errada surge feedback e pode tentar-se de novo. Com os três selos aparece o passaporte digital completo e uma mensagem de parabéns.

## Controlos

- **Toque ou clique no mapa:** o personagem anda até ao sítio escolhido, contornando árvores, edifícios e o rio (atravessa pela ponte). Tocar num local (ruínas, castelo, museu ou no seu holograma) leva-o diretamente ao círculo de ativação. Manter o dedo/botão premido e arrastar faz o personagem seguir o ponteiro.
- **Teclado (opcional):** setas ou W A S D; Espaço/Enter para reabrir a janela de um local.
- Botão «Explorar» para reabrir a janela quando o personagem está dentro do círculo.

## Ficheiros

- `index.html` – estrutura e ecrãs
- `style.css` – aspeto visual
- `game.js` – mapa, animações, conteúdos, perguntas e passaporte

Não há dependências externas: todo o grafismo é desenhado em código (canvas + SVG), por isso o jogo carrega depressa e também funciona offline depois de aberto. O progresso fica guardado no próprio dispositivo (localStorage).

### Editar textos e perguntas

Todos os conteúdos estão no início de `game.js`, no bloco `POIS` (campos `intro`, `explain`, `example`, `question` e `options`). A opção correta tem `ok: true`; cada opção tem o seu próprio feedback em `fb`.

Depois de alterar `game.js` ou `style.css`, aumente o número de versão em `index.html` (`game.js?v=2` → `game.js?v=3`, idem para `style.css`). Assim, quem já abriu o jogo recebe logo os ficheiros novos em vez de uma cópia antiga guardada pelo navegador.

## Testar localmente

```powershell
python -m http.server 8765
```

Depois abrir <http://localhost:8765>.

## Publicar e gerar o código QR

O jogo é um site estático, por isso pode ser alojado gratuitamente, por exemplo:

1. **GitHub Pages:** enviar os ficheiros para o repositório, ir a *Settings → Pages*, escolher o ramo `main` e a pasta `/ (root)`. O endereço fica do tipo `https://<utilizador>.github.io/<repositório>/`.
2. **Netlify Drop:** arrastar a pasta do projeto para <https://app.netlify.com/drop>.

Com o endereço público, gerar o código QR em qualquer gerador (ou no próprio navegador: no Chrome/Edge, menu *Partilhar → Criar código QR*) e incluí-lo no último diapositivo da sessão de formação.
