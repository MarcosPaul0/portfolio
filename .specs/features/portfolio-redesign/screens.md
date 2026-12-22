# Portfolio Redesign screens

**Verifier**: self-verified (degraded - no sub-agent)
**Round**: 1
pictures: author's

| Screen | Compared with | Verdict | Finding |
| --- | --- | --- | --- |
| `captures/redesign-1280.running.png` | `captures/redesign-1280.png` | diverges | 2 rows differ |
| `captures/redesign-375.running.png` | `captures/redesign-375.png` | diverges | 1 row differs |
| `captures/menu-375.running.png` | `captures/menu-375.png` | diverges | 1 row differs |
| `captures/projects-briefme-1280.running.png` | `captures/projects-briefme-1280.png` | diverges | 4 rows differ |
| `captures/projects-formula-1280.running.png` | `captures/projects-formula-1280.png` | diverges | 4 rows differ |
| `captures/contact-success-1280.running.png` | `captures/contact-success-1280.png` | diverges | 1 row differs |
| `captures/contact-loading-1280.running.png` | `captures/contact-loading-1280.png` | diverges | 1 row differs |
| `captures/contact-error-1280.running.png` | `captures/contact-error-1280.png` | diverges | 1 row differs |

### `captures/redesign-1280.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, five links, `Fale comigo`, reading line | same |  |
| header button `Fale comigo`: 38px high | differs | 36px high (border inside the height) |
| hero: badge, name on two lines, role, three actions, three facts, grid behind | same |  |
| portrait: 4:5 frame, two green corners, caption on both sides | same | the real photo fills the placeholder |
| `01 / Sobre`: heading, language box, three paragraphs | same |  |
| `02 / Trajetória`: period, role, four boxes, degree with icon | same |  |
| `03 / Projetos`: UniDash featured, BriefMe and Fórmula Mágica B3, illustrations, badges, tags | same | the README result fills the placeholder |
| `04 / Rumo a AI Engineer`: four numbered cards | same |  |
| `05 / Stack`: five rows, label and chips | same |  |
| `06 / Contato`: title, e-mail card, LinkedIn and GitHub cards | same | the real address fills the placeholder |
| footer: copyright and `Voltar ao topo ↑` | same |  |
| bordered hero and card buttons: 46px and 42px high | differs | 44px and 40px high; the page is 4px shorter (5329 against 5333) |

### `captures/redesign-375.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, menu button | same |  |
| hero: badge, name on two lines, role, three actions, three facts, grid behind | same |  |
| portrait: 4:5 frame, two green corners, caption on both sides | same | the real photo fills the placeholder |
| `01 / Sobre`: heading, language box, three paragraphs | same |  |
| `02 / Trajetória`: period, role, four boxes, degree with icon | same |  |
| `03 / Projetos`: UniDash featured, BriefMe and Fórmula Mágica B3, illustrations, badges, tags | same | the README result fills the placeholder |
| `04 / Rumo a AI Engineer`: four numbered cards | same |  |
| `05 / Stack`: five rows, label and chips | same |  |
| `06 / Contato`: title, e-mail card, LinkedIn and GitHub cards | same | the real address fills the placeholder |
| footer: copyright and `Voltar ao topo ↑` | same |  |
| e-mail address: one line | same | 22.5px instead of 26px, so the longer real address fits |
| bordered buttons: 46px and 42px high | differs | 44px and 40px high |

### `captures/menu-375.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, menu button with green border | same |  |
| menu: five links and `Fale comigo` in green, one per row, line below | same |  |
| hero below the menu: badge, name, role, grid | same |  |
| hero buttons: 46px high | differs | 44px high |

### `captures/projects-briefme-1280.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, five links, `Fale comigo`, reading line | same |  |
| header button `Fale comigo`: 38px high | differs | 36px high (border inside the height) |
| header link `Projetos`: no underline | differs | 2px green underline: the active section (NAV-07) |
| section heading `03 / Projetos`, `O que construí`, two-line intro on the right | same |  |
| featured card: green border, two thirds of the width; two cards stacked on the right | same |  |
| featured media: board at rest, `Produção` card lit | differs | a frame of the playing mock video: the lit card is in another column and the columns sit 3px wider (MEDIA-02, the card has focus) |
| badge `Prévia em vídeo` at the bottom right of each media | same |  |
| `Em destaque`, `02 / 03`, title `BriefMe` | same |  |
| `Problema`, `Solução`, `Resultado` in three columns, third label green | same | the bracketed placeholder is filled with the README result |
| tags on the left, `Código` and dashed `Ver online` on the right | same |  |
| `Código` button: 42px high | differs | 40px high; the cards end 2px higher |
| side cards: UniDash and Fórmula Mágica B3, each with `Ver em destaque →` | same |  |
| link `Ver todos os projetos no GitHub ↗` | same |  |

### `captures/projects-formula-1280.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, five links, `Fale comigo`, reading line | same |  |
| header button `Fale comigo`: 38px high | differs | 36px high (border inside the height) |
| header link `Projetos`: no underline | differs | 2px green underline: the active section (NAV-07) |
| section heading `03 / Projetos`, `O que construí`, two-line intro on the right | same |  |
| featured card: green border, two thirds of the width; two cards stacked on the right | same |  |
| featured media: ranking at rest, longest bar 560px | differs | a frame of the playing mock video: the bars are growing (MEDIA-02, the card has focus) |
| badge `Prévia em vídeo` at the bottom right of each media | same |  |
| `Em destaque`, `03 / 03`, title `Fórmula Mágica B3` | same |  |
| `Problema`, `Solução`, `Resultado` in three columns, third label green | same | the bracketed placeholder is filled with the README result |
| tags on the left, `Código` and dashed `Ver online` on the right | same |  |
| `Código` button: 42px high | differs | 40px high; the cards end 2px higher |
| side cards: UniDash and BriefMe, each with `Ver em destaque →` | same |  |
| link `Ver todos os projetos no GitHub ↗` | same |  |

### `captures/contact-success-1280.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, five links, `Fale comigo`, reading line | same |  |
| header button `Fale comigo`: 38px high | differs | 36px high (border inside the height) |
| `06 / Contato`, `Vamos conversar.` with green dot, two-line intro | same |  |
| e-mail card: label, address on the left, button on the right | same | the real address fills the placeholder |
| button `E-mail copiado`: green border and text, check icon, 176x44 | same |  |
| green message `E-mail copiado para a área de transferência.` | same |  |
| LinkedIn and GitHub cards side by side, arrow on the right | same |  |
| footer line, `© 2026 Marcos Paulo`, `Voltar ao topo ↑` | same |  |

### `captures/contact-loading-1280.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, five links, `Fale comigo`, reading line | same |  |
| header button `Fale comigo`: 38px high | differs | 36px high (border inside the height) |
| `06 / Contato`, `Vamos conversar.` with green dot, two-line intro | same |  |
| e-mail card: label, address on the left, button on the right | same | the real address fills the placeholder |
| button `Copiando…`: spinner, neutral border, 176x44 | same |  |
| no message under the address | same |  |
| LinkedIn and GitHub cards side by side, arrow on the right | same |  |
| footer line, `© 2026 Marcos Paulo`, `Voltar ao topo ↑` | same |  |

### `captures/contact-error-1280.running.png`

| Element | Result | Picture draws |
| --- | --- | --- |
| header: MP mark, name, five links, `Fale comigo`, reading line | same |  |
| header button `Fale comigo`: 38px high | differs | 36px high (border inside the height) |
| `06 / Contato`, `Vamos conversar.` with green dot, two-line intro | same |  |
| e-mail card: label, address on the left, button on the right | same | the real address fills the placeholder |
| button `Tente de novo`: red border and text, alert icon, 176x44 | same |  |
| address selected and red message with Ctrl+C / ⌘C | same |  |
| LinkedIn and GitHub cards side by side, arrow on the right | same |  |
| footer line, `© 2026 Marcos Paulo`, `Voltar ao topo ↑` | same |  |
