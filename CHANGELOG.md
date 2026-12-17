Changelog
===

## Version 16.3.0
### ✨ New & Improved

* add production build of the example demo ([#1702](https://github.com/readmeio/markdown/issues/1702)) ([c271982](https://github.com/readmeio/markdown/commit/c2719820a95582f20363b4b973d3bdea145fc4c6))

### 🛠 Fixes & Updates

* **mdxish:** keep the content of unknown tags in safe mode ([#1699](https://github.com/readmeio/markdown/issues/1699)) ([704c815](https://github.com/readmeio/markdown/commit/704c815c81ce45a280a7427dbe309d20bfddfe78))
* **mdxish:** strip stray closers in tables ([#1697](https://github.com/readmeio/markdown/issues/1697)) ([1408d4a](https://github.com/readmeio/markdown/commit/1408d4af9e53314baa407c48654ace6c76ff4785))
* **mdxish:** wrap bare table rows and cols ([#1700](https://github.com/readmeio/markdown/issues/1700)) ([61f86ff](https://github.com/readmeio/markdown/commit/61f86ff68d2b94d8b1741c5e912b1ea229f4765a))

## Version 16.2.6
### 🛠 Fixes & Updates

* keep nested inline code in a single box ([#1695](https://github.com/readmeio/markdown/issues/1695)) ([cecfb43](https://github.com/readmeio/markdown/commit/cecfb43b206f6d635e4a9977de13290e2e5c778e))
* **mdxish:** keep same-name components on one line as siblings ([#1672](https://github.com/readmeio/markdown/issues/1672)) ([bf06c2d](https://github.com/readmeio/markdown/commit/bf06c2d1e91beb8135971d9b19f68523798bf1f8))

## Version 16.2.5
### 🛠 Fixes & Updates

* **mdxish:** render markdown inside an html code tag instead of an empty box ([#1688](https://github.com/readmeio/markdown/issues/1688)) ([eb520d3](https://github.com/readmeio/markdown/commit/eb520d354d9fc77454a681f32eab2e843171dc62))
* **mdxish:** stop re-parsing inline component children ([#1690](https://github.com/readmeio/markdown/issues/1690)) ([5ba1a88](https://github.com/readmeio/markdown/commit/5ba1a88499fa6ff31fb0135a06cc44373965ff1b))
* **mdxish:** stop self-closing inline components from swallowing the text after them ([#1689](https://github.com/readmeio/markdown/issues/1689)) ([7d018e1](https://github.com/readmeio/markdown/commit/7d018e1b27511284f002d38f09c4d784437e65e2))
* **MdxishEditor:** strip body indent from html in component bodies ([#1694](https://github.com/readmeio/markdown/issues/1694)) ([71a0f3e](https://github.com/readmeio/markdown/commit/71a0f3eaba17941604a86386bbd429beab73468b)), closes [#1583](https://github.com/readmeio/markdown/issues/1583)

## Version 16.2.4
### 🛠 Fixes & Updates

* **mdxish:** keep html comments syntax as written when serializing ([#1692](https://github.com/readmeio/markdown/issues/1692)) ([71c24b4](https://github.com/readmeio/markdown/commit/71c24b4bafec5136cbbfd6529f66807e2af3bd2b)), closes [#1686](https://github.com/readmeio/markdown/issues/1686)
* **mdxish:** render footnote refs in table ([#1494](https://github.com/readmeio/markdown/issues/1494)) ([c41296f](https://github.com/readmeio/markdown/commit/c41296f90c792dd8ff4c4a1d9b59bc41740c47b9))
* **mdxish:** terminate html flow block when opener has trailing text ([#1495](https://github.com/readmeio/markdown/issues/1495)) ([a273c3d](https://github.com/readmeio/markdown/commit/a273c3dd37b82271d651772b86fdc87617273d57))

## Version 16.2.3
### 🛠 Fixes & Updates

* add buffer devDependency for the dev server ([#1691](https://github.com/readmeio/markdown/issues/1691)) ([e441f55](https://github.com/readmeio/markdown/commit/e441f5538ef9333cf05282dfc5adeae5fd52d504)), closes [#1683](https://github.com/readmeio/markdown/issues/1683)
* preserve link definitions in blockquotes ([#1687](https://github.com/readmeio/markdown/issues/1687)) ([e5b636f](https://github.com/readmeio/markdown/commit/e5b636f79088756d9d2870d732bea9530e4208c1))

## Version 16.2.2
### 🛠 Fixes & Updates

* **compatibility:** convert each html comment separately in compiled html blocks ([#1686](https://github.com/readmeio/markdown/issues/1686)) ([d220c1f](https://github.com/readmeio/markdown/commit/d220c1f4d57956b58df70355b548b85953505eea))
* **editor:** html parsing support for unquoted attributes ([#1591](https://github.com/readmeio/markdown/issues/1591)) ([fa57d39](https://github.com/readmeio/markdown/commit/fa57d392196dd2f21e47bdd07fd68def38999460))

## Version 16.2.1
### 🛠 Fixes & Updates

* address flagged CodeQL alerts ([#1682](https://github.com/readmeio/markdown/issues/1682)) ([3b14a86](https://github.com/readmeio/markdown/commit/3b14a86cd2c33ce0e8b2e8c55866c9cf5504f354))
* move lint and format to oxlint and oxfmt ([#1680](https://github.com/readmeio/markdown/issues/1680)) ([85c915b](https://github.com/readmeio/markdown/commit/85c915bc326e6d76c2736ac76ae4637b1471225d))
* **deps:** patch Dependabot security vulnerabilities ([#1679](https://github.com/readmeio/markdown/issues/1679)) ([bfc9c1b](https://github.com/readmeio/markdown/commit/bfc9c1b22f725a2dc1cb0f66cd7512533305e17c))
* pulling dependabot updates back a bit ([a9906c3](https://github.com/readmeio/markdown/commit/a9906c3403a0a015d5ddb5e116def2a948d2e3c9))
* **mdxish:** space callouts under tight list items ([#1671](https://github.com/readmeio/markdown/issues/1671)) ([f21e0d8](https://github.com/readmeio/markdown/commit/f21e0d881533179b541ceca866ca5ef00ea12071))
* **table:** stop centering unaligned headers ([#1670](https://github.com/readmeio/markdown/issues/1670)) ([139d238](https://github.com/readmeio/markdown/commit/139d238de847cd8550afeab25620cc5a3a178d63))
* **deps-dev:** upgrade vitest to v5 ([#1681](https://github.com/readmeio/markdown/issues/1681)) ([0946e08](https://github.com/readmeio/markdown/commit/0946e08a9596358abef2d1fa968c66732e45ff6b))

## Version 16.2.0
### ✨ New & Improved

* **mdxish:** add markdown fragment re-parser that maps positions to the document ([#1656](https://github.com/readmeio/markdown/issues/1656)) ([2113176](https://github.com/readmeio/markdown/commit/21131767145553c0a8c91cc388b81231a5071882)), closes [#1657](https://github.com/readmeio/markdown/issues/1657) [#1658](https://github.com/readmeio/markdown/issues/1658)
* **mdxish:** map re-parsed positions to the document and drop reparseSource stamps ([#1657](https://github.com/readmeio/markdown/issues/1657)) ([dc2a865](https://github.com/readmeio/markdown/commit/dc2a8654b18479c6de06ff5981e205b69a111a9d))

### 🛠 Fixes & Updates

* **mdxish:** give magic block output and Glossary elements source positions ([#1658](https://github.com/readmeio/markdown/issues/1658)) ([2c65ed9](https://github.com/readmeio/markdown/commit/2c65ed90f52bf6e6b00751e6b533949451682107))

## Version 16.1.0
### ✨ New & Improved

* **tabs:** support anchors inside tabs ([#1668](https://github.com/readmeio/markdown/issues/1668)) ([3e14638](https://github.com/readmeio/markdown/commit/3e14638bab7b8c4dea6a749ee862bff80641df97))

### 🛠 Fixes & Updates

* **styles:** stop sass emitting a BOM that breaks the img-align-right selector ([#1667](https://github.com/readmeio/markdown/issues/1667)) ([018e1a8](https://github.com/readmeio/markdown/commit/018e1a85872676a3fcee6dd14cf265faa905c32b))

## Version 16.0.0
### ⚠ BREAKING CHANGES

* **owlmoji:** CHANGE: `Owlmoji.owlmoji` is removed from the main entry.
Import the catalog with `import { owlmojiDetails } from
'@readme/markdown/owlmoji-details'`.

## 🧪 QA tips

<!-- Unique code decisions, code walkthroughs, how to test them -->

- [ ] `npm run build:verify` passes, including the new owlmoji guard (it
fails against the base bundle).
- [ ] `:joy:` still renders as 😂 and `:owlbert:` as its image, covered
by `__tests__/parsers/gemoji.test.ts` and
`__tests__/lib/owlmoji.test.ts`.
- [ ] Consumer side (readme monorepo PR to follow): `ui/Owlmoji`,
`ui/EmojiPicker` and the MdxishEditor `EmojiMenu` switch from
`Owlmoji.owlmoji` to `owlmojiDetails`.

## 📸 Screenshot or Loom

<!-- all PRs should have a Loom or screenshot! -->

N/A, bundling change only.

* **owlmoji:** keep gemoji's catalog out of the main browser bundle ([#1664](https://github.com/readmeio/markdown/issues/1664)) ([185bb66](https://github.com/readmeio/markdown/commit/185bb6681dce040f32e16132d693ec8aa26b0d80))

### 🛠 Fixes & Updates

* **TailwindStyle:** apply the stylesheet before first paint ([#1661](https://github.com/readmeio/markdown/issues/1661)) ([0ae0382](https://github.com/readmeio/markdown/commit/0ae0382e83bcce4e16872174a378e9f3cbaa5b28))

## Version 15.12.0
### ✨ New & Improved

* **mermaid:** extract mermaid and add pan and zoom controls ([#1647](https://github.com/readmeio/markdown/issues/1647)) ([4253abd](https://github.com/readmeio/markdown/commit/4253abdcce80e3296b0b5ab96938269241eb1300))
* **contexts:** move copyButtons into a shared render config context ([#1654](https://github.com/readmeio/markdown/issues/1654)) ([ad67380](https://github.com/readmeio/markdown/commit/ad67380346bb3355dce207295c6e84289c36d84d)), closes [#1647](https://github.com/readmeio/markdown/issues/1647)

## Version 15.11.0
### ✨ New & Improved

* **mdxish:** add a micromark tokenizer for the <NoTranslate> tag ([#1651](https://github.com/readmeio/markdown/issues/1651)) ([9713447](https://github.com/readmeio/markdown/commit/97134470c70e9362a4f5cfca24b98bc7301fc061)), closes [#1645](https://github.com/readmeio/markdown/issues/1645) [#1652](https://github.com/readmeio/markdown/issues/1652) [#1645](https://github.com/readmeio/markdown/issues/1645)
* **mdxish:** add inline <NoTranslate> do-not-translate tag ([#1645](https://github.com/readmeio/markdown/issues/1645)) ([374d0b5](https://github.com/readmeio/markdown/commit/374d0b50d0b5c9c8320e93f990587ae24d955d0a)), closes [#1651](https://github.com/readmeio/markdown/issues/1651) [#1652](https://github.com/readmeio/markdown/issues/1652)
* **mdxish:** parse, render and save the <NoTranslate> tag ([#1652](https://github.com/readmeio/markdown/issues/1652)) ([fbb9223](https://github.com/readmeio/markdown/commit/fbb9223c7e9fc5ac88f678902a3a622f84e79cca)), closes [#1651](https://github.com/readmeio/markdown/issues/1651) [#1645](https://github.com/readmeio/markdown/issues/1645)

## Version 15.10.1
### 🛠 Fixes & Updates

* **cards:** scroll a fixed-column grid inside itself instead of widening the page ([#1648](https://github.com/readmeio/markdown/issues/1648)) ([46a6fa2](https://github.com/readmeio/markdown/commit/46a6fa2a62848e4ca47a385f20050abe43e10db9)), closes [readmeio/readme#21752](https://github.com/readmeio/readme/issues/21752)
* stop an empty list line rendering as a doubled bullet in view mode ([#1660](https://github.com/readmeio/markdown/issues/1660)) ([b5aaf71](https://github.com/readmeio/markdown/commit/b5aaf71fa008edec7ced4063d8d8a6f6b51ad375))

## Version 15.10.0
### ✨ New & Improved

* **mdxish:** RM-18626 support custom heading anchors with {[#id](https://github.com/readmeio/markdown/issues/id)} ([#1640](https://github.com/readmeio/markdown/issues/1640)) ([acac14f](https://github.com/readmeio/markdown/commit/acac14f1e6ba372d728c9407ac713441460af2a9)), closes [readmeio/ai#1309](https://github.com/readmeio/ai/issues/1309)

## Version 15.9.4
### 🛠 Fixes & Updates

* **variables:** resolve {user.*} syntax in markdown image alt text ([#1639](https://github.com/readmeio/markdown/issues/1639)) ([b132c85](https://github.com/readmeio/markdown/commit/b132c8580801214ee5d209423f6d1aced812b6e4)), closes [#1638](https://github.com/readmeio/markdown/issues/1638) [#1638](https://github.com/readmeio/markdown/issues/1638)
* **variables:** resolve <<variable>> syntax in markdown image alt text ([#1638](https://github.com/readmeio/markdown/issues/1638)) ([86347af](https://github.com/readmeio/markdown/commit/86347af16f03d8262b794b9cebfae80fa28b9e1b)), closes [#1639](https://github.com/readmeio/markdown/issues/1639)

## Version 15.9.3
### 🛠 Fixes & Updates

* **mdxish:** resolve variables in composite attribute expressions ([#1646](https://github.com/readmeio/markdown/issues/1646)) ([8bcbe26](https://github.com/readmeio/markdown/commit/8bcbe2668daa74819a7ba2eb500930fc169d2dee))

## Version 15.9.2
### 🛠 Fixes & Updates

* **deps:** bump source-map-js from 1.2.1 to 1.2.2 ([#1635](https://github.com/readmeio/markdown/issues/1635)) ([849cc34](https://github.com/readmeio/markdown/commit/849cc34f97a1c8dacf8d4d92c8061922b0e3467c))
* **html-block:** stop rerunning scripts on every rerender ([#1641](https://github.com/readmeio/markdown/issues/1641)) ([66098a5](https://github.com/readmeio/markdown/commit/66098a550be57ac51ab67e309dd27181f75e64e9)), closes [readmeio/readme#21367](https://github.com/readmeio/readme/issues/21367)
* **accordion:** stop Safari showing a second dropdown arrow ([#1644](https://github.com/readmeio/markdown/issues/1644)) ([895b165](https://github.com/readmeio/markdown/commit/895b1656585f49edcd27eaa2f0d479f7c8284f13))

## Version 15.9.1
### 🛠 Fixes & Updates

* **mdxish:** keep cleared callout icons cleared and color fa icons in view mode ([#1632](https://github.com/readmeio/markdown/issues/1632)) ([15377f9](https://github.com/readmeio/markdown/commit/15377f9df1ab4fd59543a22349955d5713d90668)), closes [readmeio/readme#21330](https://github.com/readmeio/readme/issues/21330) [readmeio/readme#21330](https://github.com/readmeio/readme/issues/21330)
* **mdxish:** keep reparseSource stamp on tables nested in components ([#1631](https://github.com/readmeio/markdown/issues/1631)) ([fc5b2ab](https://github.com/readmeio/markdown/commit/fc5b2ab04ea8dadb9d31bb0ebd4dc544a0ab078e))
* **mdxish:** map table positions through blockquote and list prefixes ([#1634](https://github.com/readmeio/markdown/issues/1634)) ([02ca7d4](https://github.com/readmeio/markdown/commit/02ca7d42a4a637a809849364e6a613fdf548e48d)), closes [#1631](https://github.com/readmeio/markdown/issues/1631)

## Version 15.9.0
### ✨ New & Improved

* **mdxish:** round-trip table column widths through JSX <Table> ([#1619](https://github.com/readmeio/markdown/issues/1619)) ([76dfe93](https://github.com/readmeio/markdown/commit/76dfe93567cd24b3b5200d9cae7ff0cd18c58fad))

### 🛠 Fixes & Updates

* **mdxish:** render html blocks escaped in safeMode ([#1629](https://github.com/readmeio/markdown/issues/1629)) ([c48ce6e](https://github.com/readmeio/markdown/commit/c48ce6e29dab6841ad6b602e003ac39e88b5f2ae))

## Version 15.8.0
### ✨ New & Improved

* add opt-in sanitize option to strip script tags ([#1574](https://github.com/readmeio/markdown/issues/1574)) ([bf61853](https://github.com/readmeio/markdown/commit/bf61853ed38ac4dce12d9c1d458b60acc9eb0af2)), closes [readmeio/readme#20204](https://github.com/readmeio/readme/issues/20204)

### 🛠 Fixes & Updates

* **callout:** keep code block and columns gap from doubling inside callouts ([#1628](https://github.com/readmeio/markdown/issues/1628)) ([71fb43e](https://github.com/readmeio/markdown/commit/71fb43e9faf8f902d8d84a8aa84bf294a76b5d8f)), closes [#1627](https://github.com/readmeio/markdown/issues/1627)

## Version 15.7.3
### 🛠 Fixes & Updates

* **callout:** space margin-less blocks like tables inside callouts ([#1627](https://github.com/readmeio/markdown/issues/1627)) ([5668182](https://github.com/readmeio/markdown/commit/5668182667ba3ec7d47a835552e15139d7b184c4))

## Version 15.7.2
### 🛠 Fixes & Updates

* **callout:** keep list-leading body beside the floated icon ([#1624](https://github.com/readmeio/markdown/issues/1624)) ([fd64bad](https://github.com/readmeio/markdown/commit/fd64bad90c45649eb43b61f78453bf7bfd161f99)), closes [#825](https://github.com/readmeio/markdown/issues/825)

## Version 15.7.1
### 🛠 Fixes & Updates

* **mdxish:** keep components under list items claimed across lazy lines ([#1621](https://github.com/readmeio/markdown/issues/1621)) ([1a7e823](https://github.com/readmeio/markdown/commit/1a7e823d4af206ba324424153f2d32e577f2581f))
* **MdxishEditor:** self closing components under a list having its closing tag trimmed  ([#1622](https://github.com/readmeio/markdown/issues/1622)) ([0e1e8fd](https://github.com/readmeio/markdown/commit/0e1e8fdb78bbb0392ce3327d39c6a91663e050c4)), closes [#1621](https://github.com/readmeio/markdown/issues/1621)

## Version 15.7.0
### ✨ New & Improved

* **MdxishEditor:** retain lowercase <table> syntax during serialization ([#1620](https://github.com/readmeio/markdown/issues/1620)) ([7457885](https://github.com/readmeio/markdown/commit/7457885ebe103fac32919d1cd453920becf9204c))
* show three heading levels in the table of contents ([#1615](https://github.com/readmeio/markdown/issues/1615)) ([474c005](https://github.com/readmeio/markdown/commit/474c005934c952ce46afea6f4a4cb8c62f200d24))

## Version 15.6.0
### ✨ New & Improved

* **mdxish:** serialize parser-produced trees through the mdxish dialect ([#1618](https://github.com/readmeio/markdown/issues/1618)) ([7986e7d](https://github.com/readmeio/markdown/commit/7986e7d98785eee18c5a052ca064c702a0e5ce82)), closes [readmeio/ai#1130](https://github.com/readmeio/ai/issues/1130)

## Version 15.5.2
### 🛠 Fixes & Updates

* **mdxish:** keep multi-line JSX expressions in one block ([#1609](https://github.com/readmeio/markdown/issues/1609)) ([5cbdafd](https://github.com/readmeio/markdown/commit/5cbdafd5d668a10918d7040f61aa51c9223363a7))
* resolve variables inside single-line block HTML tags ([#1614](https://github.com/readmeio/markdown/issues/1614)) ([08c0b50](https://github.com/readmeio/markdown/commit/08c0b50505223a61f0ee70d5001f2d204b89b2e8))

## Version 15.5.1
### 🛠 Fixes & Updates

* **mdxish:** keep inline <Image> inline under the tailwind wrapper ([#1616](https://github.com/readmeio/markdown/issues/1616)) ([9e9772f](https://github.com/readmeio/markdown/commit/9e9772f64144e8032380d5c57d98d538527821b8))
* repair broken table follow-up ([#1613](https://github.com/readmeio/markdown/issues/1613)) ([87b62b8](https://github.com/readmeio/markdown/commit/87b62b8193528aa8ec2ca5e42ebfc8c79ea64625))

## Version 15.5.0
### ✨ New & Improved

* **tabs:** restart GIF playback when a tab is selected ([#1606](https://github.com/readmeio/markdown/issues/1606)) ([59b7d72](https://github.com/readmeio/markdown/commit/59b7d7270eb419cd1e4b401e12fdbff438b1a032))

### 🛠 Fixes & Updates

* **mdxish:** harden mdx attribute regex & removed unused transformers ([#1610](https://github.com/readmeio/markdown/issues/1610)) ([1720cf1](https://github.com/readmeio/markdown/commit/1720cf1a6e2c94d0971253881c9d50e449d11c8c))
* keep escaped block markers in GFM table cells in roundtrips ([#1607](https://github.com/readmeio/markdown/issues/1607)) ([5f436d5](https://github.com/readmeio/markdown/commit/5f436d53b9650009e4fa6ef4a1e4ad6f0352f0c2)), closes [#1546](https://github.com/readmeio/markdown/issues/1546)
* **mdxish:** resolve components and user variables in expression scope ([#1603](https://github.com/readmeio/markdown/issues/1603)) ([1f308a7](https://github.com/readmeio/markdown/commit/1f308a7df3f4fcfdd2460efd4f696c02283bee30))

## Version 15.4.0
### ✨ New & Improved

* support scoping the dark: variant to a root selector in tailwindCompiler ([#1608](https://github.com/readmeio/markdown/issues/1608)) ([df0f409](https://github.com/readmeio/markdown/commit/df0f4092bb2bc4e382cef300d603e17f8c165a50)), closes [#1596](https://github.com/readmeio/markdown/issues/1596)

## Version 15.3.0
### ✨ New & Improved

* **mdxish:** optional support for new line breaks ([#1602](https://github.com/readmeio/markdown/issues/1602)) ([9c7f6c5](https://github.com/readmeio/markdown/commit/9c7f6c5b7cdb0e59c69904e02bc524b1dcaae7af))
* **mdxish:** render deprecated html tags instead of dropping them ([#1599](https://github.com/readmeio/markdown/issues/1599)) ([8f76c28](https://github.com/readmeio/markdown/commit/8f76c2806286ad2ed856a122ba31c09452cc7909))

## Version 15.2.1
### 🛠 Fixes & Updates

* **mdxish:** anchor serialization throwing when there are readme node children ([#1601](https://github.com/readmeio/markdown/issues/1601)) ([635ca8f](https://github.com/readmeio/markdown/commit/635ca8fe4c6dadb8fe14bbe25fea32759063abb4))

## Version 15.2.0
### ✨ New & Improved

* preserve per-list bullet markers in mdxishMdastToMd ([#1595](https://github.com/readmeio/markdown/issues/1595)) ([2a453bd](https://github.com/readmeio/markdown/commit/2a453bd9adfe91f6c93a21b25eda31fc7906ddde))

### 🛠 Fixes & Updates

* **deps:** patch Dependabot security vulnerabilities ([#1600](https://github.com/readmeio/markdown/issues/1600)) ([14fbea0](https://github.com/readmeio/markdown/commit/14fbea010bc74baca2ecee630595b04bbcb82a2a))
* **mdxish:** repair mistaken table closers ([#1597](https://github.com/readmeio/markdown/issues/1597)) ([c82dfec](https://github.com/readmeio/markdown/commit/c82dfec92041fbff1bcba30a4ceeb98b5ca64118))

## Version 15.1.0
### ✨ New & Improved

* update dark mode mixin ([#1596](https://github.com/readmeio/markdown/issues/1596)) ([ee22605](https://github.com/readmeio/markdown/commit/ee226051d78a249e5deba1b48a8b913a265f8607))

### 🛠 Fixes & Updates

* **mdxish:** bound loose-emphasis normalization scans to stay linear ([#1594](https://github.com/readmeio/markdown/issues/1594)) ([09f5022](https://github.com/readmeio/markdown/commit/09f502250c032b72689ee9a9b4782b987befe3da))

## Version 15.0.2
### 🛠 Fixes & Updates

* **editor:** add spacing between items inside of tabs ([#1590](https://github.com/readmeio/markdown/issues/1590)) ([a1dbd12](https://github.com/readmeio/markdown/commit/a1dbd1251012eb4e2586ac64053abc7f4c4f85d8))
* propagate safeMode thru components ([#1593](https://github.com/readmeio/markdown/issues/1593)) ([87761af](https://github.com/readmeio/markdown/commit/87761afbe4c62d2389f5a27d480ef3ff1db59f6b))
* resolve attribute expressions without executing them ([#1585](https://github.com/readmeio/markdown/issues/1585)) ([50441cf](https://github.com/readmeio/markdown/commit/50441cf2d18de26f824ecc8849f2687edb990406))
* support structured user variables ([#1488](https://github.com/readmeio/markdown/issues/1488)) ([279c200](https://github.com/readmeio/markdown/commit/279c200077010290432056d5857e67415080cfd4)), closes [mdx-renderer#317](https://github.com/readmeio/mdx-renderer/issues/317)

## Version 15.0.1
### 🛠 Fixes & Updates

* **mdxish:** improve perf of parsing large HTMLBlocks ([#1578](https://github.com/readmeio/markdown/issues/1578)) ([def4f92](https://github.com/readmeio/markdown/commit/def4f92a74f9cd4254eed964a6ff5c3e5cab3b69))
* stripped bullet list indent in a jsx block  ([#1583](https://github.com/readmeio/markdown/issues/1583)) ([feed88f](https://github.com/readmeio/markdown/commit/feed88fe6162e3cf8bdaafead13f4699c9882881))

## Version 15.0.0
### ⚠ BREAKING CHANGES

* ** consumers must now install `@readme/syntax-highlighter`
v16 themselves; anyone on v15 or earlier must upgrade. `feat!` →
released as a major so the change is visible in semver.

## 🧪 QA tips

- [ ] `npm run build` succeeds (sh resolved via devDependency); the
emitted `dist` still contains only a bare
`require("@readme/syntax-highlighter")` — **zero** CodeMirror
`defineMode`.
- [ ] Test suite passes standalone.
- [ ] Consumer side (readme monorepo v16 PR to follow): once this
republishes, `npm ls @readme/syntax-highlighter` shows the nested
markdown copy gone, and the `readme-markdown` Hub chunk sheds its
CodeMirror modes (measured ~126 KB brotli).

## 📸 Screenshot or Loom

N/A — dependency/packaging change, no runtime or UI impact. Verified via
bundle measurement (see QA tips).

### ✨ New & Improved

* move @readme/syntax-highlighter to a peer dependency ([#1570](https://github.com/readmeio/markdown/issues/1570)) ([ceecb8a](https://github.com/readmeio/markdown/commit/ceecb8a53b245ef75a3df9cb92df96b42fded30a))

### 🛠 Fixes & Updates

* **mdxish:** only decode semicolon-less entities the HTML spec allows ([#1580](https://github.com/readmeio/markdown/issues/1580)) ([810b2e5](https://github.com/readmeio/markdown/commit/810b2e5ada36123b6cd0551732a9f52a58d39430)), closes [#1359](https://github.com/readmeio/markdown/issues/1359) [#160World](https://github.com/readmeio/markdown/issues/160World) [#xa0World](https://github.com/readmeio/markdown/issues/xa0World)
* **mdxish:** resolve variables in component attributes ([#1584](https://github.com/readmeio/markdown/issues/1584)) ([fcb2ab5](https://github.com/readmeio/markdown/commit/fcb2ab509e966df5456578021b067c34e22af9ea))

## Version 14.14.2
### 🛠 Fixes & Updates

* **mdxish:** don't serialise GFM tables -> JSX because of line breaks ([#1577](https://github.com/readmeio/markdown/issues/1577)) ([1ef7f10](https://github.com/readmeio/markdown/commit/1ef7f109bd54ddb44ccb6f184a4ee12813f9f70b))

## Version 14.14.1
### 🛠 Fixes & Updates

* **mdxish:** render raw tables preceded by text ([#1569](https://github.com/readmeio/markdown/issues/1569)) ([7640fa4](https://github.com/readmeio/markdown/commit/7640fa412fba4b418ddf1434f998db26a3e99d95))
* **mdxish:** stamp re-parsed component bodies with their source  ([#1576](https://github.com/readmeio/markdown/issues/1576)) ([e0a007c](https://github.com/readmeio/markdown/commit/e0a007cb11af50d4237b22e305a0d7cbf09f54db))
* **mdxish:** unify sub-pipelines & remove dead indentation logic ([#1568](https://github.com/readmeio/markdown/issues/1568)) ([2fd82e3](https://github.com/readmeio/markdown/commit/2fd82e3ac2b464190b2f7365635371b1afb0f84d)), closes [#1566](https://github.com/readmeio/markdown/issues/1566) [#1566](https://github.com/readmeio/markdown/issues/1566) [#1566](https://github.com/readmeio/markdown/issues/1566)

## Version 14.14.0
### ✨ New & Improved

* add htmlToMarkdown for converting HTML fragments to markdown ([#1559](https://github.com/readmeio/markdown/issues/1559)) ([ef6df0f](https://github.com/readmeio/markdown/commit/ef6df0fa2f5f6474e0d9426836d904c9c53657dc))
* **mdxish:** disable 4+ code conversion commonmark behaviour ([#1566](https://github.com/readmeio/markdown/issues/1566)) ([2583f38](https://github.com/readmeio/markdown/commit/2583f385e045459620aef42e4011d8baad7ba1b3))

## Version 14.13.2
### 🛠 Fixes & Updates

* **llm context:** add Code & Architecture Conventions, update stale context documents ([#1561](https://github.com/readmeio/markdown/issues/1561)) ([ea00b9c](https://github.com/readmeio/markdown/commit/ea00b9cb92aa0de5349693bf8922d26da3586829))
* **styles:** block spacing lost inside reusable content ([#1565](https://github.com/readmeio/markdown/issues/1565)) ([8b21d45](https://github.com/readmeio/markdown/commit/8b21d45dd893a37a68d8d270c926b72bd88e59a7))
* **mdxish:** claim non-type-6 HTML wrapper tags so blank-line islands don't fragment into code ([#1564](https://github.com/readmeio/markdown/issues/1564)) ([2de2933](https://github.com/readmeio/markdown/commit/2de2933de576b786401b974032111bf2ffa6da64))

## Version 14.13.1
### 🛠 Fixes & Updates

* consistent spacing for components nested inside Accordions ([#1560](https://github.com/readmeio/markdown/issues/1560)) ([3d8f17e](https://github.com/readmeio/markdown/commit/3d8f17e259d0f64124826484bd88a8b92d197272))
* **mdxish:** parse code samples nested in <ol>/<li>/<details> ([#1562](https://github.com/readmeio/markdown/issues/1562)) ([8866688](https://github.com/readmeio/markdown/commit/88666885d27595c46fafcac0bf028de396b8a90d))

## Version 14.13.0
### ✨ New & Improved

* Add MDXComponent processor, to preserve whitespace and prevent … ([#1544](https://github.com/readmeio/markdown/issues/1544)) ([940dedf](https://github.com/readmeio/markdown/commit/940dedf07c81c205aab826697fbb92e957555c73))
* allow Card to take a LinkComponent ([#1558](https://github.com/readmeio/markdown/issues/1558)) ([1478d38](https://github.com/readmeio/markdown/commit/1478d384e376cd1aaaff796572f0e9ec936caa11)), closes [readmeio/readme#19773](https://github.com/readmeio/readme/issues/19773)

### 🛠 Fixes & Updates

* **mdxish:** keep inline SVG/MathML whole ([#1557](https://github.com/readmeio/markdown/issues/1557)) ([63204b8](https://github.com/readmeio/markdown/commit/63204b843612681757b0b3046c4a323d3caadbd0))

## Version 14.12.1
### 🛠 Fixes & Updates

* ignore standalone carriage returns as hard breaks ([#1555](https://github.com/readmeio/markdown/issues/1555)) ([8d8505e](https://github.com/readmeio/markdown/commit/8d8505e0e7ce2a52bca8e2e58841b872c002dd39))
* **mdxish:** keep tab-indented HTML from fragmenting into code blocks ([#1556](https://github.com/readmeio/markdown/issues/1556)) ([86559de](https://github.com/readmeio/markdown/commit/86559deb0f9b009ef00d77869e627cf7435b9f3b))

## Version 14.12.0
### ✨ New & Improved

* **mdxish:** parse markdown inside single-line HTML tags ([#1554](https://github.com/readmeio/markdown/issues/1554)) ([6933b0b](https://github.com/readmeio/markdown/commit/6933b0b1702c6531a0a13b740c1d98d6d869625d))

### 🛠 Fixes & Updates

* defer mermaid download until a diagram is present ([#1537](https://github.com/readmeio/markdown/issues/1537)) ([c113dfe](https://github.com/readmeio/markdown/commit/c113dfec2e2aaa88ba5ddfc028c25c65a9c4d6ea))
* **mdxish:** expressions in tables breaking row structure ([#1553](https://github.com/readmeio/markdown/issues/1553)) ([3c3e371](https://github.com/readmeio/markdown/commit/3c3e371d9b4156b983acebdb1b6fc255c47302f4)), closes [#1532](https://github.com/readmeio/markdown/issues/1532)
* **mdxish:** keep <HTMLBlock> opaque so nested tables don’t crash the page ([#1549](https://github.com/readmeio/markdown/issues/1549)) ([47db557](https://github.com/readmeio/markdown/commit/47db557401e7fd0acb4587213e8f16bf7bf5264f)), closes [#0062df](https://github.com/readmeio/markdown/issues/0062df)
* **mdxish:** keep nested tables whole in component bodies ([#1550](https://github.com/readmeio/markdown/issues/1550)) ([9b3e255](https://github.com/readmeio/markdown/commit/9b3e255c7c659a8d20bbbc7d74f7bf8927bdb978))
* **mdxish:** keep tables whole when their closer has stray whitespace ([#1551](https://github.com/readmeio/markdown/issues/1551)) ([aa1b1b4](https://github.com/readmeio/markdown/commit/aa1b1b425f95159963eafdd5ef3001092f42ffdd))
* **mdxish:** recognize indented fenced code in component bodies ([#1552](https://github.com/readmeio/markdown/issues/1552)) ([7dfad6d](https://github.com/readmeio/markdown/commit/7dfad6d0f3ad53fcdc4b1d9fb7353f6a09b9b420))

## Version 14.11.5
### 🛠 Fixes & Updates

* **mdxishTags:** capture components inside HTML blocks  ([#1547](https://github.com/readmeio/markdown/issues/1547)) ([06d84d5](https://github.com/readmeio/markdown/commit/06d84d5a179fda95f055ab3e42b68f2fa4ed5c7f))
* **mdxish:** parse indented markdown inside plain html wrappers ([#1545](https://github.com/readmeio/markdown/issues/1545)) ([522275a](https://github.com/readmeio/markdown/commit/522275a7eec9257836891689893df02189993d79)), closes [#1344](https://github.com/readmeio/markdown/issues/1344)
* **mdxish:** stop escaping intraword underscores on serialization ([#1546](https://github.com/readmeio/markdown/issues/1546)) ([571f839](https://github.com/readmeio/markdown/commit/571f839e9369af286bc784bc03a688e4a7f3e107))

## Version 14.11.4
### 🛠 Fixes & Updates

* **mdxish:** parse tables markdown when inside html tags ([#1540](https://github.com/readmeio/markdown/issues/1540)) ([2719687](https://github.com/readmeio/markdown/commit/271968754a01d0ed07bdeeadade83d33b77a33c0)), closes [#1532](https://github.com/readmeio/markdown/issues/1532)
* **mdxish:** preserve invalid-HTML nesting from evaluated JSX expressions ([#1538](https://github.com/readmeio/markdown/issues/1538)) ([67aa719](https://github.com/readmeio/markdown/commit/67aa719f3708e14b389ab5d2f97a5a5fdef1ab47)), closes [#1532](https://github.com/readmeio/markdown/issues/1532)
* **mdxish:** render tables with tag-crossing emphasis and multiple per-cell defects ([#1539](https://github.com/readmeio/markdown/issues/1539)) ([67ca8d6](https://github.com/readmeio/markdown/commit/67ca8d6136da4d8ccaa69a02d048a17ca4623a5c))
* **tabs:** tailwind styles not applied initially on hidden tabs ([#1543](https://github.com/readmeio/markdown/issues/1543)) ([9499ed3](https://github.com/readmeio/markdown/commit/9499ed3b7dce79c56f4958dedfb50953a3f7dfaf))

## Version 14.11.3
### 🛠 Fixes & Updates

* **mdxish:** escape stray `<` in table cells ([#1535](https://github.com/readmeio/markdown/issues/1535)) ([807f61a](https://github.com/readmeio/markdown/commit/807f61abfd59da03191164fcdb4817b08217ad4a))
* esm statements in JSX component child text crash rendering ([#1541](https://github.com/readmeio/markdown/issues/1541)) ([6347bab](https://github.com/readmeio/markdown/commit/6347babfd067574726c37400750331a26dcbd045))
* extract HTMLBlocks before parsing in stripComments ([#1506](https://github.com/readmeio/markdown/issues/1506)) ([2c65c3f](https://github.com/readmeio/markdown/commit/2c65c3f9080812674d68e2294dbdc0bc54e70c8a)), closes [#1439](https://github.com/readmeio/markdown/issues/1439)
* release workflow breakage from npm engine drift ([#1542](https://github.com/readmeio/markdown/issues/1542)) ([2288aa7](https://github.com/readmeio/markdown/commit/2288aa7f560d59c79b87d35f3ffb47d1f0075890))

## Version 14.11.2
### 🛠 Fixes & Updates

* keep TOC auto-scroll local to the TOC scroller so it can't cancel page scroll ([#1536](https://github.com/readmeio/markdown/issues/1536)) ([d377768](https://github.com/readmeio/markdown/commit/d377768a17f1b6b788edc24723559ff7de26961c)), closes [#1503](https://github.com/readmeio/markdown/issues/1503) [#1503](https://github.com/readmeio/markdown/issues/1503) [#1503](https://github.com/readmeio/markdown/issues/1503) [readmeio/readme#19561](https://github.com/readmeio/readme/issues/19561)

## Version 14.11.1
### 🛠 Fixes & Updates

* **mdxish:** preserve <style> blocks, style objects, and .map() JSX carried over from MDX ([#1532](https://github.com/readmeio/markdown/issues/1532)) ([1886f43](https://github.com/readmeio/markdown/commit/1886f433ed01c3534937263cf8037e9fbe48b091))
* **mdxish:** preserve blank-line paragraph breaks inside table cells ([#1534](https://github.com/readmeio/markdown/issues/1534)) ([2bb4646](https://github.com/readmeio/markdown/commit/2bb4646e5e72f341895976923d97df95b5ee5643))

## Version 14.11.0
### ✨ New & Improved

* **mdxish:** replace brace-escaping preprocessing with lenient expression tokenizer ([#1531](https://github.com/readmeio/markdown/issues/1531)) ([5c5a57c](https://github.com/readmeio/markdown/commit/5c5a57c4632903fcbee174105fc0f0e3532f7c31))
* **mdxish:** support library imports in declarations ([#1530](https://github.com/readmeio/markdown/issues/1530)) ([fa6ee97](https://github.com/readmeio/markdown/commit/fa6ee97050d1b0e615d262a4ac0eea55d2e52cfd))

### 🛠 Fixes & Updates

* correct exports map ordering ([#1529](https://github.com/readmeio/markdown/issues/1529)) ([08a63dd](https://github.com/readmeio/markdown/commit/08a63ddc477b4221033febd994ab7e78321d0d11))

## Version 14.10.3
### 🛠 Fixes & Updates

* **mdxish:** ensure inline html tags with expressions stay inline ([#1528](https://github.com/readmeio/markdown/issues/1528)) ([f32f4e9](https://github.com/readmeio/markdown/commit/f32f4e9568e9673162c45a8ede0f16319fd0f59a))
* **mdxish:** inline Anchor/Glossary with expression attrs render as plain text ([#1525](https://github.com/readmeio/markdown/issues/1525)) ([3355f7c](https://github.com/readmeio/markdown/commit/3355f7c19573c0a0ae0efdd7358ac36e76c06be2))
* normalize youtube url in Embed ([#1524](https://github.com/readmeio/markdown/issues/1524)) ([190e711](https://github.com/readmeio/markdown/commit/190e711d6fe5a5fae6774bdf495b05f67bdc6a6c))

## Version 14.10.2
### 🛠 Fixes & Updates

* **mdxish:** restore correct end position for fully-consumed nested component blocks ([#1527](https://github.com/readmeio/markdown/issues/1527)) ([e0a276c](https://github.com/readmeio/markdown/commit/e0a276c297080392dd1b9d87b44205a3dba371db)), closes [#1519](https://github.com/readmeio/markdown/issues/1519)

## Version 14.10.1
### 🛠 Fixes & Updates

* **mdxish:** allow empty lines inside export declarations ([#1517](https://github.com/readmeio/markdown/issues/1517)) ([0856591](https://github.com/readmeio/markdown/commit/0856591b8ecb0c39d6fd7b234a1d184012614ece))
* **mdxish:** component sharing a line with trailing text duplicates the trailing content ([#1519](https://github.com/readmeio/markdown/issues/1519)) ([de14adf](https://github.com/readmeio/markdown/commit/de14adf0491e46112db4ae92fa5f8dbc61048d31))
* **mdxish:** keep parsed style object when merging raw hast props ([#1504](https://github.com/readmeio/markdown/issues/1504)) ([d94d9ff](https://github.com/readmeio/markdown/commit/d94d9ff419e4988e08c64e808c06a1f9c1b572e3)), closes [#C346FF](https://github.com/readmeio/markdown/issues/C346FF)
* **mdxish:** preserve already-cased component props ([#1522](https://github.com/readmeio/markdown/issues/1522)) ([36e4a2c](https://github.com/readmeio/markdown/commit/36e4a2c29389672908b0750d13dd2ba63b4b0353))
* **images:** preserve captions on images in MDX ([#1516](https://github.com/readmeio/markdown/issues/1516)) ([be379aa](https://github.com/readmeio/markdown/commit/be379aabf4844b49e127f341247aa584d5c30f69))

## Version 14.10.0
### ✨ New & Improved

* **mdxish:** always compile callouts to JSX in mdxishMdastToMd ([#1498](https://github.com/readmeio/markdown/issues/1498)) ([bbbd46b](https://github.com/readmeio/markdown/commit/bbbd46b7d43ae346d0ad694bb0fa457bc1fe70b2)), closes [#17745](https://github.com/readmeio/markdown/issues/17745) [#1492](https://github.com/readmeio/markdown/issues/1492)

### 🛠 Fixes & Updates

* **deps:** bump actions/checkout from 6 to 7 ([#1523](https://github.com/readmeio/markdown/issues/1523)) ([effa29d](https://github.com/readmeio/markdown/commit/effa29dea0e07c761ac24456448d8ad729037dc6))

## Version 14.9.0
### ✨ New & Improved

* export `extractToc` ([#1520](https://github.com/readmeio/markdown/issues/1520)) ([83dfcde](https://github.com/readmeio/markdown/commit/83dfcde967cbd893d56b81179bb6c998c8b22918))

### 🛠 Fixes & Updates

* auto scroll toc when active item out of view ([#1503](https://github.com/readmeio/markdown/issues/1503)) ([57206e8](https://github.com/readmeio/markdown/commit/57206e82c81daa0cfbc432df2e45cc1cce96bd0a))
* **mdxish:** render user components inside <Table> ([#1499](https://github.com/readmeio/markdown/issues/1499)) ([a3a843a](https://github.com/readmeio/markdown/commit/a3a843ab6d2e303601d8c48b18c09bd7a08105bd))
* **mdxish:** stop lone leading dash from becoming list in magic block cells ([#1496](https://github.com/readmeio/markdown/issues/1496)) ([48c136e](https://github.com/readmeio/markdown/commit/48c136ebdd9bd3980a9e062c897857572c0cfcb8))

## Version 14.8.1
### 🛠 Fixes & Updates

* **mdxish:** support JSX inside attribute expressions ([#1511](https://github.com/readmeio/markdown/issues/1511)) ([f04eb1b](https://github.com/readmeio/markdown/commit/f04eb1baf6fd367c6b08c70dd0cea232b4e19811))

## Version 14.8.0
### ✨ New & Improved

* **Accordion:** support emoji icon ([#1492](https://github.com/readmeio/markdown/issues/1492)) ([facd3d7](https://github.com/readmeio/markdown/commit/facd3d7fda35793261539f82143609e9a2d5cab3))

### 🛠 Fixes & Updates

* adding a CODEOWNERS file ([7598e1d](https://github.com/readmeio/markdown/commit/7598e1d8abd8147e398f448e45bb9c5853d30869))
* dont animate toc on init ([#1521](https://github.com/readmeio/markdown/issues/1521)) ([627a82d](https://github.com/readmeio/markdown/commit/627a82df3a2716e7a296ddbf25e35e16c888a1b7))
* **gh/release:** update "sync next" step's ref ([#1515](https://github.com/readmeio/markdown/issues/1515)) ([ee3366d](https://github.com/readmeio/markdown/commit/ee3366deb2986774702107f5a34214b47ca6a646))

## Version 14.7.2
### 🛠 Fixes & Updates

* **images:** remove stacking vertical margins inside framed images ([#1510](https://github.com/readmeio/markdown/issues/1510)) ([e7f10fa](https://github.com/readmeio/markdown/commit/e7f10fad5b9a0e23d19acf516f47c6329f18badf))
* **images:** respect inline style width and height on <img> ([#1509](https://github.com/readmeio/markdown/issues/1509)) ([70ef92e](https://github.com/readmeio/markdown/commit/70ef92ebc2fbfb06bb9a54756d0033a1a1a33def))

## Version 14.7.1
### 🛠 Fixes & Updates

* **mdxish:** render table body rows when there's no <tbody> wrapper ([#1505](https://github.com/readmeio/markdown/issues/1505)) ([2e199a4](https://github.com/readmeio/markdown/commit/2e199a4384753d26827ea43e7bc9e5cbdd48e193))

## Version 14.7.0
### ✨ New & Improved

* **images:** allow non centered images to have caption ([#1502](https://github.com/readmeio/markdown/issues/1502)) ([15616ea](https://github.com/readmeio/markdown/commit/15616eafcc73008f2ef7f1b489da86e6f08639d8))

### 🛠 Fixes & Updates

* **mdxish:** <HTMLBlocks> inside <Table> not rendering ([#1484](https://github.com/readmeio/markdown/issues/1484)) ([3817fa1](https://github.com/readmeio/markdown/commit/3817fa1e97ff8daa5d6c2fa3f0f7f4d0b4ba7e70)), closes [#1455](https://github.com/readmeio/markdown/issues/1455)
* **mdxish:** normalize spacing for blank-line-split table tags ([#1493](https://github.com/readmeio/markdown/issues/1493)) ([f162158](https://github.com/readmeio/markdown/commit/f16215889f73e3edf3ef71b1b0c06d0f059696d2))

## Version 14.6.0
### ✨ New & Improved

* **images:** add wrap attr to control text wrapping ([#1491](https://github.com/readmeio/markdown/issues/1491)) ([c59f990](https://github.com/readmeio/markdown/commit/c59f990906501ba84da5b5fe255d1b4784121629))

### 🛠 Fixes & Updates

* margins for inline images ([#1508](https://github.com/readmeio/markdown/issues/1508)) ([7c9bf70](https://github.com/readmeio/markdown/commit/7c9bf703f4ad3a53eb56d8f6291edefe93dedce1)), closes [#1440](https://github.com/readmeio/markdown/issues/1440)

## Version 14.5.0
### ✨ New & Improved

* updated typography ([#1440](https://github.com/readmeio/markdown/issues/1440)) ([4d16039](https://github.com/readmeio/markdown/commit/4d16039973929fc0974a889407b0614afc798704))

### 🛠 Fixes & Updates

* **mdxish:** escape backslashes in expressions in table cells ([#1485](https://github.com/readmeio/markdown/issues/1485)) ([0f9caf4](https://github.com/readmeio/markdown/commit/0f9caf4f63dcf6923665bf2844904931fce62073))
* make heading clear floating align properties ([#1483](https://github.com/readmeio/markdown/issues/1483)) ([e1c6853](https://github.com/readmeio/markdown/commit/e1c68530c710793fd2be636b8f686540c8d1811b))
* **images:** properly clamp framed images ([#1490](https://github.com/readmeio/markdown/issues/1490)) ([78267f6](https://github.com/readmeio/markdown/commit/78267f62df6a581d1bf94df59803932442bafa6e))

## Version 14.4.1
### 🛠 Fixes & Updates

* **mdxish:** handle orphan void closers in JSX table cells ([#1482](https://github.com/readmeio/markdown/issues/1482)) ([f6ac7e7](https://github.com/readmeio/markdown/commit/f6ac7e769eaba565575352a96fb0a2665c6b5fda)), closes [#1480](https://github.com/readmeio/markdown/issues/1480) [post-#1480](https://github.com/readmeio/post-/issues/1480) [#1480](https://github.com/readmeio/markdown/issues/1480)
* **mdxish:** skip image block promotion inside inline only parents ([#1481](https://github.com/readmeio/markdown/issues/1481)) ([db44e72](https://github.com/readmeio/markdown/commit/db44e723cf9c48100b9c15fe25ba7decc0de6901))
* **callouts:** stop default theme from polluting nested callout styles ([#1487](https://github.com/readmeio/markdown/issues/1487)) ([5c807b1](https://github.com/readmeio/markdown/commit/5c807b15dc86667b9e9d5a6aa1c24eef4472409f))

## Version 14.4.0
### ✨ New & Improved

* add image frame ([#1478](https://github.com/readmeio/markdown/issues/1478)) ([a752a8b](https://github.com/readmeio/markdown/commit/a752a8bb534b9080650b0a59bf6fe9b6ab20b37f))
* add new update downstream deps workflow ([#1475](https://github.com/readmeio/markdown/issues/1475)) ([94f9ded](https://github.com/readmeio/markdown/commit/94f9ded3fbdbf8a53a0ef607a9236ab402224b88))

### 🛠 Fixes & Updates

* **mdxish:** preserve raw-content HTML tags when unclosed on a line ([#1477](https://github.com/readmeio/markdown/issues/1477)) ([56df062](https://github.com/readmeio/markdown/commit/56df06261dd268d2b3ae6f055bad4e231a7c1d3d))
* **mdx:** prevent mdx from crashing when Tabs is given only 1 child ([#1479](https://github.com/readmeio/markdown/issues/1479)) ([363ba7c](https://github.com/readmeio/markdown/commit/363ba7cadb1a028e2dbe91ef44034469bd53efb1))
* **mdxish:** stop orphan closer tags from breaking table parsing ([#1480](https://github.com/readmeio/markdown/issues/1480)) ([b6afc85](https://github.com/readmeio/markdown/commit/b6afc8588f926f5c4d73760e7863144b05d4b7d4)), closes [#1465](https://github.com/readmeio/markdown/issues/1465)
* **mdxish:** terminal custom component breaks page rendering ([#1455](https://github.com/readmeio/markdown/issues/1455)) ([ec3962f](https://github.com/readmeio/markdown/commit/ec3962f1a16bb6ede8e0b275e3707ea0d40fecb2))

## Version 14.3.0
### ✨ New & Improved

* **mdxish:** support MDX export declarations ([#1470](https://github.com/readmeio/markdown/issues/1470)) ([04d4e5e](https://github.com/readmeio/markdown/commit/04d4e5edb41967c1eaa90719ec999ed24024865f))

### 🛠 Fixes & Updates

* render iframe/youtube/pdf/jsfiddle embeds without embedly html ([#1476](https://github.com/readmeio/markdown/issues/1476)) ([2f651c6](https://github.com/readmeio/markdown/commit/2f651c6a6d4d19870791faf7106d9ed4e9e446e8))
* **TailwindStyle:** skip redundant traversal and avoid unnecessary r… ([#1413](https://github.com/readmeio/markdown/issues/1413)) ([0a8c14a](https://github.com/readmeio/markdown/commit/0a8c14a34a87aee41c06b63c0aef9b36b1228235)), closes [#1404](https://github.com/readmeio/markdown/issues/1404)

## Version 14.2.6
### 🛠 Fixes & Updates

* **mdxish:** bail orphaned `<Tag>` openers before they eat sibling blocks ([#1474](https://github.com/readmeio/markdown/issues/1474)) ([55285f8](https://github.com/readmeio/markdown/commit/55285f86514e636eb2f51cf6078120cd0cd8b5d3))
* **mdxish:** keep JSX Callout body in body slot only in roundtrip ([#1468](https://github.com/readmeio/markdown/issues/1468)) ([1b3fce1](https://github.com/readmeio/markdown/commit/1b3fce1e81c067928345c0ed9f23e348e4af2010))
* **mdxish:** keep md images inline when in tableCells ([#1469](https://github.com/readmeio/markdown/issues/1469)) ([e7a2c64](https://github.com/readmeio/markdown/commit/e7a2c647460cfcb0bc114d3158a4030d28186410))
* **mdxish:** skip variable resolution in Mermaid code blocks ([#1459](https://github.com/readmeio/markdown/issues/1459)) ([62d973a](https://github.com/readmeio/markdown/commit/62d973a261c1b0c8bb993000678338f10c9f4b5c))

## Version 14.2.5
### 🛠 Fixes & Updates

* **mdxish:** support unclosed tags in JSX table cells ([#1465](https://github.com/readmeio/markdown/issues/1465)) ([c83a777](https://github.com/readmeio/markdown/commit/c83a777fe6af250758d1d397218d4cbabfa25b6a)), closes [create-response#createresponse](https://github.com/readmeio/create-response/issues/createresponse) [create-response#createresponse](https://github.com/readmeio/create-response/issues/createresponse) [#x20](https://github.com/readmeio/markdown/issues/x20)

## Version 14.2.4
### 🛠 Fixes & Updates

* dont normalize emphasis syntax within html code elements ([#1471](https://github.com/readmeio/markdown/issues/1471)) ([db1f88f](https://github.com/readmeio/markdown/commit/db1f88f09575e696ee522a3fb8c33bc394f61e17))
* **mdxish:** render Image captions containing entity-encoded JSX ([#1461](https://github.com/readmeio/markdown/issues/1461)) ([d6c7e61](https://github.com/readmeio/markdown/commit/d6c7e61e88b53ecd598393417abae44aff4efaf1)), closes [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22) [#x22](https://github.com/readmeio/markdown/issues/x22)

## Version 14.2.3
### 🛠 Fixes & Updates

* code elements stripped from td elements ([#1466](https://github.com/readmeio/markdown/issues/1466)) ([ac1a45d](https://github.com/readmeio/markdown/commit/ac1a45d8a5c8ab056e5f0c9abd85049b45ff2480))
* don't parse content of <code> elements in table cells ([#1467](https://github.com/readmeio/markdown/issues/1467)) ([130fb0b](https://github.com/readmeio/markdown/commit/130fb0b01cdbfa959f623bbbd991792150550789))

## Version 14.2.2
### 🛠 Fixes & Updates

* **mdxish:** decode html entities in jsx attribute values ([#1462](https://github.com/readmeio/markdown/issues/1462)) ([0e202e1](https://github.com/readmeio/markdown/commit/0e202e150e4f6b35623452fc3ebd0ba5249d72c1)), closes [#128679](https://github.com/readmeio/markdown/issues/128679) [#128679](https://github.com/readmeio/markdown/issues/128679)
* mdx resolves internal links server side ([#1456](https://github.com/readmeio/markdown/issues/1456)) ([5b9702b](https://github.com/readmeio/markdown/commit/5b9702bfe08a6e12feaa649daee23de723d6fef8))
* **mdxish:** preserve attributes on raw <table> rows/cells ([#1463](https://github.com/readmeio/markdown/issues/1463)) ([98c9dbc](https://github.com/readmeio/markdown/commit/98c9dbc001d23b8f21a8cb130fa38fdd4cd6da9d)), closes [#1403](https://github.com/readmeio/markdown/issues/1403)

## Version 14.2.1
### 🛠 Fixes & Updates

* **mdxish:** table rendering fixes to reallow legacy variables, MDX error fallback, and headers without row ([#1458](https://github.com/readmeio/markdown/issues/1458)) ([94b587b](https://github.com/readmeio/markdown/commit/94b587b038e358f462b95d5893ac1ec4258872b1))

## Version 14.2.0
### ✨ New & Improved

* **MDX:** add optional hard breaks option ([#1406](https://github.com/readmeio/markdown/issues/1406)) ([e1d80ef](https://github.com/readmeio/markdown/commit/e1d80eff139ebd5f24132048768cc175d100e51b))

### 🛠 Fixes & Updates

* **mdxish:** scope \n unescaping in HTMLBlock content ([#1457](https://github.com/readmeio/markdown/issues/1457)) ([4af0d2d](https://github.com/readmeio/markdown/commit/4af0d2de6a34e38f3c7a04e832b5490e70a215a4))

## Version 14.1.4
### 🛠 Fixes & Updates

* **mdxish:** handle lowercase <table> the same way as <Table> ([#1403](https://github.com/readmeio/markdown/issues/1403)) ([5582947](https://github.com/readmeio/markdown/commit/55829472acdf98cc60cdf5626aeea1dbffd25429))
* **Callout:** only apply callout title style to headings ([#1454](https://github.com/readmeio/markdown/issues/1454)) ([98986fe](https://github.com/readmeio/markdown/commit/98986fe9c0f4d1f228cb8ee46f40927da3b908e3))
* **mdxish:** render markdown after unclosed block-level HTML in table cells ([#1453](https://github.com/readmeio/markdown/issues/1453)) ([8cf6313](https://github.com/readmeio/markdown/commit/8cf6313a11d47e7035cc2c3c122c2b1006a6314a))

## Version 14.1.3
### 🛠 Fixes & Updates

* **mdxish:** consecutive magic blocks not rendering if they have html tags in their content ([#1452](https://github.com/readmeio/markdown/issues/1452)) ([4b2ffbf](https://github.com/readmeio/markdown/commit/4b2ffbf43d93fed9dc8d86c82f64cfda6c2006ce))

## Version 14.1.2
### 🛠 Fixes & Updates

* **mdxish:** gemoji & expressions not rendering in components ([#1449](https://github.com/readmeio/markdown/issues/1449)) ([1d6f315](https://github.com/readmeio/markdown/commit/1d6f315f871b92dfec9f43998d79a35154ec3ebf)), closes [#1447](https://github.com/readmeio/markdown/issues/1447)
* **mdxish:** move node-level transformers after MDX component re-parse ([#1450](https://github.com/readmeio/markdown/issues/1450)) ([ea23e7e](https://github.com/readmeio/markdown/commit/ea23e7e05d7f5552ca0a37f695df62b4099a7c02)), closes [#1447](https://github.com/readmeio/markdown/issues/1447) [#1449](https://github.com/readmeio/markdown/issues/1449)
* preserve target attribute on links ([#1443](https://github.com/readmeio/markdown/issues/1443)) ([6ae279e](https://github.com/readmeio/markdown/commit/6ae279e95cccdb9c52eb89a4ad76a010034b0536))

## Version 14.1.1
### 🛠 Fixes & Updates

* DRY up some test helpers ([#1437](https://github.com/readmeio/markdown/issues/1437)) ([f761248](https://github.com/readmeio/markdown/commit/f7612485e5abe6181bef4a5013df29e79781d748))
* **mdxish:** preserve multi-paragraph table cells ([#1445](https://github.com/readmeio/markdown/issues/1445)) ([c821b2d](https://github.com/readmeio/markdown/commit/c821b2d77ca3ddaf874c5a8516a69823a915cbb4))
* use magic block tokenizer when parsing JSX component children ([#1447](https://github.com/readmeio/markdown/issues/1447)) ([51b22a9](https://github.com/readmeio/markdown/commit/51b22a94557a1641657d02fc3f68bde8b53be23b)), closes [#1429](https://github.com/readmeio/markdown/issues/1429)

## Version 14.1.0
### ⚠ BREAKING CHANGES

* **mdxish:** AST nodes
- We can't just use safeMode because we still need the inline
expressions to be parsed as expression nodes, so there still needs to be
an expression parsing

## 🎯 What does this PR do?

### ✨ New & Improved

* **mdxish:** remove jsx attribute expression preprocessing ([#1429](https://github.com/readmeio/markdown/issues/1429)) ([9545472](https://github.com/readmeio/markdown/commit/954547277fc95719b0fab92510f4103a22c528a3)), closes [#1426](https://github.com/readmeio/markdown/issues/1426)

### 🛠 Fixes & Updates

* add readme components tests ([#1434](https://github.com/readmeio/markdown/issues/1434)) ([72ea080](https://github.com/readmeio/markdown/commit/72ea08051b368506989e293e467e3973da42d8a3)), closes [#1354](https://github.com/readmeio/markdown/issues/1354)
* **deps:** bump actions/upload-artifact from 5 to 7 ([#1417](https://github.com/readmeio/markdown/issues/1417)) ([3ca6d32](https://github.com/readmeio/markdown/commit/3ca6d322831d257f87565bd3b0e82a39669cf0cb))
* **mdxish:** legacy glossary syntax in callout title crashing ([#1441](https://github.com/readmeio/markdown/issues/1441)) ([9d1b18b](https://github.com/readmeio/markdown/commit/9d1b18bace4548288abd9c1b9e9937e3d8b7d394))

## Version 14.0.0
### ⚠ BREAKING CHANGES

* **mdxish:** magic blocks), the parser had no way to recognize `{/* ... */}`
as a single expression

> [!NOTE]
> Technically, introducing the flow construct of the `mdxExpression`
would partly fix this issue but we cannot do this because it would break
magic block parsing. magic blocks usually contain `{ \n \n }` JSON
payloads, and the flow construct would eat them before the magic block
tokenizer got a chance to run.

created a dedicated `jsxComment` micromark tokenizer for JSX comments.
enabled for all branches instead of being gated by `newEditorTypes`.

> [!NOTE]
In the future as a follow up, we can work in integrating this new
tokenizer and fully removing the `removeJSXComments` preprocessing step.
similar to what we do in the `stripComments`

## 🧪 QA tips

Try pasting this in the editor (both rich and raw):
```
{/* Dropbox hosted. What was it?

[block:image]
{
  "images": [
    {
      "image": [
        "https://paper-attachments.dropboxusercontent.com/s_924615C008BE616D2ABE30441190A9401D739971D9AD94E8B5B46A426C5F05E8_1683123013834_Dev+Dash+-+hero+docs+shot.png",
        null,
        "The My Developers page in your ReadMe project dashboard"
      ],
      "align": "center",
      "border": true,
      "caption": "The My Developers page in your ReadMe project dashboard"
    }
  ]
}
[/block]

*/}
```
It should be treated as one big comment block instead of a rendered
image.

## 📸 Screenshot or Loom


https://github.com/user-attachments/assets/9b619f54-3d6e-456f-83be-27d4076a7a3a

### ✨ New & Improved

* **mdxish:** add micromark tokenizer for MDX component parsing ([#1426](https://github.com/readmeio/markdown/issues/1426)) ([a77707d](https://github.com/readmeio/markdown/commit/a77707dfd74495088a742773ec57203c0442a3f6))
* move numbered lists for 1 -> a -> i ([#1438](https://github.com/readmeio/markdown/issues/1438)) ([7e614d4](https://github.com/readmeio/markdown/commit/7e614d46d0c0b0889d84e9c9c1267baa728ed193))

### 🛠 Fixes & Updates

* **mdxish:** properly parse JSX comments in editor deserialization ([#1419](https://github.com/readmeio/markdown/issues/1419)) ([95e1969](https://github.com/readmeio/markdown/commit/95e1969ecc1d4b5aae99cfaab44bdbc8a084151a))

## Version 13.8.5
### 🛠 Fixes & Updates

* actually fix toc links with query params ([#1436](https://github.com/readmeio/markdown/issues/1436)) ([b59ce5f](https://github.com/readmeio/markdown/commit/b59ce5fb0cf928c6d5ee2088f690dbe3e4d2d597))
* **mdxish:** fix FA Emojis in Callouts ([#1421](https://github.com/readmeio/markdown/issues/1421)) ([f7caa3e](https://github.com/readmeio/markdown/commit/f7caa3e51fca387f056abb1062e091efbfa8620e))
* **mdxish:** preserve blank lines in JSX table parsing to fix roundtrip corruption ([#1430](https://github.com/readmeio/markdown/issues/1430)) ([9fa040c](https://github.com/readmeio/markdown/commit/9fa040c120be5687b48a79776959e2659a556708)), closes [#1371](https://github.com/readmeio/markdown/issues/1371)
* proper spacing in empty callouts ([#1433](https://github.com/readmeio/markdown/issues/1433)) ([97b8a41](https://github.com/readmeio/markdown/commit/97b8a41ab2b0aa85007f78ce6e41e52ae42c9c4c))
* scope link color inheritance to headings ([#1432](https://github.com/readmeio/markdown/issues/1432)) ([cd78a62](https://github.com/readmeio/markdown/commit/cd78a625dda6d56269c5ac096a8be08b463415d9))

## Version 13.8.4
### 🛠 Fixes & Updates

* **mdxish:** Add compact heading preprocessor ([#1428](https://github.com/readmeio/markdown/issues/1428)) ([f20d1d0](https://github.com/readmeio/markdown/commit/f20d1d04ffed3d1e8d42fb6cc920ba139031b9f2))
* toc refresh on load ([#1435](https://github.com/readmeio/markdown/issues/1435)) ([b850b5a](https://github.com/readmeio/markdown/commit/b850b5a8064cda0d462c32493d467917d79ca230))

## Version 13.8.3
### 🛠 Fixes & Updates

* **mdxish:** fix magic block table parsing and variable handling in editor ([#1420](https://github.com/readmeio/markdown/issues/1420)) ([20f207a](https://github.com/readmeio/markdown/commit/20f207a16f65b3b649c8d5dc55f26634cbdafdaa))
* fix nested callout styling being overriden ([#1427](https://github.com/readmeio/markdown/issues/1427)) ([308d051](https://github.com/readmeio/markdown/commit/308d051054f12732949d4a03ae7b906f5ab5383b))
* id not appending to url on click ([#1431](https://github.com/readmeio/markdown/issues/1431)) ([62651cd](https://github.com/readmeio/markdown/commit/62651cddce9784f8cc8f9e55445a9a83bbf12cf6))

## Version 13.8.2
### 🛠 Fixes & Updates

* **mdxish:** handle user vars on standalone lines in tables ([#1423](https://github.com/readmeio/markdown/issues/1423)) ([96dbf84](https://github.com/readmeio/markdown/commit/96dbf84c4e7d825f96b7a0d5ce9389393e4a6804)), closes [#1403](https://github.com/readmeio/markdown/issues/1403)
* toc readme integration errors ([#1425](https://github.com/readmeio/markdown/issues/1425)) ([0e769e5](https://github.com/readmeio/markdown/commit/0e769e578b5eecf5f342d2ae79ac151dfc6bb3f9))

## Version 13.8.1
### 🛠 Fixes & Updates

* pin npm to 22.22.1 ([#1424](https://github.com/readmeio/markdown/issues/1424)) ([ebf47bd](https://github.com/readmeio/markdown/commit/ebf47bd3e9fbd5894bf2017e860fbe1cbe521599))
* toc feedback from pr ([#1422](https://github.com/readmeio/markdown/issues/1422)) ([2e2a1e7](https://github.com/readmeio/markdown/commit/2e2a1e785a942f91d87c6c0969b5bfe29e315e9a))

## Version 13.8.0
### ✨ New & Improved

* add animated toc ([#1392](https://github.com/readmeio/markdown/issues/1392)) ([9789929](https://github.com/readmeio/markdown/commit/9789929125072d98aa1b15d5c5b2c9d346f5d70c))

## Version 13.7.4
### 🛠 Fixes & Updates

* **mdxish:** add gemoji support to api-header title parser ([#1416](https://github.com/readmeio/markdown/issues/1416)) ([2cc0e00](https://github.com/readmeio/markdown/commit/2cc0e00b32a1bde006fe178a7bb9a1a176f8e1bf))
* **mdxish:** allow rendering consecutive emojis ([#1390](https://github.com/readmeio/markdown/issues/1390)) ([8e60477](https://github.com/readmeio/markdown/commit/8e60477fc78eb3f640291039e0c9e0d55e2f961e))
* **mdxish:** correctly deserialize figure html and serialize non basic JSX tables ([#1409](https://github.com/readmeio/markdown/issues/1409)) ([9b923eb](https://github.com/readmeio/markdown/commit/9b923eb433ab549c23af719cb6760a841131f9be))
* guard against empty Glossary tag causing crash ([#1408](https://github.com/readmeio/markdown/issues/1408)) ([930161d](https://github.com/readmeio/markdown/commit/930161dfbb106d2bfa9725926b5a395eef5f2604))
* **mdxish:** self closing html tags enclosing the content after it ([#1380](https://github.com/readmeio/markdown/issues/1380)) ([f3e9cd3](https://github.com/readmeio/markdown/commit/f3e9cd3f2f7a34a093f0ba63cb6b59cec201cf04))

## Version 13.7.3
### 🛠 Fixes & Updates

* **#300:** apply Tailwind classes after loop ([#1412](https://github.com/readmeio/markdown/issues/1412)) ([4178977](https://github.com/readmeio/markdown/commit/41789773813e6534064451c579b03a4317091d54)), closes [#300](https://github.com/readmeio/markdown/issues/300) [#1404](https://github.com/readmeio/markdown/issues/1404)
* **mdxish:** don't parse markdown in api-header magic block titles ([#1405](https://github.com/readmeio/markdown/issues/1405)) ([cee8bc3](https://github.com/readmeio/markdown/commit/cee8bc3cf00bba783f88fe5347552cdf7861dde1))
* mermaid racing conditions when multiple diagrams are present ([#1385](https://github.com/readmeio/markdown/issues/1385)) ([81f2ad6](https://github.com/readmeio/markdown/commit/81f2ad61f55b54bc8fa0e98a5769f13c261fe3eb))

## Version 13.7.2
### 🛠 Fixes & Updates

* **TailwindStyle:** detect nested TailwindRoot elements on DOM updates ([#1404](https://github.com/readmeio/markdown/issues/1404)) ([8881be8](https://github.com/readmeio/markdown/commit/8881be81971a87fdf42c443852f77d4371c387a9))
* **mdxish:** move jsx table serialization from MdxishEditor into engine ([#1402](https://github.com/readmeio/markdown/issues/1402)) ([0f527ac](https://github.com/readmeio/markdown/commit/0f527acf12fd9c4322681944ed7cb505c0b72773))

## Version 13.7.1
### 🛠 Fixes & Updates

* **mdxish-editor:** add readme-anchor compiler ([#1383](https://github.com/readmeio/markdown/issues/1383)) ([026ee69](https://github.com/readmeio/markdown/commit/026ee69cf07fb9fc8f2c6344f441dc85ce0837a4))
* **mdxish-editor:** embed serialization missing data ([#1376](https://github.com/readmeio/markdown/issues/1376)) ([aa27e7c](https://github.com/readmeio/markdown/commit/aa27e7c64db607b6262e55932e8a69b7a43e404a))
* include types.d.ts in published package ([#1401](https://github.com/readmeio/markdown/issues/1401)) ([6d3ebd4](https://github.com/readmeio/markdown/commit/6d3ebd4d9c6cb06fa68f0a6497ed45f2310d432e)), closes [#1391](https://github.com/readmeio/markdown/issues/1391)
* refreshing our PR template with what we're using lately ([de3cbb5](https://github.com/readmeio/markdown/commit/de3cbb5019830d02b3fea41ffc16580ab106c34a))
* **ci:** stop running all tests twice ([#1395](https://github.com/readmeio/markdown/issues/1395)) ([81d5c44](https://github.com/readmeio/markdown/commit/81d5c44f715e93447e57a18757b7dc16fb159b29))
* **deps:** upgrading `flatted` to the latest release ([#1397](https://github.com/readmeio/markdown/issues/1397)) ([8dd55ec](https://github.com/readmeio/markdown/commit/8dd55ec854f4c4c0bee001ee45c25f4c17aeeeb0))
* **deps:** upgrading `ws` to the latest release ([#1400](https://github.com/readmeio/markdown/issues/1400)) ([30b97cf](https://github.com/readmeio/markdown/commit/30b97cf96f5b46201b19f711efd15cda3a6c665c))
* **deps-dev:** upgrading jest to v30 ([#1396](https://github.com/readmeio/markdown/issues/1396)) ([6a2dfc1](https://github.com/readmeio/markdown/commit/6a2dfc1c0b9fdc0e94cfa6030eaec798a4307e55))

## Version 13.7.0
### ✨ New & Improved

* export MDAST node interfaces ([#1391](https://github.com/readmeio/markdown/issues/1391)) ([489a71e](https://github.com/readmeio/markdown/commit/489a71e19b34f640595ce81e988dad631045186f))

### 🛠 Fixes & Updates

* **dev:** allow debugging mdast and hast in demo app ([#1377](https://github.com/readmeio/markdown/issues/1377)) ([bb634a1](https://github.com/readmeio/markdown/commit/bb634a1de3503052851fa787fc9c4d59b9d64565))
* **mdxish:** delete mdxish demo docs ([#1393](https://github.com/readmeio/markdown/issues/1393)) ([f96b109](https://github.com/readmeio/markdown/commit/f96b1098ded32b20aa571f142f052024d92e31c3))
* **mdxish:** fix pascalCaseTagPattern to allow internal > and < ([#1387](https://github.com/readmeio/markdown/issues/1387)) ([8104df4](https://github.com/readmeio/markdown/commit/8104df4fd23ca336d081e07700f0a65e59b993c6))
* **mdxish:** normalize image attributes in jsx-to-mdast transformer ([#1375](https://github.com/readmeio/markdown/issues/1375)) ([79c3714](https://github.com/readmeio/markdown/commit/79c3714eb8b48299676e29238fd60df58e8dcbd2))
* portal image lightbox overlay to document.body ([#1388](https://github.com/readmeio/markdown/issues/1388)) ([42412f1](https://github.com/readmeio/markdown/commit/42412f15a2c47d94e6044d39a27832cb17f13f2a))
* remove evaluateExpressions from mdast pipeline ([#1386](https://github.com/readmeio/markdown/issues/1386)) ([c145911](https://github.com/readmeio/markdown/commit/c14591128c659a8040fdb5efe15d3bc066498383))

## Version 13.6.3
### 🛠 Fixes & Updates

* **mdx:** issues with html in callout titles for mdx rendering ([#1384](https://github.com/readmeio/markdown/issues/1384)) ([4eba2fb](https://github.com/readmeio/markdown/commit/4eba2fbe3f3c0cde315dd6afcad47f074bfc0a88)), closes [#1362](https://github.com/readmeio/markdown/issues/1362)

## Version 13.6.2
### 🛠 Fixes & Updates

* **mdxish:** add support for multi code tabs in JSX tables ([#1382](https://github.com/readmeio/markdown/issues/1382)) ([9b402b6](https://github.com/readmeio/markdown/commit/9b402b6b051d59e7ef4216f52548a7a00e797a95))
* parse image captions as markdown instead of raw string ([#1379](https://github.com/readmeio/markdown/issues/1379)) ([1b18c11](https://github.com/readmeio/markdown/commit/1b18c11b6ef9c7f88912f6dcec270612137e416a)), closes [#x22](https://github.com/readmeio/markdown/issues/x22)
* remove space separator when in inline context like headings ([#1374](https://github.com/readmeio/markdown/issues/1374)) ([6daee7f](https://github.com/readmeio/markdown/commit/6daee7f7aecc7ccc990ae7e92e814a6113d793da))
* **mdxish:** strip newline from text inside components that's attached to closing tag ([#1381](https://github.com/readmeio/markdown/issues/1381)) ([aaf6690](https://github.com/readmeio/markdown/commit/aaf669088ca4888e3c5dc85d39429556ba15fb87)), closes [#RM-15614](https://github.com/readmeio/markdown/issues/RM-15614)

## Version 13.6.1
### 🛠 Fixes & Updates

* **mdxish:** parse <Table> as single token to prevent blank-line fragmentations ([#1371](https://github.com/readmeio/markdown/issues/1371)) ([ce73b7f](https://github.com/readmeio/markdown/commit/ce73b7f0db80ccfeaff367532c02c58d710a43a7))
* **mdxish:** variables in callout titles causing it to crash ([#1378](https://github.com/readmeio/markdown/issues/1378)) ([4006247](https://github.com/readmeio/markdown/commit/40062471c8e51cda8379ff5733216c0d9e4db2e5)), closes [#1362](https://github.com/readmeio/markdown/issues/1362)

## Version 13.6.0
### ✨ New & Improved

* correctly render block level elements in callout ([#1362](https://github.com/readmeio/markdown/issues/1362)) ([32040cb](https://github.com/readmeio/markdown/commit/32040cb618ad0a90c26df1f1699507fc4fa1c29e))

### 🛠 Fixes & Updates

* **mdxish-editor:** built in anchor component not deserializing to to a link in mdxish editor ([#1361](https://github.com/readmeio/markdown/issues/1361)) ([30e037d](https://github.com/readmeio/markdown/commit/30e037d6f763fc4fcc9ce2829ba339a82a50484a))
* **mdxish:** callout end tag rendering ([#1373](https://github.com/readmeio/markdown/issues/1373)) ([cad7594](https://github.com/readmeio/markdown/commit/cad759433cbcdd9b1b779e130a9b1c449c1ca437))
* **mdxish:** combine code tabs if separated by CLRF token \r\n ([#1372](https://github.com/readmeio/markdown/issues/1372)) ([2d8d267](https://github.com/readmeio/markdown/commit/2d8d26756965a3f0f146ccb1f43fd4a2a60eb87f))
* **mdxish:** Curly braces on separate lines cause render failure on MDXish ([#1364](https://github.com/readmeio/markdown/issues/1364)) ([d85e106](https://github.com/readmeio/markdown/commit/d85e1066ab58a7ea51cdf23f9a0f8b9efcac9d62))
* **mdxished:** Preserve embed type and dimensions when copy/pasting <Embed> blocks ([#1369](https://github.com/readmeio/markdown/issues/1369)) ([5af9623](https://github.com/readmeio/markdown/commit/5af9623013c5b7c628378a81d0b7e6d8902b9c23))

### 📘 Tests & Docs

* **xish:** add CLAUDE.md + processor flow overview docs ([#1370](https://github.com/readmeio/markdown/issues/1370)) ([b8d9e4c](https://github.com/readmeio/markdown/commit/b8d9e4cc7e8760236aca810f9376873cb0bb604a))

## Version 13.5.0
### ✨ New & Improved

* **mdxish:** add GFM checkbox compiler & parsing when there's whitespace ([#1368](https://github.com/readmeio/markdown/issues/1368)) ([5488cce](https://github.com/readmeio/markdown/commit/5488cce527dcf0b9e8b96354892feedb41bf56ca))
* create a comparison view between mdxish and rdmd in demo app ([#1363](https://github.com/readmeio/markdown/issues/1363)) ([506e884](https://github.com/readmeio/markdown/commit/506e8849a3d855701b52fe363fef07374829961b))

### 🛠 Fixes & Updates

* dont show backslash in unbalanced braces ([#1358](https://github.com/readmeio/markdown/issues/1358)) ([ae0b52e](https://github.com/readmeio/markdown/commit/ae0b52e66a0084df49a53b4de4e3224bbba81cfe))
* **mdxish:** inconsistent line break ([#1351](https://github.com/readmeio/markdown/issues/1351)) ([5398838](https://github.com/readmeio/markdown/commit/539883812492f2ef9c67d105a832de930ed6062e))
* normalize `&nbsp` that does not have semicolons ([#1359](https://github.com/readmeio/markdown/issues/1359)) ([c816270](https://github.com/readmeio/markdown/commit/c81627043c7bb9c3c11e87eb9a770911179b7399))
* **mdxish:** parse legacy variables in table magic blocks that's in html markdown ([#1367](https://github.com/readmeio/markdown/issues/1367)) ([2826a8e](https://github.com/readmeio/markdown/commit/2826a8e17d4cfab2e423293816c711e54530efd1))
* **mdxish:** stop using remark gfm for parsing html in table cell magic blocks ([#1366](https://github.com/readmeio/markdown/issues/1366)) ([f50ca9c](https://github.com/readmeio/markdown/commit/f50ca9ceb56d90ed11969d4974d49b849c254875))

## Version 13.4.0
### ✨ New & Improved

* **mdxish:** preserve jsx expressions in ast processor ([#1332](https://github.com/readmeio/markdown/issues/1332)) ([7704aaa](https://github.com/readmeio/markdown/commit/7704aaa1bc2b6c9e930b53d72b36ab5966a714b2))

### 🛠 Fixes & Updates

* focus on code copy button ([#1352](https://github.com/readmeio/markdown/issues/1352)) ([6853be1](https://github.com/readmeio/markdown/commit/6853be19fdd3f0eace794d8bbc6f0286d093b195))
* **stripComments:** not escape checkbox ([#1360](https://github.com/readmeio/markdown/issues/1360)) ([a4226c2](https://github.com/readmeio/markdown/commit/a4226c2252d869608290bee89584ff54b00f5dc5))
* preserve legacy syntax for legacy variables ([#1365](https://github.com/readmeio/markdown/issues/1365)) ([d735a99](https://github.com/readmeio/markdown/commit/d735a99ccdcab866c6f087841d746504a922e8fc))

## Version 13.3.0
### ✨ New & Improved

* **mdxish:** add legacy variable tokenizer ([#1339](https://github.com/readmeio/markdown/issues/1339)) ([8e8b11b](https://github.com/readmeio/markdown/commit/8e8b11b5c92d40af7d6c61bb91e40f027614fd57))
* add option to perserve variable syntax in plain text compiler ([#1345](https://github.com/readmeio/markdown/issues/1345)) ([5ab350e](https://github.com/readmeio/markdown/commit/5ab350e02be03e6c5485ce418429df7547399a31))
* **mdxish:** resolve variables in code blocks ([#1350](https://github.com/readmeio/markdown/issues/1350)) ([a6460f8](https://github.com/readmeio/markdown/commit/a6460f8ef8e5eaa96feccb0073eaa198f8920c27))
* **mdxish:** use variable name for heading slug generation ([#1340](https://github.com/readmeio/markdown/issues/1340)) ([61a97d3](https://github.com/readmeio/markdown/commit/61a97d33aa101dad1c9b0f7abb4b7042633d0e82))

## Version 13.2.0
### ✨ New & Improved

* **demo:** add a markdown view in demo app when stripComments is on ([#1348](https://github.com/readmeio/markdown/issues/1348)) ([a7a8726](https://github.com/readmeio/markdown/commit/a7a8726118140f7b1911b53076690bbaed69215f))
* extend regex to cover more cases ([#1338](https://github.com/readmeio/markdown/issues/1338)) ([3e8efc8](https://github.com/readmeio/markdown/commit/3e8efc8e188296ff4a74cb021d590c12ace94715))

### 🛠 Fixes & Updates

* **mdxish:** add missing toMarkdown extension for MDX expressions in stripComments ([#1347](https://github.com/readmeio/markdown/issues/1347)) ([02ddfce](https://github.com/readmeio/markdown/commit/02ddfce9537589c4d85c03fe3c8e905a7f6327a5))
* properly escape escaped chars when expression parsing fails ([#1325](https://github.com/readmeio/markdown/issues/1325)) ([136f7af](https://github.com/readmeio/markdown/commit/136f7af55d36628d8c167713129be7d3563a4641))
* **mdxish:** tone down empty line addition preprocessing after html blocks ([#1344](https://github.com/readmeio/markdown/issues/1344)) ([e4e7362](https://github.com/readmeio/markdown/commit/e4e736206336a9b2d9d48508aa457091402aeb4f)), closes [#1336](https://github.com/readmeio/markdown/issues/1336)

## Version 13.1.4
### 🛠 Fixes & Updates

* **mdxish:** builtin tabs component rendering ([#1346](https://github.com/readmeio/markdown/issues/1346)) ([7bd6c41](https://github.com/readmeio/markdown/commit/7bd6c416f7d54801224aad219d4bf157fda81af9))
* force release ([0352bd0](https://github.com/readmeio/markdown/commit/0352bd0e77763aeb0b8228ba22877e47b69085e0))
* **mdxish:** Unclosed curly brace and callout fail to render on MDXish ([#1333](https://github.com/readmeio/markdown/issues/1333)) ([dbca5fa](https://github.com/readmeio/markdown/commit/dbca5fa9ca302179f18f5fce8873cb9c4791ca6d))

## Version 13.1.3
### 🛠 Fixes & Updates

* **dev env:** add `stripComments` option ([#1342](https://github.com/readmeio/markdown/issues/1342)) ([721e028](https://github.com/readmeio/markdown/commit/721e0281edc15a24f95b7e460002bc8576281e27))
* **dev env:** pass glossary terms and variables to mdxish renderer ([#1341](https://github.com/readmeio/markdown/issues/1341)) ([62654b1](https://github.com/readmeio/markdown/commit/62654b1080ef311f5315f5a9edfabfec91116157))
* wrap empty Anchor in paragraph to prevent content loss ([#1330](https://github.com/readmeio/markdown/issues/1330)) ([8f431d4](https://github.com/readmeio/markdown/commit/8f431d47e1f1a1cdb83440e6516896b665115dca))

## Version 13.1.2
### 🛠 Fixes & Updates

* **magic blocks:** ensure newline characters processed as hard breaks ([#1329](https://github.com/readmeio/markdown/issues/1329)) ([bb37d62](https://github.com/readmeio/markdown/commit/bb37d627dd91765d48be22b085c3027a0e7b1ea0))
* fix callout magic blocks when rendered directly below a list item ([#1331](https://github.com/readmeio/markdown/issues/1331)) ([de2b82a](https://github.com/readmeio/markdown/commit/de2b82acb58d1115f1c75a30f878a9b35d8ea9c1))
* fix rendering content in table magic blocks ([#1318](https://github.com/readmeio/markdown/issues/1318)) ([0ea1cfc](https://github.com/readmeio/markdown/commit/0ea1cfc33c07c45d5e17a38d5f84b132a4cb61db))
* preserve recipe top level attributes in mdast ([#1324](https://github.com/readmeio/markdown/issues/1324)) ([98f466b](https://github.com/readmeio/markdown/commit/98f466b825a562b90af9a8d65aa00117731df08b))
* **stripComments:** properly pass in the micromark extensions ([#1335](https://github.com/readmeio/markdown/issues/1335)) ([7ec9d46](https://github.com/readmeio/markdown/commit/7ec9d46cb027efb4ca868f917185f7c948026443))
* **mdxish:** properly terminate html blocks ([#1336](https://github.com/readmeio/markdown/issues/1336)) ([d221861](https://github.com/readmeio/markdown/commit/d2218617a233463c82cce5d2be63175446058279))

## Version 13.1.1
### 🛠 Fixes & Updates

* active tab color ([#1326](https://github.com/readmeio/markdown/issues/1326)) ([d53af3f](https://github.com/readmeio/markdown/commit/d53af3f66196961397c4ae8efaca9316d74ad2b6))
* export `componentTagPattern` ([#1327](https://github.com/readmeio/markdown/issues/1327)) ([436be4f](https://github.com/readmeio/markdown/commit/436be4f01a3bdfa47ee17b7f49caa5fed77d0abd))

## Version 13.1.0
### ✨ New & Improved

* correctly parse more malformed syntaxes ([#1316](https://github.com/readmeio/markdown/issues/1316)) ([87330c0](https://github.com/readmeio/markdown/commit/87330c05912f600bff82a8a668eb6f8973ae8ce7)), closes [#1279](https://github.com/readmeio/markdown/issues/1279)
* **mdxish:** create mdxish safe mode ([#1323](https://github.com/readmeio/markdown/issues/1323)) ([2ef8816](https://github.com/readmeio/markdown/commit/2ef8816642d39897741f3450ee7df96132670ee2))

### 🛠 Fixes & Updates

* callout body using 2 blockquotes rendered as heading ([#1321](https://github.com/readmeio/markdown/issues/1321)) ([8b6fe88](https://github.com/readmeio/markdown/commit/8b6fe889f090d6e062f38b3c7f91103999ba3e13))
* extend plain to accept htmlblock from mdxish ([#1314](https://github.com/readmeio/markdown/issues/1314)) ([638e639](https://github.com/readmeio/markdown/commit/638e639ca7a6cdeb23502cc4f00f38646c58373f))

## Version 13.0.0
### ⚠ BREAKING CHANGES

* **magic-blocks:** paragraphs.

</details>  

## 🧬 QA & Testing
> [!IMPORTANT]
As creating micromark extensions is new in this repo, I reckon we need
to extensively test beforehand before pushing this. Here are some
testing files I used

[test-mdx-expressions.md](https://github.com/user-attachments/files/24859879/test-mdx-expressions.md)

[magic-blocks-comprehensive.md](https://github.com/user-attachments/files/24859881/magic-blocks-comprehensive.md)


- [Broken on production][prod].
- [Working in this PR app][demo].


[demo]: https://markdown-pr-PR_NUMBER.herokuapp.com
[prod]: https://SUBDOMAIN.readme.io
[icn]:
https://user-images.githubusercontent.com/886627/160426047-1bee9488-305a-4145-bb2b-09d8b757d38a.svg

### ✨ New & Improved

* add a readme-variable node compiler to `mdxishMdastToMd` ([#1317](https://github.com/readmeio/markdown/issues/1317)) ([eaaf77f](https://github.com/readmeio/markdown/commit/eaaf77f208c3cfb43c38b52c3dff0384632e23a0))
* **magic-blocks:** create a micromark tokenizer for magic blocks ([#1301](https://github.com/readmeio/markdown/issues/1301)) ([17c5625](https://github.com/readmeio/markdown/commit/17c562504f2dff849f3afcfad961172cac8234d9))
* support parsing and compiling jsx block syntax to the correct node type ([#1311](https://github.com/readmeio/markdown/issues/1311)) ([c83a819](https://github.com/readmeio/markdown/commit/c83a81906988d179780a33fbc85218174a22f7eb))

### 🛠 Fixes & Updates

* **mdxish:** code samples inside code block with underscores do not render correctly ([#1305](https://github.com/readmeio/markdown/issues/1305)) ([6f1d38b](https://github.com/readmeio/markdown/commit/6f1d38b1acb036f467ab4b852d772f463ae74e85))
* glossary tooltip does not cause horizontal overflow ([#1307](https://github.com/readmeio/markdown/issues/1307)) ([fe012f3](https://github.com/readmeio/markdown/commit/fe012f3170c9bc76f57fbfdcfc889a7010303537))
* image alignment in callout/blockquote, Image component for MDXish ([#1313](https://github.com/readmeio/markdown/issues/1313)) ([434252e](https://github.com/readmeio/markdown/commit/434252eb7853b7fa5cecc99bc1c1fcce24afc5d0))
* **mdxish:** prevent stray backtick from making everything into a codeblock ([#1322](https://github.com/readmeio/markdown/issues/1322)) ([946eac3](https://github.com/readmeio/markdown/commit/946eac3bcba765c72866b5864bd50af7852d1bc4))

## Version 12.2.0
### ✨ New & Improved

* **demo app:** add an MDXish option ([#1306](https://github.com/readmeio/markdown/issues/1306)) ([be94916](https://github.com/readmeio/markdown/commit/be94916a4bc800467860ac77236f59438ff7f442))
* add MDXish option for `stripComments` ([#1308](https://github.com/readmeio/markdown/issues/1308)) ([dd23d5f](https://github.com/readmeio/markdown/commit/dd23d5f41286f9375f986623e62d9e0325a2851d))

### 🛠 Fixes & Updates

* **sanitizeComments:** dont collapse all white space between code blocks ([#1310](https://github.com/readmeio/markdown/issues/1310)) ([45da2dd](https://github.com/readmeio/markdown/commit/45da2dd825242972bd93069646e07e8db9e4fa9c))
* resolve variables in TOC headings for MDX and MDXish ([#1292](https://github.com/readmeio/markdown/issues/1292)) ([cbccd0a](https://github.com/readmeio/markdown/commit/cbccd0ac9c08bb7349ae4034cf78ec1996743149))

## Version 12.1.1
### 🛠 Fixes & Updates

* **stripComments:** dont escape special markdown chars *, _, # ([#1267](https://github.com/readmeio/markdown/issues/1267)) ([73b7fca](https://github.com/readmeio/markdown/commit/73b7fca860465907da19ca2a708b993d536204fc))
* **mdxish:** escape unbalanced curly brackets ([#1300](https://github.com/readmeio/markdown/issues/1300)) ([6d988b0](https://github.com/readmeio/markdown/commit/6d988b05bd3066288144e916bb77404f9630be06))

## Version 12.1.0
### ✨ New & Improved

* **lib/plain:** remove MDX comments from plain text ([#1303](https://github.com/readmeio/markdown/issues/1303)) ([b5b63ad](https://github.com/readmeio/markdown/commit/b5b63ad167e681aa03f588ae57525994981b732a))

## Version 12.0.1
### 🛠 Fixes & Updates

* preserve blockquotes containing only an image ([#1304](https://github.com/readmeio/markdown/issues/1304)) ([860823d](https://github.com/readmeio/markdown/commit/860823d915000b00739baeed2e178fb3d6720901))

## Version 12.0.0
### ⚠ BREAKING CHANGES

* **mdxish:** the component tree.

**3. HTML Entity Decoding**
Because we introduced the double quotes, I needed to encode & decode
some special characters in the attributes so it doesn't split the
attributes nodes

**Before**
<img width="854" height="349" alt="Screenshot 2026-01-16 at 9 18 19 pm"
src="https://github.com/user-attachments/assets/a948297d-6d88-410c-8c38-6324dda1d260"
/>

**After**

https://github.com/user-attachments/assets/3973a605-eb30-4312-9029-5aa1f5aa9cb6

## 🧬 QA & Testing

- [Broken on production][prod].
- [Working in this PR app][demo].

1. In an mdxish project, create a custom component with some props
2. In a document, use the component while passing in template literal
prop. For example:
```
<MyComponent title={`Hello world`} />
```

[demo]: https://markdown-pr-PR_NUMBER.herokuapp.com
[prod]: https://SUBDOMAIN.readme.io
[icn]:
https://user-images.githubusercontent.com/886627/160426047-1bee9488-305a-4145-bb2b-09d8b757d38a.svg

### 🛠 Fixes & Updates

* allow parsing empty callouts like `>` without breaking ([#1260](https://github.com/readmeio/markdown/issues/1260)) ([98a8c65](https://github.com/readmeio/markdown/commit/98a8c65ea8d742fa62beeba92c811f4d6a0e972f))
* **mdxish:** fix rendering issues with `Code` magic blocks ([#1259](https://github.com/readmeio/markdown/issues/1259)) ([ea6e7bb](https://github.com/readmeio/markdown/commit/ea6e7bb7ee285d76eed884738f421b5262156cca))
* **mdxish:** process jsx attributes on custom components ([#1298](https://github.com/readmeio/markdown/issues/1298)) ([7f21a5e](https://github.com/readmeio/markdown/commit/7f21a5e38da9a920130305aa44f0626a22a2c917))
* **mdxish:** remove unused whitespace nodes when rehyping components ([#1297](https://github.com/readmeio/markdown/issues/1297)) ([33e868a](https://github.com/readmeio/markdown/commit/33e868aa9edac55bd3c0ce19f053d0e5b34f06c3))

## Version 11.15.0
### ✨ New & Improved

* correctly parse malformed table syntax ([#1293](https://github.com/readmeio/markdown/issues/1293)) ([dd40b2e](https://github.com/readmeio/markdown/commit/dd40b2ed0729934797a080fe42ae7706fc5fc174)), closes [#1279](https://github.com/readmeio/markdown/issues/1279) [#1279](https://github.com/readmeio/markdown/issues/1279) [#1279](https://github.com/readmeio/markdown/issues/1279)

### 🛠 Fixes & Updates

* **mdxish:** glossary and anchor components not inline ([#1294](https://github.com/readmeio/markdown/issues/1294)) ([96ca62e](https://github.com/readmeio/markdown/commit/96ca62ea022422c10f5072a398db485d262b665e))
* remove `isPlainText` ([#1302](https://github.com/readmeio/markdown/issues/1302)) ([c426816](https://github.com/readmeio/markdown/commit/c42681697cd1950d4ca364d15996a39d2574f34f))

## Version 11.14.1
### 🛠 Fixes & Updates

* exporting `isPlainText` from the library ([ba5a427](https://github.com/readmeio/markdown/commit/ba5a4270b84e214ba5ff79da9b9bded53823bb95))

## Version 11.14.0
### ✨ New & Improved

* creation of a new `isPlainText` utility ([#1295](https://github.com/readmeio/markdown/issues/1295)) ([84ef2a2](https://github.com/readmeio/markdown/commit/84ef2a289b34adbab88c40f18fb43f8784f37d88))

## Version 11.13.0
### ✨ New & Improved

* **mdxish:** add mermaid support ([#1284](https://github.com/readmeio/markdown/issues/1284)) ([3f73461](https://github.com/readmeio/markdown/commit/3f734613c0fc8fe39d97297dc6f920328e04ed4e))
* export mdxish ast processor ([#1289](https://github.com/readmeio/markdown/issues/1289)) ([ee4a4dc](https://github.com/readmeio/markdown/commit/ee4a4dc01a8b3d11e38f87af2ba3bb36334687da))
* **mdxish:** parse content in callout magic blocks ([#1287](https://github.com/readmeio/markdown/issues/1287)) ([43481b7](https://github.com/readmeio/markdown/commit/43481b7bfe1355a96a8f264f4858ac5674e52733))

### 🛠 Fixes & Updates

* Image borders are not rendering ([#1280](https://github.com/readmeio/markdown/issues/1280)) ([ff2ce93](https://github.com/readmeio/markdown/commit/ff2ce9375c95a147413cce3b11046953f178bbb8))
* prevent nested links when Anchor label looks like a URL ([#1283](https://github.com/readmeio/markdown/issues/1283)) ([cd6a491](https://github.com/readmeio/markdown/commit/cd6a491d07cb98b1577b6ba54fb79d310eca8a26)), closes [readmeio/readme#16851](https://github.com/readmeio/readme/issues/16851)

## Version 11.12.1
### 🛠 Fixes & Updates

* check not null before checking value in transformer ([#1291](https://github.com/readmeio/markdown/issues/1291)) ([decb5f4](https://github.com/readmeio/markdown/commit/decb5f4bcb4a1470908e62e6e33dcdb42480ccd7))
* **mdxish:** empty heading for callouts without a title ([#1285](https://github.com/readmeio/markdown/issues/1285)) ([126adbd](https://github.com/readmeio/markdown/commit/126adbd740184b25099be57f6ae8b8f3b174f8bb))
* **mdxish:** more complete component syntax extraction ([#1290](https://github.com/readmeio/markdown/issues/1290)) ([b017682](https://github.com/readmeio/markdown/commit/b017682a71969bbc6a9933cf78cbbe447277e9fa))
* **mdxish:** properly parse embed magic blocks ([#1258](https://github.com/readmeio/markdown/issues/1258)) ([8e8126a](https://github.com/readmeio/markdown/commit/8e8126a75c6dd1b20da5b66a889fd6202cb49d55))

## Version 11.12.0
### ✨ New & Improved

* **mdxish:** support tutorial tile in mdxish ([#1273](https://github.com/readmeio/markdown/issues/1273)) ([94c3753](https://github.com/readmeio/markdown/commit/94c37531993be78e847d494331e77f3f8dbc94ff))

### 🛠 Fixes & Updates

* space/line break got stripped in table cell ([#1288](https://github.com/readmeio/markdown/issues/1288)) ([223b6cf](https://github.com/readmeio/markdown/commit/223b6cf63450c6966dc232dda01811b321449856))

## Version 11.11.0
### ✨ New & Improved

* correctly parse malformed md syntax ([#1279](https://github.com/readmeio/markdown/issues/1279)) ([4bbd8fb](https://github.com/readmeio/markdown/commit/4bbd8fbb70ac1a5e96ebec2866957f34a88a33d0))

### 🛠 Fixes & Updates

* **mdxish:** can't render RC with snake_case name ([#1281](https://github.com/readmeio/markdown/issues/1281)) ([0e50d1c](https://github.com/readmeio/markdown/commit/0e50d1c03c0e964273b34f18ad8660421bc12495))
* **extractMagicBlocks:** ensure magic blocks are surrounded by newlines ([#1286](https://github.com/readmeio/markdown/issues/1286)) ([67a6914](https://github.com/readmeio/markdown/commit/67a6914ae3207584cee265c0b850977e9b6b95e9))
* **mdxish:** fix rendering callout from magic blocks ([#1275](https://github.com/readmeio/markdown/issues/1275)) ([171a5d8](https://github.com/readmeio/markdown/commit/171a5d89cc98ff25461e3f92a3c940895bd05bdc))
* **mdxish:** jsx braces not evaluating ([#1256](https://github.com/readmeio/markdown/issues/1256)) ([f9fe3b7](https://github.com/readmeio/markdown/commit/f9fe3b7bc7c467b923b6f00e2553f88569a5200a))

## Version 11.10.1
### 🛠 Fixes & Updates

* cardssssssss ([#1278](https://github.com/readmeio/markdown/issues/1278)) ([2066a8e](https://github.com/readmeio/markdown/commit/2066a8e2652636ee03b5d7449ca0a13441c65910)), closes [#1254](https://github.com/readmeio/markdown/issues/1254)

## Version 11.10.0
### ✨ New & Improved

* **mdxish:** support custom component tag extraction with mdxish syntax ([#1277](https://github.com/readmeio/markdown/issues/1277)) ([2974ccf](https://github.com/readmeio/markdown/commit/2974ccfb064da520cfad8dc93088a5e2cb9df31b))

## Version 11.9.4
### 🛠 Fixes & Updates

* **sanitizeComments:** handle magic block on the first line of document ([#1276](https://github.com/readmeio/markdown/issues/1276)) ([0a5ea94](https://github.com/readmeio/markdown/commit/0a5ea94c160524f510e74b01fa0804b6fbd92056))

## Version 11.9.3
### 🛠 Fixes & Updates

* card styles ([#1271](https://github.com/readmeio/markdown/issues/1271)) ([700f9ef](https://github.com/readmeio/markdown/commit/700f9ef1e716c1497b9f12a384b9cb793334afc6))

## Version 11.9.2
### 🛠 Fixes & Updates

* add release instructions ([#1261](https://github.com/readmeio/markdown/issues/1261)) ([92dc651](https://github.com/readmeio/markdown/commit/92dc651ca8a6a61c6b73b77197df7bd62cbcaea7))
* **mdxish:** parse table cells in magic blocks  ([#1255](https://github.com/readmeio/markdown/issues/1255)) ([0963562](https://github.com/readmeio/markdown/commit/0963562edac3676605cc517fc4512190a19cbb0c))
* unblock releases update docs ([#1268](https://github.com/readmeio/markdown/issues/1268)) ([e7e68fa](https://github.com/readmeio/markdown/commit/e7e68fa9d4830d39c8eee356159416f712c54b5c))
* update release for rdme v10 ([#1266](https://github.com/readmeio/markdown/issues/1266)) ([5859571](https://github.com/readmeio/markdown/commit/5859571cbbd80c77237f1ba0b97b9bc671a88439)), closes [#migrating-to-rdme9](https://github.com/readmeio/markdown/issues/migrating-to-rdme9)

## Version 11.9.1
### 🛠 Fixes & Updates

* **release:** add write perms ([#1265](https://github.com/readmeio/markdown/issues/1265)) ([1e491ae](https://github.com/readmeio/markdown/commit/1e491aeb03b5f825e1c476516e8243f0e20499b8))

## Version 11.9.0
### ✨ New & Improved

* card component ([#1254](https://github.com/readmeio/markdown/issues/1254)) ([b4f4095](https://github.com/readmeio/markdown/commit/b4f4095ba0495c316deccaba1e93e0e6b952fb6e))

### 🛠 Fixes & Updates

* update for new npm publishing procedure ([#1263](https://github.com/readmeio/markdown/issues/1263)) ([006b5d7](https://github.com/readmeio/markdown/commit/006b5d7b479211a18f8070d5cb1178d1fe7e7f9e))
* upgrade semantic-release to support OIDC ([#1264](https://github.com/readmeio/markdown/issues/1264)) ([3ee4f8d](https://github.com/readmeio/markdown/commit/3ee4f8d60a118e80db023890c5a7b9817f558d08))

## Version 11.8.2
### 🛠 Fixes & Updates

* correctly restore parse magic blocks in mdxish by updating normalisation regex ([#1252](https://github.com/readmeio/markdown/issues/1252)) ([8e9eeef](https://github.com/readmeio/markdown/commit/8e9eeef91e55884d55d521e9693cc79ee35953f5))

## Version 11.8.1
### 🛠 Fixes & Updates

* downgrade `mdast-util-mdx-expression` ([#1251](https://github.com/readmeio/markdown/issues/1251)) ([280eed2](https://github.com/readmeio/markdown/commit/280eed241df06858a02e094e34bdb36b50af6788))

## Version 11.8.0
### ✨ New & Improved

* **mdxish:** add new MDXish engine ([#1243](https://github.com/readmeio/markdown/issues/1243)) ([9e8f85f](https://github.com/readmeio/markdown/commit/9e8f85f0b2c014de5b779a477e7334f8adb55760)), closes [/github.com/readmeio/markdown/pull/1243#discussion_r2587081529](https://github.com/readmeio//github.com/readmeio/markdown/pull/1243/issues/discussion_r2587081529)

### 🛠 Fixes & Updates

* **stripComments:** preserve tabbed code blocks ([#1250](https://github.com/readmeio/markdown/issues/1250)) ([64e58ce](https://github.com/readmeio/markdown/commit/64e58ce29018b9163c473d8cbb7410242157cbe4))

## Version 11.7.7
### 🛠 Fixes & Updates

* **stripComments:** ensure extraction token is parsed block level ([#1246](https://github.com/readmeio/markdown/issues/1246)) ([30dbf7f](https://github.com/readmeio/markdown/commit/30dbf7f310e949b3bba3c8fd0af33ec7253bcba4)), closes [/github.com/readmeio/markdown/blob/0b855933dc24726142d822ba5e56b1507e6dc190/lib/stripComments.ts#L15-L48](https://github.com/readmeio//github.com/readmeio/markdown/blob/0b855933dc24726142d822ba5e56b1507e6dc190/lib/stripComments.ts/issues/L15-L48) [/github.com/readmeio/markdown/blob/0b855933dc24726142d822ba5e56b1507e6dc190/lib/utils/extractMagicBlocks.ts#L24-L26](https://github.com/readmeio//github.com/readmeio/markdown/blob/0b855933dc24726142d822ba5e56b1507e6dc190/lib/utils/extractMagicBlocks.ts/issues/L24-L26)

## Version 11.7.6
### 🛠 Fixes & Updates

* **deps:** bump actions/checkout from 5 to 6 ([#1241](https://github.com/readmeio/markdown/issues/1241)) ([2c36df2](https://github.com/readmeio/markdown/commit/2c36df227344cf4f69d35b748e2b8a10927d25d2)), closes [actions/checkout#2248](https://github.com/actions/checkout/issues/2248) [actions/checkout#2286](https://github.com/actions/checkout/issues/2286) [actions/checkout#2298](https://github.com/actions/checkout/issues/2298) [actions/checkout#2311](https://github.com/actions/checkout/issues/2311) [actions/checkout#2301](https://github.com/actions/checkout/issues/2301) [actions/checkout#2286](https://github.com/actions/checkout/issues/2286) [actions/checkout#2248](https://github.com/actions/checkout/issues/2248) [actions/checkout#2301](https://github.com/actions/checkout/issues/2301) [actions/checkout#2226](https://github.com/actions/checkout/issues/2226) [actions/checkout#2305](https://github.com/actions/checkout/issues/2305) [actions/checkout#1971](https://github.com/actions/checkout/issues/1971) [actions/checkout#1977](https://github.com/actions/checkout/issues/1977) [actions/checkout#2043](https://github.com/actions/checkout/issues/2043) [actions/checkout#2044](https://github.com/actions/checkout/issues/2044) [actions/checkout#2194](https://github.com/actions/checkout/issues/2194) [actions/checkout#2224](https://github.com/actions/checkout/issues/2224) [actions/checkout#2236](https://github.com/actions/checkout/issues/2236) [actions/checkout#1941](https://github.com/actions/checkout/issues/1941) [actions/checkout#1946](https://github.com/actions/checkout/issues/1946) [actions/checkout#1924](https://github.com/actions/checkout/issues/1924) [actions/checkout#1180](https://github.com/actions/checkout/issues/1180) [actions/checkout#1777](https://github.com/actions/checkout/issues/1777) [actions/checkout#1872](https://github.com/actions/checkout/issues/1872) [actions/checkout#1739](https://github.com/actions/checkout/issues/1739) [actions/checkout#1697](https://github.com/actions/checkout/issues/1697) [actions/checkout#1774](https://github.com/actions/checkout/issues/1774) [actions/checkout#1776](https://github.com/actions/checkout/issues/1776) [actions/checkout#1732](https://github.com/actions/checkout/issues/1732) [actions/checkout#1703](https://github.com/actions/checkout/issues/1703) [actions/checkout#1694](https://github.com/actions/checkout/issues/1694) [actions/checkout#1696](https://github.com/actions/checkout/issues/1696) [actions/checkout#1695](https://github.com/actions/checkout/issues/1695) [#2311](https://github.com/readmeio/markdown/issues/2311) [#2298](https://github.com/readmeio/markdown/issues/2298) [#2286](https://github.com/readmeio/markdown/issues/2286) [#2248](https://github.com/readmeio/markdown/issues/2248)
* **toc:** prevent misnamed mdx components from breaking TOC ([#1242](https://github.com/readmeio/markdown/issues/1242)) ([fcb5f7d](https://github.com/readmeio/markdown/commit/fcb5f7d13c797c0658e59bb5f13930a0de6e70c4))

## Version 11.7.5
### 🛠 Fixes & Updates

* **stripComments:** preserve legacy MD variables ([#1240](https://github.com/readmeio/markdown/issues/1240)) ([608eae7](https://github.com/readmeio/markdown/commit/608eae7085b7597d0323e221f48dfd93c6fec876))
* remove CODEOWNERS ([3f71007](https://github.com/readmeio/markdown/commit/3f7100778cc509720e042fb627bfa28db7d5044f))

## Version 11.7.4
### 🛠 Fixes & Updates

* migrating escaped html ([#1218](https://github.com/readmeio/markdown/issues/1218)) ([c2461e0](https://github.com/readmeio/markdown/commit/c2461e0c171148b542bef4fef9872974679ed589)), closes [/github.com/readmeio/markdown/pull/1218/files#diff-6ee34c9f6ef36e20e57970ea252f6c7fdb016cf85f195e8c5212981b1c161586R42-R52](https://github.com/readmeio//github.com/readmeio/markdown/pull/1218/files/issues/diff-6ee34c9f6ef36e20e57970ea252f6c7fdb016cf85f195e8c5212981b1c161586R42-R52)

## Version 11.7.3
### 🛠 Fixes & Updates

* toc ([#1236](https://github.com/readmeio/markdown/issues/1236)) ([2ca2597](https://github.com/readmeio/markdown/commit/2ca2597757516e73f3aaec9abb1f7c99f2a520dd))
* update snaps ([#1234](https://github.com/readmeio/markdown/issues/1234)) ([a44d952](https://github.com/readmeio/markdown/commit/a44d95290d6448e9e5df80171837d0e5ffd3fb20))

## Version 11.7.2
### 🛠 Fixes & Updates

* **deps:** bump syntax highlighter to beta ([#1233](https://github.com/readmeio/markdown/issues/1233)) ([bf4dd03](https://github.com/readmeio/markdown/commit/bf4dd036a0781b91df997db7a03e0f45549c75cc))

## Version 11.7.1
### 🛠 Fixes & Updates

* ignore legacy magic blocks when stripping comments ([#1228](https://github.com/readmeio/markdown/issues/1228)) ([37c0233](https://github.com/readmeio/markdown/commit/37c0233cb573ecbf4f7260318374856be11ba273)), closes [/github.com/readmeio/readme/pull/16342/files#diff-c272ef1c0b573e88f6fc0d9548236cd5d114cab6731f4499cbad12a7ddb7bf14](https://github.com/readmeio//github.com/readmeio/readme/pull/16342/files/issues/diff-c272ef1c0b573e88f6fc0d9548236cd5d114cab6731f4499cbad12a7ddb7bf14) [/github.com/readmeio/markdown/blob/39cb0129ff78c0a9c53f3ff332bb057b506c4db2/lib/stripComments.ts#L15-L24](https://github.com/readmeio//github.com/readmeio/markdown/blob/39cb0129ff78c0a9c53f3ff332bb057b506c4db2/lib/stripComments.ts/issues/L15-L24)

## Version 11.7.0
### ✨ New & Improved

* migrate contents inside comments ([#1229](https://github.com/readmeio/markdown/issues/1229)) ([60691dc](https://github.com/readmeio/markdown/commit/60691dc5b1cbc95dff94f27b9d2c15134abfd3ba))

### 🛠 Fixes & Updates

* **deps:** bump tailwindcss from 4.1.16 to 4.1.17 ([#1231](https://github.com/readmeio/markdown/issues/1231)) ([96343ae](https://github.com/readmeio/markdown/commit/96343aed04a5534bfaacad922d0c3f828e704e69)), closes [#19263](https://github.com/readmeio/markdown/issues/19263) [#19242](https://github.com/readmeio/markdown/issues/19242) [#19263](https://github.com/readmeio/markdown/issues/19263) [#19242](https://github.com/readmeio/markdown/issues/19242) [#19272](https://github.com/readmeio/markdown/issues/19272) [#19263](https://github.com/readmeio/markdown/issues/19263) [#19238](https://github.com/readmeio/markdown/issues/19238)
* empty callouts erroring out ([#1232](https://github.com/readmeio/markdown/issues/1232)) ([e740bfc](https://github.com/readmeio/markdown/commit/e740bfc40dbc43ae16f735bb52250f29d09076e5))
* extract sections within custom components for TOC ([#1227](https://github.com/readmeio/markdown/issues/1227)) ([615fe1b](https://github.com/readmeio/markdown/commit/615fe1b122ab5ed17c3ef779ac6757c7330061c6))
* skip wrapping heading in callouts for non pragraph ([#1230](https://github.com/readmeio/markdown/issues/1230)) ([bcb0c0a](https://github.com/readmeio/markdown/commit/bcb0c0a44f68e7f061912bad5e6fe72089ac70a6))
* **deps-dev:** upgrading to vitest v4 ([#1222](https://github.com/readmeio/markdown/issues/1222)) ([4fbaa3e](https://github.com/readmeio/markdown/commit/4fbaa3ee1efde1b988bb88fc51857a9bc2e60471))

## Version 11.6.0
### ✨ New & Improved

* add strip comments lib function ([#1225](https://github.com/readmeio/markdown/issues/1225)) ([dab9270](https://github.com/readmeio/markdown/commit/dab9270c72a916e0ce1c8c7ebb5c55cd10f34d63)), closes [/github.com/readmeio/readme/blob/f144c87ee8a9f86ef7628b57711428edc1d393f1/packages/hub/lib/serveMarkdown.ts#L18-L63](https://github.com/readmeio//github.com/readmeio/readme/blob/f144c87ee8a9f86ef7628b57711428edc1d393f1/packages/hub/lib/serveMarkdown.ts/issues/L18-L63)

## Version 11.5.2
### 🛠 Fixes & Updates

* **deps:** bump actions/upload-artifact from 4 to 5 ([#1224](https://github.com/readmeio/markdown/issues/1224)) ([698390a](https://github.com/readmeio/markdown/commit/698390ac2d65cd38ccb47ec255fb27538a6a3a67)), closes [actions/upload-artifact#681](https://github.com/actions/upload-artifact/issues/681) [actions/upload-artifact#712](https://github.com/actions/upload-artifact/issues/712) [actions/upload-artifact#727](https://github.com/actions/upload-artifact/issues/727) [actions/upload-artifact#725](https://github.com/actions/upload-artifact/issues/725) [actions/upload-artifact#734](https://github.com/actions/upload-artifact/issues/734) [actions/upload-artifact#681](https://github.com/actions/upload-artifact/issues/681) [actions/upload-artifact#712](https://github.com/actions/upload-artifact/issues/712) [actions/upload-artifact#727](https://github.com/actions/upload-artifact/issues/727) [actions/upload-artifact#725](https://github.com/actions/upload-artifact/issues/725) [actions/upload-artifact#685](https://github.com/actions/upload-artifact/issues/685) [actions/upload-artifact#685](https://github.com/actions/upload-artifact/issues/685) [actions/upload-artifact#673](https://github.com/actions/upload-artifact/issues/673) [actions/upload-artifact#662](https://github.com/actions/upload-artifact/issues/662) [actions/upload-artifact#578](https://github.com/actions/upload-artifact/issues/578) [actions/upload-artifact#656](https://github.com/actions/upload-artifact/issues/656) [actions/upload-artifact#578](https://github.com/actions/upload-artifact/issues/578) [#734](https://github.com/readmeio/markdown/issues/734) [#725](https://github.com/readmeio/markdown/issues/725) [#727](https://github.com/readmeio/markdown/issues/727) [#712](https://github.com/readmeio/markdown/issues/712)
* migration erroring when there is empty cell in table ([#1223](https://github.com/readmeio/markdown/issues/1223)) ([227cbb4](https://github.com/readmeio/markdown/commit/227cbb4d6cbc859a4012d0cc46f063ed760a7e0a))

## Version 11.5.1
### 🛠 Fixes & Updates

* modify migrate link reference to not accidentally replace [] values ([#1220](https://github.com/readmeio/markdown/issues/1220)) ([d180161](https://github.com/readmeio/markdown/commit/d180161b15d0f2cde4e428b1e3bfb675a58cf34f))

## Version 11.5.0
### ✨ New & Improved

* add MCPIntro component ([#1219](https://github.com/readmeio/markdown/issues/1219)) ([352fb99](https://github.com/readmeio/markdown/commit/352fb9954a886347de21d63eb654292ac2c70ab0))
* add support for converting recipe ([#1221](https://github.com/readmeio/markdown/issues/1221)) ([16db568](https://github.com/readmeio/markdown/commit/16db56866600e357116fb27f249f4eff755303d7))

### 🛠 Fixes & Updates

* **deps:** bump @mdx-js/mdx from 3.1.0 to 3.1.1 ([#1186](https://github.com/readmeio/markdown/issues/1186)) ([36ba199](https://github.com/readmeio/markdown/commit/36ba19997160c0ee25cf3e66a6b8ecca1952dc37)), closes [mdx-js/mdx#2593](https://github.com/mdx-js/mdx/issues/2593) [mdx-js/mdx#2595](https://github.com/mdx-js/mdx/issues/2595) [mdx-js/mdx#2629](https://github.com/mdx-js/mdx/issues/2629) [mdx-js/mdx#2622](https://github.com/mdx-js/mdx/issues/2622) [mdx-js/mdx#2605](https://github.com/mdx-js/mdx/issues/2605) [mdx-js/mdx#2604](https://github.com/mdx-js/mdx/issues/2604)
* **deps:** bump estree-util-value-to-estree from 3.4.0 to 3.5.0 ([#1214](https://github.com/readmeio/markdown/issues/1214)) ([c953372](https://github.com/readmeio/markdown/commit/c9533722d3fdea0d17134c8f0f3c027922f851f6)), closes [remcohaszing/estree-util-value-to-estree#6](https://github.com/remcohaszing/estree-util-value-to-estree/issues/6) [#6](https://github.com/readmeio/markdown/issues/6)
* **deps:** bump postcss from 8.5.3 to 8.5.6 ([#1128](https://github.com/readmeio/markdown/issues/1128)) ([2731484](https://github.com/readmeio/markdown/commit/2731484b18ebe24f01a2da5eb99a52ed201afdc5)), closes [#2052](https://github.com/readmeio/markdown/issues/2052)
* **deps:** bump remark-mdx from 3.1.0 to 3.1.1 ([#1185](https://github.com/readmeio/markdown/issues/1185)) ([bc7f79a](https://github.com/readmeio/markdown/commit/bc7f79a4afdd5dbf5de659240e132aad23cb1eb0)), closes [mdx-js/mdx#2593](https://github.com/mdx-js/mdx/issues/2593) [mdx-js/mdx#2595](https://github.com/mdx-js/mdx/issues/2595) [mdx-js/mdx#2629](https://github.com/mdx-js/mdx/issues/2629) [mdx-js/mdx#2622](https://github.com/mdx-js/mdx/issues/2622) [mdx-js/mdx#2605](https://github.com/mdx-js/mdx/issues/2605) [mdx-js/mdx#2604](https://github.com/mdx-js/mdx/issues/2604)
* **deps:** dependabot updates ([#1217](https://github.com/readmeio/markdown/issues/1217)) ([b8b0b78](https://github.com/readmeio/markdown/commit/b8b0b7835a7b07af94435f3f7460d633cee5705c))

## Version 11.4.0
### ✨ New & Improved

* add regex to fix <br> ([#1210](https://github.com/readmeio/markdown/issues/1210)) ([ff4aa28](https://github.com/readmeio/markdown/commit/ff4aa28495de2faa81466d5c9f2da0eaad401ba1))

### 🛠 Fixes & Updates

* **deps:** bump actions/checkout from 4 to 5 ([#1171](https://github.com/readmeio/markdown/issues/1171)) ([6610a81](https://github.com/readmeio/markdown/commit/6610a819db6e76d673ba897aee266792e8258dc9)), closes [actions/checkout#2226](https://github.com/actions/checkout/issues/2226) [actions/checkout#2238](https://github.com/actions/checkout/issues/2238) [actions/checkout#1971](https://github.com/actions/checkout/issues/1971) [actions/checkout#1977](https://github.com/actions/checkout/issues/1977) [actions/checkout#2043](https://github.com/actions/checkout/issues/2043) [actions/checkout#2044](https://github.com/actions/checkout/issues/2044) [actions/checkout#2194](https://github.com/actions/checkout/issues/2194) [actions/checkout#2224](https://github.com/actions/checkout/issues/2224) [actions/checkout#2236](https://github.com/actions/checkout/issues/2236) [actions/checkout#2237](https://github.com/actions/checkout/issues/2237) [actions/checkout#1971](https://github.com/actions/checkout/issues/1971) [actions/checkout#1977](https://github.com/actions/checkout/issues/1977) [actions/checkout#2043](https://github.com/actions/checkout/issues/2043) [actions/checkout#2194](https://github.com/actions/checkout/issues/2194) [actions/checkout#2236](https://github.com/actions/checkout/issues/2236) [actions/checkout#1941](https://github.com/actions/checkout/issues/1941) [actions/checkout#1946](https://github.com/actions/checkout/issues/1946) [actions/checkout#1924](https://github.com/actions/checkout/issues/1924) [actions/checkout#1919](https://github.com/actions/checkout/issues/1919) [actions/checkout#2226](https://github.com/actions/checkout/issues/2226) [actions/checkout#1971](https://github.com/actions/checkout/issues/1971) [actions/checkout#1977](https://github.com/actions/checkout/issues/1977) [actions/checkout#2043](https://github.com/actions/checkout/issues/2043) [actions/checkout#2044](https://github.com/actions/checkout/issues/2044) [actions/checkout#2194](https://github.com/actions/checkout/issues/2194) [actions/checkout#2224](https://github.com/actions/checkout/issues/2224) [actions/checkout#2236](https://github.com/actions/checkout/issues/2236) [actions/checkout#1941](https://github.com/actions/checkout/issues/1941) [actions/checkout#1946](https://github.com/actions/checkout/issues/1946) [actions/checkout#1924](https://github.com/actions/checkout/issues/1924) [actions/checkout#1180](https://github.com/actions/checkout/issues/1180) [actions/checkout#1777](https://github.com/actions/checkout/issues/1777) [actions/checkout#1872](https://github.com/actions/checkout/issues/1872) [actions/checkout#1739](https://github.com/actions/checkout/issues/1739) [actions/checkout#1697](https://github.com/actions/checkout/issues/1697) [actions/checkout#1774](https://github.com/actions/checkout/issues/1774) [actions/checkout#1776](https://github.com/actions/checkout/issues/1776) [actions/checkout#1732](https://github.com/actions/checkout/issues/1732) [actions/checkout#1703](https://github.com/actions/checkout/issues/1703) [actions/checkout#1694](https://github.com/actions/checkout/issues/1694) [actions/checkout#1696](https://github.com/actions/checkout/issues/1696) [actions/checkout#1695](https://github.com/actions/checkout/issues/1695) [actions/checkout#1707](https://github.com/actions/checkout/issues/1707) [actions/checkout#1692](https://github.com/actions/checkout/issues/1692) [actions/checkout#1688](https://github.com/actions/checkout/issues/1688) [actions/checkout#1693](https://github.com/actions/checkout/issues/1693) [actions/checkout#1643](https://github.com/actions/checkout/issues/1643) [#2238](https://github.com/readmeio/markdown/issues/2238) [#2226](https://github.com/readmeio/markdown/issues/2226)
* **deps:** bump github/codeql-action from 3 to 4 ([#1208](https://github.com/readmeio/markdown/issues/1208)) ([9db6259](https://github.com/readmeio/markdown/commit/9db625927d91e078c74b21a8eba2fab614860c88)), closes [#3168](https://github.com/readmeio/markdown/issues/3168) [#3160](https://github.com/readmeio/markdown/issues/3160) [#2935](https://github.com/readmeio/markdown/issues/2935) [#2938](https://github.com/readmeio/markdown/issues/2938) [#2950](https://github.com/readmeio/markdown/issues/2950) [#2925](https://github.com/readmeio/markdown/issues/2925) [#2912](https://github.com/readmeio/markdown/issues/2912) [#2959](https://github.com/readmeio/markdown/issues/2959) [#2910](https://github.com/readmeio/markdown/issues/2910) [#2893](https://github.com/readmeio/markdown/issues/2893) [#2894](https://github.com/readmeio/markdown/issues/2894) [#2891](https://github.com/readmeio/markdown/issues/2891) [#2872](https://github.com/readmeio/markdown/issues/2872) [#3189](https://github.com/readmeio/markdown/issues/3189) [#3188](https://github.com/readmeio/markdown/issues/3188)
* creating a CODEOWNERS file ([8a24361](https://github.com/readmeio/markdown/commit/8a24361398cac8d3ef5cbe9fa7d4ceb9843d1ffe))

## Version 11.3.0
### ✨ New & Improved

* **TableOfContents:** add prop to control TOC heading label ([#1207](https://github.com/readmeio/markdown/issues/1207)) ([5f28c5e](https://github.com/readmeio/markdown/commit/5f28c5e060badf566536465ee680367fa089efd0))

## Version 11.2.1
### 🛠 Fixes & Updates

* adds focus outline to code tabs ([#1204](https://github.com/readmeio/markdown/issues/1204)) ([ecf666f](https://github.com/readmeio/markdown/commit/ecf666fef74427bdcd9fc23f92c092d62d6c0d0e))
* lightbox close ([#1203](https://github.com/readmeio/markdown/issues/1203)) ([7fef34d](https://github.com/readmeio/markdown/commit/7fef34df0058d86a523c449347e6079d99f6e3e7))
* pipes in tables ([#1205](https://github.com/readmeio/markdown/issues/1205)) ([23b1595](https://github.com/readmeio/markdown/commit/23b159538634606978ca895a8bf6c65e40c09197))

## Version 11.2.0
### ✨ New & Improved

* trigger deploy ([8fc9e6e](https://github.com/readmeio/markdown/commit/8fc9e6e56e96348d464f21115493a1572e8c9836))

### 🛠 Fixes & Updates

* bump optional mermaid dep ([#1201](https://github.com/readmeio/markdown/issues/1201)) ([49fcd7d](https://github.com/readmeio/markdown/commit/49fcd7d8bd0aed8a938cf3d7879ce037cede13c2)), closes [#1199](https://github.com/readmeio/markdown/issues/1199)

## Version 11.1.2
### 🛠 Fixes & Updates

* react hydration mismatches ([#1198](https://github.com/readmeio/markdown/issues/1198)) ([895b427](https://github.com/readmeio/markdown/commit/895b42790492ea56e36291a913e7323a6c131fec))
* upgrade mermaid to latest version ([#1199](https://github.com/readmeio/markdown/issues/1199)) ([d86abb1](https://github.com/readmeio/markdown/commit/d86abb193dccbaeeb5b03eaa8d46d0712c9ade5f))

## Version 11.1.1
### 🛠 Fixes & Updates

* migrating images with alt text ([#1196](https://github.com/readmeio/markdown/issues/1196)) ([8f66b46](https://github.com/readmeio/markdown/commit/8f66b46c417ef58ec0987998eec921f73f8d7e56))

## Version 11.1.0
### ✨ New & Improved

* trigger release ([bb6c2b7](https://github.com/readmeio/markdown/commit/bb6c2b76ae31138a61af146433b97aa9cd97ec0c))

### 🛠 Fixes & Updates

* export gemoji regex ([#1192](https://github.com/readmeio/markdown/issues/1192)) ([24a3f88](https://github.com/readmeio/markdown/commit/24a3f8886920ec7615ccc0014926c4ff6636c1ae))

## Version 11.0.0
### ⚠ BREAKING CHANGES

* CHANGE**: Changes how emoji's are parsed in markdown.

### 🛠 Fixes & Updates

* emoji context ([#1190](https://github.com/readmeio/markdown/issues/1190)) ([2df077c](https://github.com/readmeio/markdown/commit/2df077c68bae326c60e5d3521f8ebe6771aa46f9))

## Version 10.2.12
### 🛠 Fixes & Updates

* readme protocol links ([#1189](https://github.com/readmeio/markdown/issues/1189)) ([6e44f7e](https://github.com/readmeio/markdown/commit/6e44f7e5ea54423b818ece8bff73c98df47823cc))

## Version 10.2.11
### 🛠 Fixes & Updates

* lightbox images in cards ([#1179](https://github.com/readmeio/markdown/issues/1179)) ([3464c9d](https://github.com/readmeio/markdown/commit/3464c9d7bc4e9f3963a8259a47eafc402a38ae9a))
* npm linking ([#1182](https://github.com/readmeio/markdown/issues/1182)) ([43db6ac](https://github.com/readmeio/markdown/commit/43db6ac27c9a3d69eb898e83a2a3b775e8b46cae))

## Version 10.2.10
### 🛠 Fixes & Updates

* update glossary to use tooltip with mutation observer ([#1173](https://github.com/readmeio/markdown/issues/1173)) ([fac6673](https://github.com/readmeio/markdown/commit/fac6673cb56d04a971778ff8a3e31b24ba4b4e4d))
* update link docs ([#1172](https://github.com/readmeio/markdown/issues/1172)) ([481cd12](https://github.com/readmeio/markdown/commit/481cd12a1d303da43acbcba7f7dcb25b82ca26cd))

## Version 10.2.9
### 🛠 Fixes & Updates

* allow plain in tables ([#1158](https://github.com/readmeio/markdown/issues/1158)) ([2e003c5](https://github.com/readmeio/markdown/commit/2e003c55a33aaef2d0cc81851e8e020467d8fe15))

## Version 10.2.8
### 🛠 Fixes & Updates

* callout heading position data ([#1169](https://github.com/readmeio/markdown/issues/1169)) ([edc9275](https://github.com/readmeio/markdown/commit/edc92758e3b85509c2e7c4fecb3ad07a720f8a44))
* callouts without themes ([#1168](https://github.com/readmeio/markdown/issues/1168)) ([8361e59](https://github.com/readmeio/markdown/commit/8361e59cc5357670d25d7e4cbba626eb028ef98c))
* rename tutorial tile ([#1167](https://github.com/readmeio/markdown/issues/1167)) ([1d4a5af](https://github.com/readmeio/markdown/commit/1d4a5af3382d980c2c879b4578fc53c71ebdc384))

## Version 10.2.7
### 🛠 Fixes & Updates

* empty callout icon ([#1166](https://github.com/readmeio/markdown/issues/1166)) ([e9c905f](https://github.com/readmeio/markdown/commit/e9c905fb920befa7c9280e26626376bd8b53860f))
* line-height on icon ([#1164](https://github.com/readmeio/markdown/issues/1164)) ([5e4fa42](https://github.com/readmeio/markdown/commit/5e4fa425562ea6ad519d6f8bcd2dc3079574ce93))

## Version 10.2.6
### 🛠 Fixes & Updates

* **callouts:** inline code in title throws err ([#1165](https://github.com/readmeio/markdown/issues/1165)) ([3cb391c](https://github.com/readmeio/markdown/commit/3cb391c27ae3c076e28df222e745be8572777a6d))

## Version 10.2.5
### 🛠 Fixes & Updates

* callout icons ([#1163](https://github.com/readmeio/markdown/issues/1163)) ([4c056d7](https://github.com/readmeio/markdown/commit/4c056d7580b3311476a0184e4c79122a43f203ea))

## Version 10.2.4
### 🛠 Fixes & Updates

* missing css line callouts ([#1162](https://github.com/readmeio/markdown/issues/1162)) ([4235ecb](https://github.com/readmeio/markdown/commit/4235ecb7b160c4b08356f9585daa6e63332c5c6d))

## Version 10.2.3
### 🛠 Fixes & Updates

* legacy callout typo ([#1161](https://github.com/readmeio/markdown/issues/1161)) ([a895510](https://github.com/readmeio/markdown/commit/a8955105430b08e01010102e8e288905281e11fc))

## Version 10.2.2
### ✨ New & Improved

* legacy callouts ([#1160](https://github.com/readmeio/markdown/issues/1160)) ([e7380e9](https://github.com/readmeio/markdown/commit/e7380e9b49bc37286fd29ff3092370da7dceda62))

## Version 10.2.1
### 🛠 Fixes & Updates

* fixes for legacy callout layout ([#1157](https://github.com/readmeio/markdown/issues/1157)) ([912e1df](https://github.com/readmeio/markdown/commit/912e1df798056a3732fa796b3e89142c1f194645))

## Version 10.2.0
### ✨ New & Improved

* allow empty icon in jsx ([#1155](https://github.com/readmeio/markdown/issues/1155)) ([4818ac6](https://github.com/readmeio/markdown/commit/4818ac6a1701fe994d4ffe3693c64fe300f31c0d))

### 🛠 Fixes & Updates

* cleanup ([#1156](https://github.com/readmeio/markdown/issues/1156)) ([6e64fbb](https://github.com/readmeio/markdown/commit/6e64fbbdbc5fc27286fd82ead62f65d2c831b2af))
* partially revert callout icon behavior ([#1154](https://github.com/readmeio/markdown/issues/1154)) ([58781b7](https://github.com/readmeio/markdown/commit/58781b791c421d6fc1fc03bf4b57be72e6a924d2))

## Version 10.1.1
### 🛠 Fixes & Updates

* **deps:** moving `syntax-highlighter` and `variable` off peerDeps ([#1147](https://github.com/readmeio/markdown/issues/1147)) ([c9ac515](https://github.com/readmeio/markdown/commit/c9ac5155454ab9d5d283c20b8eace8d8f187f602))

## Version 10.1.0
### ✨ New & Improved

* trigger build ([f4f76cb](https://github.com/readmeio/markdown/commit/f4f76cbdab8afdf623fc51ba7427a1d611139e70))

### 🛠 Fixes & Updates

* remove react 19 support ([#1146](https://github.com/readmeio/markdown/issues/1146)) ([e3f33c9](https://github.com/readmeio/markdown/commit/e3f33c9f5ee539c64d3f06f2dbc62e338e14666d))

## Version 10.0.1
### 🛠 Fixes & Updates

* weird link reference migration issue ([#1144](https://github.com/readmeio/markdown/issues/1144)) ([25b6121](https://github.com/readmeio/markdown/commit/25b6121d7886aafec2b702db1147c2ce4ad7986b))

## Version 10.0.0
### ⚠ BREAKING CHANGES

* CHANGE: This will officially drop support for react@<18

### ✨ New & Improved

* Rename TutorialTile to Recipe and ensure backwards compatibility  ([#1135](https://github.com/readmeio/markdown/issues/1135)) ([2ce856c](https://github.com/readmeio/markdown/commit/2ce856c80451778eadb3c99e2b5045ec7f9c9403))

### 🛠 Fixes & Updates

* don't support jsx mermaid ([#1143](https://github.com/readmeio/markdown/issues/1143)) ([b2aff57](https://github.com/readmeio/markdown/commit/b2aff57014d0b260da28c2b18881b9d58ef3f560))
* legacy callout styling ([#1139](https://github.com/readmeio/markdown/issues/1139)) ([69ead5c](https://github.com/readmeio/markdown/commit/69ead5cfc8738d68debc398d4e1549b6db51becd))
* update ci versions ([#1140](https://github.com/readmeio/markdown/issues/1140)) ([993fbb9](https://github.com/readmeio/markdown/commit/993fbb9e2d4e51653b7fc62153e39dd40444f07e))
* update readme deps ([#1142](https://github.com/readmeio/markdown/issues/1142)) ([27042e8](https://github.com/readmeio/markdown/commit/27042e8a5fb42dd01193fcb7c89db1739e071a45))

## Version 9.15.1
### 🛠 Fixes & Updates

* more callout icon tweaks ([#1137](https://github.com/readmeio/markdown/issues/1137)) ([ab658c5](https://github.com/readmeio/markdown/commit/ab658c5fc2d5c380cc7d252fedc9e516cb745796))

## Version 9.15.0
### ✨ New & Improved

* jsx mermaid ([#1133](https://github.com/readmeio/markdown/issues/1133)) ([5f22e49](https://github.com/readmeio/markdown/commit/5f22e49dccdd692588338685489a61da1dc7749a))

### 🛠 Fixes & Updates

* **components:** add PostmanRunButton ([#1136](https://github.com/readmeio/markdown/issues/1136)) ([618687f](https://github.com/readmeio/markdown/commit/618687fbd7a0e7a746cd5799e09b4fe2416fb602))

## Version 9.14.0
### ✨ New & Improved

* code text wrap ([#1131](https://github.com/readmeio/markdown/issues/1131)) ([cf9fe06](https://github.com/readmeio/markdown/commit/cf9fe067b5416dc370ea9a0b660cf77e4045076c))

### 🛠 Fixes & Updates

* callout emoji w/o h3 ([#1132](https://github.com/readmeio/markdown/issues/1132)) ([f9e3dfd](https://github.com/readmeio/markdown/commit/f9e3dfda718ee9c5ede03af27119ec09d0fa7a4d))
* fa icon styling ([#1130](https://github.com/readmeio/markdown/issues/1130)) ([564d242](https://github.com/readmeio/markdown/commit/564d24278a2ca66f81a19c514f890e2d77e6a0b2))

## Version 9.13.0
### ✨ New & Improved

* better callout defaults ([#1129](https://github.com/readmeio/markdown/issues/1129)) ([bbdc057](https://github.com/readmeio/markdown/commit/bbdc057eba5a74ca1bd3c083cba48eb89a09abb8))

## Version 9.12.0
### ✨ New & Improved

* callout headings ([#1123](https://github.com/readmeio/markdown/issues/1123)) ([0d7b663](https://github.com/readmeio/markdown/commit/0d7b6638844cea8297f8362f92e9c0f95a354929))

## Version 9.11.1

## Version 9.11.0
### ✨ New & Improved

* remove glossary as special block ([#1124](https://github.com/readmeio/markdown/issues/1124)) ([b812eee](https://github.com/readmeio/markdown/commit/b812eeedba99b513a04f42f577ce724513fc2b06))

## Version 9.10.0
### ✨ New & Improved

* icons in callouts ([#1121](https://github.com/readmeio/markdown/issues/1121)) ([441c425](https://github.com/readmeio/markdown/commit/441c425222ed12e0dccf3f5857e8472f40c8bebf)), closes [#14815](https://github.com/readmeio/markdown/issues/14815)

## Version 9.9.0
### ✨ New & Improved

* jsx link as anchor ([#1118](https://github.com/readmeio/markdown/issues/1118)) ([e696858](https://github.com/readmeio/markdown/commit/e696858af97c158024b6a41352bc64d52c0c3ee2))

## Version 9.8.0
### ✨ New & Improved

* plain compiler ([#1111](https://github.com/readmeio/markdown/issues/1111)) ([8254a0e](https://github.com/readmeio/markdown/commit/8254a0e98445add4a0e162fdf39a4937420e03ea))

### 🛠 Fixes & Updates

* revert package name ([#1117](https://github.com/readmeio/markdown/issues/1117)) ([dc409de](https://github.com/readmeio/markdown/commit/dc409de0c9abd815898d462988eefea4546a4e32))

## Version 9.7.0
### ✨ New & Improved

* **markdown:** sanitize when rendering plain markdown format ([#1116](https://github.com/readmeio/markdown/issues/1116)) ([b5d4e33](https://github.com/readmeio/markdown/commit/b5d4e330aa5aa852860994548fe21c112c0855b9))

### 🛠 Fixes & Updates

* remove owlmoji collection sorting, add unit tests ([#1115](https://github.com/readmeio/markdown/issues/1115)) ([37f8aed](https://github.com/readmeio/markdown/commit/37f8aedd1bf673c18eff673c2b07b0732a4838a2)), closes [/github.com/readmeio/markdown/blob/f369acff29394bc0cc172a9d0ffc918ac478960e/lib/owlmoji.js#L48](https://github.com/readmeio//github.com/readmeio/markdown/blob/f369acff29394bc0cc172a9d0ffc918ac478960e/lib/owlmoji.js/issues/L48) [/github.com/readmeio/markdown/blob/bff213de097d8f215de104dc8f533e7433e42edd/lib/owlmoji.ts#L55](https://github.com/readmeio//github.com/readmeio/markdown/blob/bff213de097d8f215de104dc8f533e7433e42edd/lib/owlmoji.ts/issues/L55)

## Version 9.6.0
### ✨ New & Improved

* **owlmoji:** parity with legacy package's full emoji list ([#1114](https://github.com/readmeio/markdown/issues/1114)) ([bff213d](https://github.com/readmeio/markdown/commit/bff213de097d8f215de104dc8f533e7433e42edd))

## Version 9.5.0
### ✨ New & Improved

* add theme variables ([#1110](https://github.com/readmeio/markdown/issues/1110)) ([40b753e](https://github.com/readmeio/markdown/commit/40b753e83e503c48f9b39e575881a86f9f8e0e28)), closes [#1105](https://github.com/readmeio/markdown/issues/1105)

### 🛠 Fixes & Updates

* add instructions for npm link ([#1112](https://github.com/readmeio/markdown/issues/1112)) ([94874d8](https://github.com/readmeio/markdown/commit/94874d8ce51fe9c3ea0d0f7233433296e3b025d6))
* export Owlmoji again ([#1113](https://github.com/readmeio/markdown/issues/1113)) ([fb2466e](https://github.com/readmeio/markdown/commit/fb2466ee935ea9a970c5aca0cfbde3986e99485a))

## Version 9.4.1
### 🛠 Fixes & Updates

* missing iframe title ([#1109](https://github.com/readmeio/markdown/issues/1109)) ([3b676d0](https://github.com/readmeio/markdown/commit/3b676d0a271c2f6bef49ec2a6984ae05f2a53589))

## Version 9.4.0
### ✨ New & Improved

* convert `run` and `compile` to have synchronous execution ([#1108](https://github.com/readmeio/markdown/issues/1108)) ([fd08b6c](https://github.com/readmeio/markdown/commit/fd08b6cefb3e2602bbca8f7bcd4dea052dd83ab8)), closes [/github.com/readmeio/readme/blob/next/packages/react/src/routes/Doc/Header/index.tsx#L59](https://github.com/readmeio//github.com/readmeio/readme/blob/next/packages/react/src/routes/Doc/Header/index.tsx/issues/L59) [/github.com/readmeio/readme/blob/next/packages/react/src/routes/Discuss/Post/Excerpt.jsx#L81-L83](https://github.com/readmeio//github.com/readmeio/readme/blob/next/packages/react/src/routes/Discuss/Post/Excerpt.jsx/issues/L81-L83)

## Version 9.3.3
### 🛠 Fixes & Updates

* **deps:** bump estree-util-value-to-estree from 3.3.3 to 3.4.0 ([#1103](https://github.com/readmeio/markdown/issues/1103)) ([0c11f0d](https://github.com/readmeio/markdown/commit/0c11f0d8e5f5b36eef5d4f693241eef0fd0742e9))
* **deps:** bump remark-gfm from 4.0.0 to 4.0.1 ([#1102](https://github.com/readmeio/markdown/issues/1102)) ([d1476af](https://github.com/readmeio/markdown/commit/d1476af1fabf9db4479bf660777f229a9e233670)), closes [remarkjs/remark-gfm#73](https://github.com/remarkjs/remark-gfm/issues/73)
* **deps:** bump tailwindcss from 4.1.5 to 4.1.6 ([#1101](https://github.com/readmeio/markdown/issues/1101)) ([225a669](https://github.com/readmeio/markdown/commit/225a669be59c7611d09b8c9814501426040e040d)), closes [#17831](https://github.com/readmeio/markdown/issues/17831) [#17854](https://github.com/readmeio/markdown/issues/17854) [#17898](https://github.com/readmeio/markdown/issues/17898) [#17906](https://github.com/readmeio/markdown/issues/17906) [#17952](https://github.com/readmeio/markdown/issues/17952) [#17775](https://github.com/readmeio/markdown/issues/17775) [#17831](https://github.com/readmeio/markdown/issues/17831) [#17846](https://github.com/readmeio/markdown/issues/17846) [#17836](https://github.com/readmeio/markdown/issues/17836) [#17889](https://github.com/readmeio/markdown/issues/17889) [#17906](https://github.com/readmeio/markdown/issues/17906) [#17925](https://github.com/readmeio/markdown/issues/17925) [#17929](https://github.com/readmeio/markdown/issues/17929) [#17831](https://github.com/readmeio/markdown/issues/17831) [#17854](https://github.com/readmeio/markdown/issues/17854) [#17898](https://github.com/readmeio/markdown/issues/17898) [#17906](https://github.com/readmeio/markdown/issues/17906) [#17952](https://github.com/readmeio/markdown/issues/17952) [#17775](https://github.com/readmeio/markdown/issues/17775) [#17831](https://github.com/readmeio/markdown/issues/17831) [#17846](https://github.com/readmeio/markdown/issues/17846) [#17836](https://github.com/readmeio/markdown/issues/17836) [#17889](https://github.com/readmeio/markdown/issues/17889) [#17906](https://github.com/readmeio/markdown/issues/17906) [#17925](https://github.com/readmeio/markdown/issues/17925) [#17929](https://github.com/readmeio/markdown/issues/17929) [#17951](https://github.com/readmeio/markdown/issues/17951) [#17775](https://github.com/readmeio/markdown/issues/17775) [#17924](https://github.com/readmeio/markdown/issues/17924) [#17925](https://github.com/readmeio/markdown/issues/17925) [#17889](https://github.com/readmeio/markdown/issues/17889) [#17836](https://github.com/readmeio/markdown/issues/17836) [#17831](https://github.com/readmeio/markdown/issues/17831)
* try and fix types ([#1104](https://github.com/readmeio/markdown/issues/1104)) ([df2e5b1](https://github.com/readmeio/markdown/commit/df2e5b18c482c4f342c4eebd3bbe9b54817ff540))
* **deps:** upgrade some security vulnerabilities ([#1100](https://github.com/readmeio/markdown/issues/1100)) ([93363c0](https://github.com/readmeio/markdown/commit/93363c038586cebd51b72dd69415a3c7b4bb0278))

## Version 9.3.2
### 🛠 Fixes & Updates

* crash when compiling empty table cells ([#1099](https://github.com/readmeio/markdown/issues/1099)) ([a88c471](https://github.com/readmeio/markdown/commit/a88c471a25cfa42f2d1117e221d8fcb18d1cd0d5))

## Version 9.3.1
### 🛠 Fixes & Updates

* **deps:** bump core-js from 3.39.0 to 3.42.0 ([#1096](https://github.com/readmeio/markdown/issues/1096)) ([848a36a](https://github.com/readmeio/markdown/commit/848a36a65400ce3cffde0464c556f9afd193c719)), closes [tc39/proposal-upsert#79](https://github.com/tc39/proposal-upsert/issues/79) [tc39/ecma262#3009](https://github.com/tc39/ecma262/issues/3009) [tc39/ecma262#3467](https://github.com/tc39/ecma262/issues/3467) [tc39/ecma262#2600](https://github.com/tc39/ecma262/issues/2600) [/issues.chromium.org/issues/353856236#comment17](https://github.com/readmeio//issues.chromium.org/issues/353856236/issues/comment17)
* **deps:** bump estree-util-value-to-estree from 3.2.1 to 3.3.3 ([#1078](https://github.com/readmeio/markdown/issues/1078)) ([0360ee8](https://github.com/readmeio/markdown/commit/0360ee86e425892ef2620aeddda23bd378d5f513))
* **deps:** bump hastscript from 9.0.0 to 9.0.1 ([#1081](https://github.com/readmeio/markdown/issues/1081)) ([25ef657](https://github.com/readmeio/markdown/commit/25ef657fc5f4adbc07aabdca9e9b9127cc64d121))
* **deps:** bump mdast-util-find-and-replace from 3.0.1 to 3.0.2 ([#1042](https://github.com/readmeio/markdown/issues/1042)) ([e231455](https://github.com/readmeio/markdown/commit/e231455f2e7dab5aab3d3f5f0dc19803c7c3a946))
* **deps:** bump mermaid from 11.3.0 to 11.4.0 ([#1024](https://github.com/readmeio/markdown/issues/1024)) ([b53b6cc](https://github.com/readmeio/markdown/commit/b53b6ccebed339d532b7a3e7572b41ce917237bc)), closes [#5999](https://github.com/readmeio/markdown/issues/5999) [#5880](https://github.com/readmeio/markdown/issues/5880) [#5562](https://github.com/readmeio/markdown/issues/5562) [#3139](https://github.com/readmeio/markdown/issues/3139) [#4037](https://github.com/readmeio/markdown/issues/4037) [#5937](https://github.com/readmeio/markdown/issues/5937) [#5933](https://github.com/readmeio/markdown/issues/5933) [#5937](https://github.com/readmeio/markdown/issues/5937) [#6002](https://github.com/readmeio/markdown/issues/6002) [#6008](https://github.com/readmeio/markdown/issues/6008) [#6009](https://github.com/readmeio/markdown/issues/6009) [#5880](https://github.com/readmeio/markdown/issues/5880) [#5880](https://github.com/readmeio/markdown/issues/5880) [#6007](https://github.com/readmeio/markdown/issues/6007)
* **deps:** bump postcss from 8.5.1 to 8.5.3 ([#1080](https://github.com/readmeio/markdown/issues/1080)) ([a91e3ab](https://github.com/readmeio/markdown/commit/a91e3abb50061db38c387b2c61d9f045bafb0010)), closes [#2016](https://github.com/readmeio/markdown/issues/2016) [#2012](https://github.com/readmeio/markdown/issues/2012)
* **deps:** bump postcss-prefix-selector from 2.1.0 to 2.1.1 ([#1082](https://github.com/readmeio/markdown/issues/1082)) ([0a23aab](https://github.com/readmeio/markdown/commit/0a23aabc745bdd8dd7678bb36fefc23be5772673)), closes [#121](https://github.com/readmeio/markdown/issues/121)
* **deps:** bump rehype-remark from 10.0.0 to 10.0.1 ([#1086](https://github.com/readmeio/markdown/issues/1086)) ([1d71f0f](https://github.com/readmeio/markdown/commit/1d71f0f2ed247152db0b4f70f4b93971eb83aa5d))
* **deps:** bump tailwindcss from 4.0.3 to 4.1.5 ([#1095](https://github.com/readmeio/markdown/issues/1095)) ([7653140](https://github.com/readmeio/markdown/commit/76531401994d074c71f12169db9adde97aa7c45c)), closes [#17717](https://github.com/readmeio/markdown/issues/17717) [#17790](https://github.com/readmeio/markdown/issues/17790) [#17812](https://github.com/readmeio/markdown/issues/17812) [#17700](https://github.com/readmeio/markdown/issues/17700) [#17711](https://github.com/readmeio/markdown/issues/17711) [#17743](https://github.com/readmeio/markdown/issues/17743) [#17733](https://github.com/readmeio/markdown/issues/17733) [#17815](https://github.com/readmeio/markdown/issues/17815) [#17754](https://github.com/readmeio/markdown/issues/17754) [#17763](https://github.com/readmeio/markdown/issues/17763) [#17814](https://github.com/readmeio/markdown/issues/17814) [#17824](https://github.com/readmeio/markdown/issues/17824) [#17558](https://github.com/readmeio/markdown/issues/17558) [#17555](https://github.com/readmeio/markdown/issues/17555) [#17562](https://github.com/readmeio/markdown/issues/17562) [#17591](https://github.com/readmeio/markdown/issues/17591) [#17627](https://github.com/readmeio/markdown/issues/17627) [#17628](https://github.com/readmeio/markdown/issues/17628) [#17647](https://github.com/readmeio/markdown/issues/17647) [#17630](https://github.com/readmeio/markdown/issues/17630) [#17595](https://github.com/readmeio/markdown/issues/17595) [#17630](https://github.com/readmeio/markdown/issues/17630) [#17464](https://github.com/readmeio/markdown/issues/17464) [#17554](https://github.com/readmeio/markdown/issues/17554) [#17557](https://github.com/readmeio/markdown/issues/17557) [#17506](https://github.com/readmeio/markdown/issues/17506) [#17523](https://github.com/readmeio/markdown/issues/17523) [#17515](https://github.com/readmeio/markdown/issues/17515) [#17514](https://github.com/readmeio/markdown/issues/17514) [#17514](https://github.com/readmeio/markdown/issues/17514) [#17717](https://github.com/readmeio/markdown/issues/17717) [#17790](https://github.com/readmeio/markdown/issues/17790) [#17812](https://github.com/readmeio/markdown/issues/17812) [#17700](https://github.com/readmeio/markdown/issues/17700) [#17711](https://github.com/readmeio/markdown/issues/17711) [#17743](https://github.com/readmeio/markdown/issues/17743) [#17733](https://github.com/readmeio/markdown/issues/17733) [#17815](https://github.com/readmeio/markdown/issues/17815) [#17754](https://github.com/readmeio/markdown/issues/17754) [#17763](https://github.com/readmeio/markdown/issues/17763) [#17814](https://github.com/readmeio/markdown/issues/17814) [#17824](https://github.com/readmeio/markdown/issues/17824) [#17558](https://github.com/readmeio/markdown/issues/17558) [#17555](https://github.com/readmeio/markdown/issues/17555) [#17562](https://github.com/readmeio/markdown/issues/17562) [#17591](https://github.com/readmeio/markdown/issues/17591) [#17627](https://github.com/readmeio/markdown/issues/17627) [#17628](https://github.com/readmeio/markdown/issues/17628) [#17647](https://github.com/readmeio/markdown/issues/17647) [#17630](https://github.com/readmeio/markdown/issues/17630) [#17595](https://github.com/readmeio/markdown/issues/17595) [#17630](https://github.com/readmeio/markdown/issues/17630) [#17464](https://github.com/readmeio/markdown/issues/17464) [#17554](https://github.com/readmeio/markdown/issues/17554) [#17557](https://github.com/readmeio/markdown/issues/17557) [#17506](https://github.com/readmeio/markdown/issues/17506) [#17830](https://github.com/readmeio/markdown/issues/17830) [#17812](https://github.com/readmeio/markdown/issues/17812) [#17815](https://github.com/readmeio/markdown/issues/17815) [#17754](https://github.com/readmeio/markdown/issues/17754) [#17733](https://github.com/readmeio/markdown/issues/17733) [#17743](https://github.com/readmeio/markdown/issues/17743) [#17669](https://github.com/readmeio/markdown/issues/17669) [#17627](https://github.com/readmeio/markdown/issues/17627)
* **deps:** remove hast-util-to-xast ([#1097](https://github.com/readmeio/markdown/issues/1097)) ([b89cf20](https://github.com/readmeio/markdown/commit/b89cf20ca5b668dc2802f794dba8997df06b798f))
* update plain ([#1098](https://github.com/readmeio/markdown/issues/1098)) ([e5dde85](https://github.com/readmeio/markdown/commit/e5dde85e8538d48868050146baf2d79025646d56))

## Version 9.3.0
### ✨ New & Improved

* tutorial tile placeholder ([#1094](https://github.com/readmeio/markdown/issues/1094)) ([0199e42](https://github.com/readmeio/markdown/commit/0199e42b1d6766c252de9210ab48653c988456b4))

## Version 9.2.2
### 🛠 Fixes & Updates

* dont initialize mermaid ([#1093](https://github.com/readmeio/markdown/issues/1093)) ([30989fa](https://github.com/readmeio/markdown/commit/30989fa4574a5f8f405380da2835382107b60dc7))

## Version 9.2.1
### 🛠 Fixes & Updates

* update acorn ([#1092](https://github.com/readmeio/markdown/issues/1092)) ([6d2a40e](https://github.com/readmeio/markdown/commit/6d2a40e88443f678e9f312196c83f5f125c52714))

## Version 9.2.0
### ✨ New & Improved

* external large deps ([#1091](https://github.com/readmeio/markdown/issues/1091)) ([bb1b238](https://github.com/readmeio/markdown/commit/bb1b23830a41cf4243f4a3c25007b881b00fdfee))

## Version 9.1.6
### 🛠 Fixes & Updates

* missing code copy ([#1090](https://github.com/readmeio/markdown/issues/1090)) ([2d95a03](https://github.com/readmeio/markdown/commit/2d95a03c69b0b1b669d4f0874471aea309882247))

## Version 9.1.5
### 🛠 Fixes & Updates

* margin element selector ([#1089](https://github.com/readmeio/markdown/issues/1089)) ([742ec8d](https://github.com/readmeio/markdown/commit/742ec8d38bde56e662b9964f221b40bb6c194946))

## Version 9.1.4
### 🛠 Fixes & Updates

* publish new release ([#1088](https://github.com/readmeio/markdown/issues/1088)) ([1bc1081](https://github.com/readmeio/markdown/commit/1bc10818838cc725495e51ee7eb670fe6a5b1f0a))

## Version 9.1.3
### 🛠 Fixes & Updates

* handle named exports ([#1079](https://github.com/readmeio/markdown/issues/1079)) ([3a1f295](https://github.com/readmeio/markdown/commit/3a1f295757e04e3afa78c1f5870a608d4cb74072))

## Version 9.1.2
### 🛠 Fixes & Updates

* pass theme via runopts ([#1077](https://github.com/readmeio/markdown/issues/1077)) ([7e17dfd](https://github.com/readmeio/markdown/commit/7e17dfd69140ab5d360b3f0f7bc10bdc2d1a04a1))

## Version 9.1.1
### 🛠 Fixes & Updates

* allow missing components ([#1076](https://github.com/readmeio/markdown/issues/1076)) ([d24c83e](https://github.com/readmeio/markdown/commit/d24c83e62a5beaa0912ef88c38459edc400d68fd))

## Version 9.1.0
### ✨ New & Improved

* allow setting only theme ([#1075](https://github.com/readmeio/markdown/issues/1075)) ([736d1fc](https://github.com/readmeio/markdown/commit/736d1fcc3dc913a59d5bbf13bd786d5426adc291))
* card css ([#1073](https://github.com/readmeio/markdown/issues/1073)) ([8fabdc9](https://github.com/readmeio/markdown/commit/8fabdc95cda9759b53ed09b33091f67cd44ac2ba))

### 🛠 Fixes & Updates

* compiling wild variable names ([#1074](https://github.com/readmeio/markdown/issues/1074)) ([2e29174](https://github.com/readmeio/markdown/commit/2e291741a236d30e6c8c703ef55a688c14751454))
* pass through theme prop to CodeTabs from RunOpts ([#1072](https://github.com/readmeio/markdown/issues/1072)) ([dadf14e](https://github.com/readmeio/markdown/commit/dadf14ee3dbda567f4a9f8f6962160bf5f245383))

## Version 9.0.6
### 🛠 Fixes & Updates

* compiling html-blocks to plaint text ([#1070](https://github.com/readmeio/markdown/issues/1070)) ([12e95fd](https://github.com/readmeio/markdown/commit/12e95fdc53f8a677095423627a1e4350f370e9a3))

## Version 9.0.5
### 🛠 Fixes & Updates

* a11y audit critical issues ([#1068](https://github.com/readmeio/markdown/issues/1068)) ([11c779f](https://github.com/readmeio/markdown/commit/11c779f23baaa25903b41078f993a8c164fd1b73))
* allow configurable theme ([#1069](https://github.com/readmeio/markdown/issues/1069)) ([5b62c90](https://github.com/readmeio/markdown/commit/5b62c90240693f476735924f3821fd63f2115922))

## Version 9.0.4
### 🛠 Fixes & Updates

* use diff attr ([#1067](https://github.com/readmeio/markdown/issues/1067)) ([43c704a](https://github.com/readmeio/markdown/commit/43c704ad82ab79fe1531c94a00391d1a056c0582))

## Version 9.0.3
### 🛠 Fixes & Updates

* use data attribute for dark theme ([#1066](https://github.com/readmeio/markdown/issues/1066)) ([3996379](https://github.com/readmeio/markdown/commit/3996379de73a7503fb8da960df9419637c867ab0))

## Version 9.0.2
### 🛠 Fixes & Updates

* dont use div ([#1065](https://github.com/readmeio/markdown/issues/1065)) ([b4e30df](https://github.com/readmeio/markdown/commit/b4e30df19c10ab9aec6b9777e45c5b5d895dc25f))

## Version 9.0.1
### 🛠 Fixes & Updates

* loading styles in a shadow-dom ([#1064](https://github.com/readmeio/markdown/issues/1064)) ([267b688](https://github.com/readmeio/markdown/commit/267b688d56eeaa924b8dc39e70c4696b98fb92fe))

## Version 9.0.0
### ⚠ BREAKING CHANGES

* CHANGE**: You know have to add the exported `TailwindStyles`
component onto the page somewhere.

### 🛠 Fixes & Updates

* margin on style tag ([#1062](https://github.com/readmeio/markdown/issues/1062)) ([7d216e3](https://github.com/readmeio/markdown/commit/7d216e3a079596c8ad8506fb9277cb759fbc9806))
* parse styles at runtime ([#1063](https://github.com/readmeio/markdown/issues/1063)) ([4e13b19](https://github.com/readmeio/markdown/commit/4e13b19ee43f2ead9413810fa06c02e4c45b11fb))

## Version 8.4.1
### 🛠 Fixes & Updates

* nesting children ([#1060](https://github.com/readmeio/markdown/issues/1060)) ([2824e1f](https://github.com/readmeio/markdown/commit/2824e1f232f068222dc0dfefb0c759c55c155ddf))

## Version 8.4.0
### ✨ New & Improved

* allow parsing root doc for styles ([#1058](https://github.com/readmeio/markdown/issues/1058)) ([d2ca0c2](https://github.com/readmeio/markdown/commit/d2ca0c2cba45e32a0d7fcf01fc118ded102c51a0))

## Version 8.3.0
### ✨ New & Improved

* eslint ([#1053](https://github.com/readmeio/markdown/issues/1053)) ([e93a1f6](https://github.com/readmeio/markdown/commit/e93a1f6a27cfdbd0d290711bebe55a0adf1207c1))

### 🛠 Fixes & Updates

* pass through props ([#1057](https://github.com/readmeio/markdown/issues/1057)) ([613ae3c](https://github.com/readmeio/markdown/commit/613ae3c832c5c227c70f6a50c64b95978d29cc60))

## Version 8.2.0
### ✨ New & Improved

* add tailwind to locally defined components ([#1056](https://github.com/readmeio/markdown/issues/1056)) ([5dc052d](https://github.com/readmeio/markdown/commit/5dc052df83daaa826750a84c653ed879f929632c))

### 📘 Tests & Docs

* reformatting our README a touch in line with our other OSS projects ([#1055](https://github.com/readmeio/markdown/issues/1055)) ([6aa2182](https://github.com/readmeio/markdown/commit/6aa21825734b1154475d2b571eed139e6cc29874))

## Version 8.1.0
### ✨ New & Improved

* tailwind ([#1052](https://github.com/readmeio/markdown/issues/1052)) ([c197298](https://github.com/readmeio/markdown/commit/c1972982550c71b921d520b2cf5b68536efe9d56))

### 🛠 Fixes & Updates

* upgrading vitest to v3, laying ground work for vitest browser testing ([#1054](https://github.com/readmeio/markdown/issues/1054)) ([75659ef](https://github.com/readmeio/markdown/commit/75659ef8d49a0700db35c0e04ce3492623d039af))

## Version 8.0.1
### 🛠 Fixes & Updates

* refactor exports util to support broader formatting and export types ([#1051](https://github.com/readmeio/markdown/issues/1051)) ([61e1a3b](https://github.com/readmeio/markdown/commit/61e1a3b4f3b1c90fd437137cd0235b1e74e03768))

## Version 8.0.0
### ⚠ BREAKING CHANGES

* CHANGE: commit ecb7f61dd4c04eeec9b9380329f721036cc2a436 should
have been considerred a breaking change. When using user variables
(`{user.email}`), they no longer wrap the output in span tags.

### ✨ New & Improved

* incremen version to v8 ([6115553](https://github.com/readmeio/markdown/commit/611555304f40177da8ff311eadd41c2f64381939))

## Version 7.14.0
### ✨ New & Improved

* trigger build ([300e64a](https://github.com/readmeio/markdown/commit/300e64a08d91aafaff8e05cca8fce899c43c069a))

### 🛠 Fixes & Updates

* imports ([#1050](https://github.com/readmeio/markdown/issues/1050)) ([f4aca39](https://github.com/readmeio/markdown/commit/f4aca39491be4cd23773b69f6049e0d36357e155))
* make cards responsive ([#1049](https://github.com/readmeio/markdown/issues/1049)) ([6a96091](https://github.com/readmeio/markdown/commit/6a9609136239e7cd7e68609a3a89e6fa78c29478))

## Version 7.13.0
### ✨ New & Improved

* trigger build ([449acc6](https://github.com/readmeio/markdown/commit/449acc6d89413cea5210127adf8d6a944d995582))

### 🛠 Fixes & Updates

* add missing export ([#1047](https://github.com/readmeio/markdown/issues/1047)) ([12f87f8](https://github.com/readmeio/markdown/commit/12f87f861cc3ec9bd1513bd7c96c9dc5c0292595))
* skip mermaid test ([#1048](https://github.com/readmeio/markdown/issues/1048)) ([07ae215](https://github.com/readmeio/markdown/commit/07ae215e927594b0cf4b9f680f601c738f56ede9))

## Version 7.12.1
### 🛠 Fixes & Updates

* migrating html with backticks ([#1046](https://github.com/readmeio/markdown/issues/1046)) ([4d70c24](https://github.com/readmeio/markdown/commit/4d70c240cc5b8c86881982c16002b85fd247198e))

## Version 7.12.0
### ✨ New & Improved

* add exports ([#1044](https://github.com/readmeio/markdown/issues/1044)) ([bf9ed34](https://github.com/readmeio/markdown/commit/bf9ed343bef93639e62d34cd970dae9f67a055fc))
* global vars ([#1039](https://github.com/readmeio/markdown/issues/1039)) ([ecb7f61](https://github.com/readmeio/markdown/commit/ecb7f61dd4c04eeec9b9380329f721036cc2a436))

### 🛠 Fixes & Updates

* add exports util with tests ([#1045](https://github.com/readmeio/markdown/issues/1045)) ([e5180a4](https://github.com/readmeio/markdown/commit/e5180a4cd77ad4b8f92303447b23680c084dcd89))

## Version 7.11.0
### ✨ New & Improved

* add title props to plain ([#1036](https://github.com/readmeio/markdown/issues/1036)) ([a3b7f50](https://github.com/readmeio/markdown/commit/a3b7f5035193fe271ccf8dfb546bed2189dbb3e2))

### 🛠 Fixes & Updates

* **deps:** bump debug from 4.3.7 to 4.4.0 ([#1038](https://github.com/readmeio/markdown/issues/1038)) ([a5a8061](https://github.com/readmeio/markdown/commit/a5a8061a8e28fc0254310f094be92fc976f171c6))
* **deps:** bump readmeio/rdme from 8 to 9 ([#1037](https://github.com/readmeio/markdown/issues/1037)) ([3f403de](https://github.com/readmeio/markdown/commit/3f403dec26db61d250bf33404300923838edf93d)), closes [/github.com/readmeio/rdme/blob/HEAD/#migrating-to-rdme10](https://github.com/readmeio//github.com/readmeio/rdme/blob/HEAD//issues/migrating-to-rdme10) [#1099](https://github.com/readmeio/markdown/issues/1099) [#1085](https://github.com/readmeio/markdown/issues/1085) [#1106](https://github.com/readmeio/markdown/issues/1106) [#1107](https://github.com/readmeio/markdown/issues/1107) [#1068](https://github.com/readmeio/markdown/issues/1068) [#962](https://github.com/readmeio/markdown/issues/962) [#1067](https://github.com/readmeio/markdown/issues/1067) [github.com/readmeio/rdme/blob/d01d76fe3c2e4a98b4f5c415be03e589fbe3b56e/.releaserc.yml#L30](https://github.com/readmeio/github.com/readmeio/rdme/blob/d01d76fe3c2e4a98b4f5c415be03e589fbe3b56e/.releaserc.yml/issues/L30) [#1067](https://github.com/readmeio/markdown/issues/1067) [#1072](https://github.com/readmeio/markdown/issues/1072) [#1100](https://github.com/readmeio/markdown/issues/1100) [#1078](https://github.com/readmeio/markdown/issues/1078) [#1042](https://github.com/readmeio/markdown/issues/1042) [#908](https://github.com/readmeio/markdown/issues/908) [#901](https://github.com/readmeio/markdown/issues/901) [#1073](https://github.com/readmeio/markdown/issues/1073) [#1080](https://github.com/readmeio/markdown/issues/1080) [#961](https://github.com/readmeio/markdown/issues/961) [#963](https://github.com/readmeio/markdown/issues/963) [#993](https://github.com/readmeio/markdown/issues/993) [github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V20.md#2023-11-22-version-20100](https://github.com/readmeio/github.com/nodejs/node/blob/main/doc/changelogs/CHANGELOG_V20.md/issues/2023-11-22-version-20100) [#965](https://github.com/readmeio/markdown/issues/965) [#1080](https://github.com/readmeio/markdown/issues/1080) [#1106](https://github.com/readmeio/markdown/issues/1106) [#1105](https://github.com/readmeio/markdown/issues/1105) [#1098](https://github.com/readmeio/markdown/issues/1098) [#1099](https://github.com/readmeio/markdown/issues/1099) [#1100](https://github.com/readmeio/markdown/issues/1100)
* dont treat escapes as flow ([#1040](https://github.com/readmeio/markdown/issues/1040)) ([4692ece](https://github.com/readmeio/markdown/commit/4692ece7fc259575e4243c8b88c4178b244a6e1b))

## Version 7.10.4
### 🛠 Fixes & Updates

* allow spaces in variables ([#1035](https://github.com/readmeio/markdown/issues/1035)) ([5733446](https://github.com/readmeio/markdown/commit/5733446338e33e0a7ff959b395fe0efe61b1a696))
* remove old parser ([#1034](https://github.com/readmeio/markdown/issues/1034)) ([47aca89](https://github.com/readmeio/markdown/commit/47aca8914d3c7570a1ef628cbef8e2e0710ccebe))

## Version 7.10.3
### 🛠 Fixes & Updates

* dont externalize mermaid ([#1033](https://github.com/readmeio/markdown/issues/1033)) ([030c4e6](https://github.com/readmeio/markdown/commit/030c4e6b02495cab2718b7169851c84c07437314))

## Version 7.10.2
### 🛠 Fixes & Updates

* add button labels ([#1031](https://github.com/readmeio/markdown/issues/1031)) ([6555fc0](https://github.com/readmeio/markdown/commit/6555fc0aace4040c9abf09b0a76ff8a95fbfe0e9))
* dont bundle rdmd ([#1032](https://github.com/readmeio/markdown/issues/1032)) ([21b7594](https://github.com/readmeio/markdown/commit/21b759457ad53b56c8b601dcfa6ceb4f3144f8a9))

## Version 7.10.1
### 🛠 Fixes & Updates

* update columns ([#1030](https://github.com/readmeio/markdown/issues/1030)) ([c33dc82](https://github.com/readmeio/markdown/commit/c33dc8279d26a1902309bd947efb5d7b003a1d17))

## Version 7.10.0
### ✨ New & Improved

* columns ([#1008](https://github.com/readmeio/markdown/issues/1008)) ([1a3625a](https://github.com/readmeio/markdown/commit/1a3625a88cfa8eabfc1b05968eef1b6ff3539819))

### 🛠 Fixes & Updates

* **deps:** bump @mdx-js/mdx from 3.0.1 to 3.1.0 ([#1023](https://github.com/readmeio/markdown/issues/1023)) ([cf28a98](https://github.com/readmeio/markdown/commit/cf28a9855d5a7476e94b555fad215e58e5b02d29))
* **deps:** bump @readme/emojis from 5.1.0 to 6.0.0 ([#1025](https://github.com/readmeio/markdown/issues/1025)) ([9feeb50](https://github.com/readmeio/markdown/commit/9feeb50ea0a78af8a72b5390518b6a1a627b1970)), closes [readmeio/emojis#85](https://github.com/readmeio/emojis/issues/85) [#85](https://github.com/readmeio/markdown/issues/85)
* **deps:** bump core-js from 3.38.1 to 3.39.0 ([#1027](https://github.com/readmeio/markdown/issues/1027)) ([3963833](https://github.com/readmeio/markdown/commit/39638336718acc13d0f9520e58350d7cd7b38f51)), closes [/redirect.github.com/tc39/proposal-iterator-helpers/issues/284#event-14549961807](https://github.com/readmeio//redirect.github.com/tc39/proposal-iterator-helpers/issues/284/issues/event-14549961807)
* **deps:** bump debug from 4.3.4 to 4.3.7 ([#1022](https://github.com/readmeio/markdown/issues/1022)) ([8830a5d](https://github.com/readmeio/markdown/commit/8830a5d64e7fd98c44084c144c348165e8c217cb)), closes [debug-js/debug#819](https://github.com/debug-js/debug/issues/819) [debug-js/debug#969](https://github.com/debug-js/debug/issues/969) [debug-js/debug#969](https://github.com/debug-js/debug/issues/969) [#926](https://github.com/readmeio/markdown/issues/926) [#819](https://github.com/readmeio/markdown/issues/819) [#926](https://github.com/readmeio/markdown/issues/926)
* **deps:** bump emoji-regex from 10.3.0 to 10.4.0 ([#1020](https://github.com/readmeio/markdown/issues/1020)) ([8b4e8c7](https://github.com/readmeio/markdown/commit/8b4e8c71a0551240b966be3e2fb6c78edcb7c4ae)), closes [#113](https://github.com/readmeio/markdown/issues/113)
* **deps:** bump estree-util-value-to-estree from 3.1.1 to 3.2.1 ([#1026](https://github.com/readmeio/markdown/issues/1026)) ([19f2ff4](https://github.com/readmeio/markdown/commit/19f2ff471b48b88910c018f73fd43eefaa5a059f))
* **deps:** bump hast-util-from-html from 2.0.1 to 2.0.3 ([#1028](https://github.com/readmeio/markdown/issues/1028)) ([97a7ae7](https://github.com/readmeio/markdown/commit/97a7ae7bec0300ee44942dfb2ccf905b742454d0))
* **deps:** bump remark-mdx from 3.0.1 to 3.1.0 ([#1021](https://github.com/readmeio/markdown/issues/1021)) ([0b3b087](https://github.com/readmeio/markdown/commit/0b3b087905a2b84f9d8a7dd39aebd58e19772c35))
* removing our dependency on `trim` ([#1029](https://github.com/readmeio/markdown/issues/1029)) ([656187d](https://github.com/readmeio/markdown/commit/656187d0cae0e79f3ac373f20706fd9a953aa3dc))

## Version 7.9.0
### ✨ New & Improved

* migrate export ([#1009](https://github.com/readmeio/markdown/issues/1009)) ([a0433fe](https://github.com/readmeio/markdown/commit/a0433fec29aeca738a3c661a1e178ed08f96e151))

### 🛠 Fixes & Updates

* migrate tables with html ([#1005](https://github.com/readmeio/markdown/issues/1005)) ([2aa7b83](https://github.com/readmeio/markdown/commit/2aa7b83e8bf38525361a4d269425154a86b5da67))

## Version 7.8.0
### ✨ New & Improved

* compat parser ([#1004](https://github.com/readmeio/markdown/issues/1004)) ([ead267e](https://github.com/readmeio/markdown/commit/ead267eafd04f760b2598399faf9f3edcc18a61b))

### 🛠 Fixes & Updates

* bold in tables ([#1006](https://github.com/readmeio/markdown/issues/1006)) ([bc481d9](https://github.com/readmeio/markdown/commit/bc481d9bbf82f693858f3f5ece9e6b538c2aaaca))
* **deps:** bump actions/setup-node from 3 to 4 ([#821](https://github.com/readmeio/markdown/issues/821)) ([f96ea89](https://github.com/readmeio/markdown/commit/f96ea89ab7e00a80edb49b63ab22ac56158511ca)), closes [actions/setup-node#866](https://github.com/actions/setup-node/issues/866) [actions/setup-node#868](https://github.com/actions/setup-node/issues/868) [actions/setup-node#876](https://github.com/actions/setup-node/issues/876) [actions/setup-node#868](https://github.com/actions/setup-node/issues/868) [actions/setup-node#861](https://github.com/actions/setup-node/issues/861) [actions/setup-node#859](https://github.com/actions/setup-node/issues/859) [actions/setup-node#870](https://github.com/actions/setup-node/issues/870) [actions/setup-node#872](https://github.com/actions/setup-node/issues/872) [actions/setup-node#875](https://github.com/actions/setup-node/issues/875) [actions/setup-node#831](https://github.com/actions/setup-node/issues/831) [actions/setup-node#803](https://github.com/actions/setup-node/issues/803) [actions/setup-node#809](https://github.com/actions/setup-node/issues/809) [actions/setup-node#816](https://github.com/actions/setup-node/issues/816) [actions/setup-node#794](https://github.com/actions/setup-node/issues/794) [actions/setup-node#710](https://github.com/actions/setup-node/issues/710) [actions/setup-node#812](https://github.com/actions/setup-node/issues/812) [actions/setup-node#808](https://github.com/actions/setup-node/issues/808) [actions/setup-node#804](https://github.com/actions/setup-node/issues/804) [actions/setup-node#802](https://github.com/actions/setup-node/issues/802) [actions/setup-node#807](https://github.com/actions/setup-node/issues/807) [#876](https://github.com/readmeio/markdown/issues/876) [#868](https://github.com/readmeio/markdown/issues/868) [#866](https://github.com/readmeio/markdown/issues/866)
* **deps:** bump actions/upload-artifact from 3 to 4 ([#846](https://github.com/readmeio/markdown/issues/846)) ([5a72802](https://github.com/readmeio/markdown/commit/5a728029ce640a9bf480f5ac3772c82d1e64154b)), closes [actions/upload-artifact#464](https://github.com/actions/upload-artifact/issues/464) [actions/upload-artifact#313](https://github.com/actions/upload-artifact/issues/313) [actions/upload-artifact#436](https://github.com/actions/upload-artifact/issues/436) [#374](https://github.com/readmeio/markdown/issues/374) [#375](https://github.com/readmeio/markdown/issues/375) [#351](https://github.com/readmeio/markdown/issues/351) [actions/upload-artifact#327](https://github.com/actions/upload-artifact/issues/327) [actions/toolkit#1095](https://github.com/actions/toolkit/issues/1095) [actions/toolkit#1063](https://github.com/actions/toolkit/issues/1063) [#515](https://github.com/readmeio/markdown/issues/515) [#511](https://github.com/readmeio/markdown/issues/511) [#509](https://github.com/readmeio/markdown/issues/509) [#505](https://github.com/readmeio/markdown/issues/505)
* **deps:** bump braces from 3.0.2 to 3.0.3 ([#907](https://github.com/readmeio/markdown/issues/907)) ([6b017a7](https://github.com/readmeio/markdown/commit/6b017a7451ccca375413e08bdd947f94488180b1)), closes [#40](https://github.com/readmeio/markdown/issues/40) [#37](https://github.com/readmeio/markdown/issues/37) [#27](https://github.com/readmeio/markdown/issues/27)
* **deps:** bump core-js from 3.36.1 to 3.38.1 ([#1013](https://github.com/readmeio/markdown/issues/1013)) ([58ceef7](https://github.com/readmeio/markdown/commit/58ceef7c10832346ef1c07dd2885beb93db6e9a1)), closes [#1357](https://github.com/readmeio/markdown/issues/1357) [#1361](https://github.com/readmeio/markdown/issues/1361) [#1352](https://github.com/readmeio/markdown/issues/1352) [#1345](https://github.com/readmeio/markdown/issues/1345) [#1344](https://github.com/readmeio/markdown/issues/1344) [#1361](https://github.com/readmeio/markdown/issues/1361)
* **deps-dev:** bump css-loader from 6.11.0 to 7.1.2 ([#1015](https://github.com/readmeio/markdown/issues/1015)) ([6be77cf](https://github.com/readmeio/markdown/commit/6be77cf21d7c6ee08746e422bd16c7a4a52cdd60)), closes [#1600](https://github.com/readmeio/markdown/issues/1600) [#1590](https://github.com/readmeio/markdown/issues/1590) [#1577](https://github.com/readmeio/markdown/issues/1577) [#1600](https://github.com/readmeio/markdown/issues/1600) [#1590](https://github.com/readmeio/markdown/issues/1590) [#1577](https://github.com/readmeio/markdown/issues/1577) [#1600](https://github.com/readmeio/markdown/issues/1600) [#1596](https://github.com/readmeio/markdown/issues/1596) [#1595](https://github.com/readmeio/markdown/issues/1595) [#1591](https://github.com/readmeio/markdown/issues/1591) [#1587](https://github.com/readmeio/markdown/issues/1587) [#1586](https://github.com/readmeio/markdown/issues/1586)
* **deps:** bump dset from 3.1.3 to 3.1.4 ([#1018](https://github.com/readmeio/markdown/issues/1018)) ([be480d7](https://github.com/readmeio/markdown/commit/be480d723dd49eed256b9bb1f248c0b22bfcf549))
* **deps:** bump github/codeql-action from 2 to 3 ([#847](https://github.com/readmeio/markdown/issues/847)) ([4b97fe6](https://github.com/readmeio/markdown/commit/4b97fe64b666dc067f7f890aef12d0189d3baa59)), closes [#2203](https://github.com/readmeio/markdown/issues/2203) [#2195](https://github.com/readmeio/markdown/issues/2195) [#2185](https://github.com/readmeio/markdown/issues/2185) [#2156](https://github.com/readmeio/markdown/issues/2156) [#2151](https://github.com/readmeio/markdown/issues/2151) [#2147](https://github.com/readmeio/markdown/issues/2147) [#2141](https://github.com/readmeio/markdown/issues/2141) [#2124](https://github.com/readmeio/markdown/issues/2124) [#2121](https://github.com/readmeio/markdown/issues/2121) [/github.com/github/codeql-action/blob/main/#3230---08-jan-2024](https://github.com/readmeio//github.com/github/codeql-action/blob/main//issues/3230---08-jan-2024) [#2106](https://github.com/readmeio/markdown/issues/2106) [#2083](https://github.com/readmeio/markdown/issues/2083) [#2096](https://github.com/readmeio/markdown/issues/2096) [#2073](https://github.com/readmeio/markdown/issues/2073) [#2079](https://github.com/readmeio/markdown/issues/2079) [#2200](https://github.com/readmeio/markdown/issues/2200) [#2198](https://github.com/readmeio/markdown/issues/2198) [#2197](https://github.com/readmeio/markdown/issues/2197)
* **deps-dev:** bump jest-puppeteer from 8.0.6 to 10.1.4 ([#1016](https://github.com/readmeio/markdown/issues/1016)) ([33aa434](https://github.com/readmeio/markdown/commit/33aa4348602f4971cbfb1016c79c5fdb21e9fa08)), closes [#604](https://github.com/readmeio/markdown/issues/604) [#602](https://github.com/readmeio/markdown/issues/602) [#599](https://github.com/readmeio/markdown/issues/599) [#586](https://github.com/readmeio/markdown/issues/586) [#578](https://github.com/readmeio/markdown/issues/578) [#576](https://github.com/readmeio/markdown/issues/576) [#605](https://github.com/readmeio/markdown/issues/605)
* **deps:** bump micromatch from 4.0.5 to 4.0.8 ([#1019](https://github.com/readmeio/markdown/issues/1019)) ([7be267e](https://github.com/readmeio/markdown/commit/7be267eab1aabd44bff9e2d8a0c968dd4abdc6b2)), closes [#266](https://github.com/readmeio/markdown/issues/266)
* **deps-dev:** bump mini-css-extract-plugin from 2.8.1 to 2.9.1 ([#1017](https://github.com/readmeio/markdown/issues/1017)) ([9fb25da](https://github.com/readmeio/markdown/commit/9fb25da97ec086cf35fe696de53ab11d91821bb9))
* **deps-dev:** bump semantic-release from 22.0.12 to 24.2.0 ([#1011](https://github.com/readmeio/markdown/issues/1011)) ([443c843](https://github.com/readmeio/markdown/commit/443c8436ae032d323449bf950b9a4ce9fc23076c)), closes [#3462](https://github.com/readmeio/markdown/issues/3462) [#3460](https://github.com/readmeio/markdown/issues/3460) [#3436](https://github.com/readmeio/markdown/issues/3436) [#3423](https://github.com/readmeio/markdown/issues/3423) [#3462](https://github.com/readmeio/markdown/issues/3462) [#3489](https://github.com/readmeio/markdown/issues/3489) [#3488](https://github.com/readmeio/markdown/issues/3488) [#3486](https://github.com/readmeio/markdown/issues/3486) [#3487](https://github.com/readmeio/markdown/issues/3487) [#3485](https://github.com/readmeio/markdown/issues/3485) [#3483](https://github.com/readmeio/markdown/issues/3483) [#3450](https://github.com/readmeio/markdown/issues/3450) [#3481](https://github.com/readmeio/markdown/issues/3481) [#3424](https://github.com/readmeio/markdown/issues/3424)
* **deps-dev:** bump webpack from 5.91.0 to 5.95.0 ([#1014](https://github.com/readmeio/markdown/issues/1014)) ([b9c8dd2](https://github.com/readmeio/markdown/commit/b9c8dd2fb8bf37c03927b3d7f68f8ca6a3f84d1d))
* update conventional commits ([50a4be9](https://github.com/readmeio/markdown/commit/50a4be9f24d6b4eecbfe8407e551391cbf038d9d))
* upgrade conventionalcommits ([3646513](https://github.com/readmeio/markdown/commit/364651390700f3d84e7b5867e89d56cc085fb3e2))

## Version 7.7.3

### 🛠 Fixes & Updates

* docker build ([#1002](https://github.com/readmeio/markdown/issues/1002)) ([02bf11a](https://github.com/readmeio/markdown/commit/02bf11a9c7a416f4a5f60d232cc8f565cb693dc0))
* mermaid render ([#1001](https://github.com/readmeio/markdown/issues/1001)) ([872ce83](https://github.com/readmeio/markdown/commit/872ce8371759c9d2db03084800e29bd53fd3f4fe))

## Version 7.7.2

### 🛠 Fixes & Updates

* externalize mermaid ([#1000](https://github.com/readmeio/markdown/issues/1000)) ([de82144](https://github.com/readmeio/markdown/commit/de8214415f56f3e2eaa6f1ea8a538fa1ad0eb13a))

## Version 7.7.1

### 🛠 Fixes & Updates

* make mermaid optional ([#999](https://github.com/readmeio/markdown/issues/999)) ([7d5ee07](https://github.com/readmeio/markdown/commit/7d5ee07bdeea85accccf57eb1013881c28e5e6a5))

## Version 7.7.0

### ✨ New & Improved

* mermaid diagrams ([#994](https://github.com/readmeio/markdown/issues/994)) ([af6e306](https://github.com/readmeio/markdown/commit/af6e306595463f87dce8e9b415b5bb6478466c6e))


### 🛠 Fixes & Updates

* missing close icon ([#995](https://github.com/readmeio/markdown/issues/995)) ([7012fe3](https://github.com/readmeio/markdown/commit/7012fe3c0a0265639042c165b61f3a83a994ea64))
* replace node-sass ([#997](https://github.com/readmeio/markdown/issues/997)) ([3637314](https://github.com/readmeio/markdown/commit/36373146a1a134cedae0ccd6ff4e552a41c18c76))
* rollback html fixes ([#996](https://github.com/readmeio/markdown/issues/996)) ([8c96e92](https://github.com/readmeio/markdown/commit/8c96e923d9f0423504551bb0e9748c045dff66ca))

## Version 7.6.7

### ✨ New & Improved

* **Image:** match new alignment selectors ([#992](https://github.com/readmeio/markdown/issues/992)) ([73bca2b](https://github.com/readmeio/markdown/commit/73bca2b5c834c68de5138707c0151632790416ab))


### 🛠 Fixes & Updates

* better tag handling ([#991](https://github.com/readmeio/markdown/issues/991)) ([e6aa82d](https://github.com/readmeio/markdown/commit/e6aa82d256d0662571da0103633b94920d15e5fc))
* respect the top-level `copyButtons` option ([#990](https://github.com/readmeio/markdown/issues/990)) ([1242413](https://github.com/readmeio/markdown/commit/12424139bd02ee13b213e49f165961239798a519)), closes [#964](https://github.com/readmeio/markdown/issues/964) [/github.com/readmeio/markdown/blob/96f9644f04e6d8e3ffff6f9c014432f901c0b804/lib/compile.ts#L28](https://github.com/readmeio//github.com/readmeio/markdown/blob/96f9644f04e6d8e3ffff6f9c014432f901c0b804/lib/compile.ts/issues/L28) [/github.com/readmeio/markdown/blob/96f9644f04e6d8e3ffff6f9c014432f901c0b804/lib/compile.ts#L28](https://github.com/readmeio//github.com/readmeio/markdown/blob/96f9644f04e6d8e3ffff6f9c014432f901c0b804/lib/compile.ts/issues/L28) [/github.com/readmeio/markdown/blob/b9502adb306f099cd91e005df17c0be252019814/options.js#L1-L22](https://github.com/readmeio//github.com/readmeio/markdown/blob/b9502adb306f099cd91e005df17c0be252019814/options.js/issues/L1-L22)


### 📘 Tests & Docs

* readme updates ([#993](https://github.com/readmeio/markdown/issues/993)) ([3a4e30d](https://github.com/readmeio/markdown/commit/3a4e30d3349ff130e8b212293e6ffb44b3586278))

## Version 7.6.6

### 🛠 Fixes & Updates

* accordion toggle icon ([#985](https://github.com/readmeio/markdown/issues/985)) ([90bf6e6](https://github.com/readmeio/markdown/commit/90bf6e6fa5e28814452fca39e0c8233726ed4a94)), closes [/github.com/readmeio/markdown/pull/969/files#diff-909b2e4084c67e1c9a9d120d5421457bc8d4bd0d822396205a76e4eff3439841](https://github.com/readmeio//github.com/readmeio/markdown/pull/969/files/issues/diff-909b2e4084c67e1c9a9d120d5421457bc8d4bd0d822396205a76e4eff3439841)
* image captions  ([#986](https://github.com/readmeio/markdown/issues/986)) ([0db3627](https://github.com/readmeio/markdown/commit/0db362799f26b1797848da3ecdcd8534e844012f))

## Version 7.6.5

### 🛠 Fixes & Updates

* copy button icons ([#982](https://github.com/readmeio/markdown/issues/982)) ([bbe2060](https://github.com/readmeio/markdown/commit/bbe20604c8d7478c81f4f78cebf9e6cc0fb107e1))
* fallback for 5 ([#984](https://github.com/readmeio/markdown/issues/984)) ([c1ad0ac](https://github.com/readmeio/markdown/commit/c1ad0acfad933fdd099e1c4c73f1c5a759e88223)), closes [#c50a50](https://github.com/readmeio/markdown/issues/c50a50)
* inline mdx images ([#983](https://github.com/readmeio/markdown/issues/983)) ([3faa95d](https://github.com/readmeio/markdown/commit/3faa95d2da4f63fa129a604ad93547ce973792ae))
* legacy image migration ([#975](https://github.com/readmeio/markdown/issues/975)) ([c900d5f](https://github.com/readmeio/markdown/commit/c900d5f7bf5997cf939ad2e707480b922928ec2f))

## Version 7.6.4

### 🛠 Fixes & Updates

* yet another image code path ([#981](https://github.com/readmeio/markdown/issues/981)) ([887419c](https://github.com/readmeio/markdown/commit/887419c7404f41f2f887cf34b5e0a59ef27393be))

## Version 7.6.3

### 🛠 Fixes & Updates

* dont render markdown in toc ([#980](https://github.com/readmeio/markdown/issues/980)) ([c929bd0](https://github.com/readmeio/markdown/commit/c929bd07ec804357ea9c307231f63d0a69f2ee68))
* tables with inline code with newlines ([#979](https://github.com/readmeio/markdown/issues/979)) ([1de4f28](https://github.com/readmeio/markdown/commit/1de4f281594d41f76003429c52fef034df5de2d2))

## Version 7.6.2

### 🛠 Fixes & Updates

* migrating callouts ([#978](https://github.com/readmeio/markdown/issues/978)) ([df0cb27](https://github.com/readmeio/markdown/commit/df0cb271b01d2602a0beaf5138d522a9db7b7133))
* migrating image borders ([#977](https://github.com/readmeio/markdown/issues/977)) ([c5ff7cd](https://github.com/readmeio/markdown/commit/c5ff7cdcd819aa09983d39b781193ff793afbf50))
* migrating magic block tables with breaks ([#976](https://github.com/readmeio/markdown/issues/976)) ([b5092f2](https://github.com/readmeio/markdown/commit/b5092f23b7a0c921210412fe6bba2b4cbb5ea5b8))

## Version 7.6.1

### 🛠 Fixes & Updates

* migrate emphasis ([#974](https://github.com/readmeio/markdown/issues/974)) ([45279f3](https://github.com/readmeio/markdown/commit/45279f36b5f9944541a4fdb2dd5f24a29e23b843))

## Version 7.6.0

### ✨ New & Improved

* fontawesome 6 ([#969](https://github.com/readmeio/markdown/issues/969)) ([6360191](https://github.com/readmeio/markdown/commit/6360191a870feaf7c564c8c70d01f312fa7b9dfe))

## Version 7.5.4

### 🛠 Fixes & Updates

* migrating captions ([#971](https://github.com/readmeio/markdown/issues/971)) ([afa40af](https://github.com/readmeio/markdown/commit/afa40af686be5196783f663e33443d0773101b9b))

## Version 7.5.3

### 🛠 Fixes & Updates

* image blocks ([#968](https://github.com/readmeio/markdown/issues/968)) ([3cc4b4a](https://github.com/readmeio/markdown/commit/3cc4b4afc2227fa8b24fffe6a8ba6f819ca98e34))

## Version 7.5.2

### 🛠 Fixes & Updates

* compiling emoji ([#967](https://github.com/readmeio/markdown/issues/967)) ([a1e2d82](https://github.com/readmeio/markdown/commit/a1e2d82b113325b1a136177453b40389f603f94b))

## Version 7.5.1

### 🛠 Fixes & Updates

* image migration issues ([#965](https://github.com/readmeio/markdown/issues/965)) ([a30bc64](https://github.com/readmeio/markdown/commit/a30bc649e37dc70cb2497d50de6e1c529fbbbfc1))

## Version 7.5.0

### ✨ New & Improved

* pass through stringify options ([#963](https://github.com/readmeio/markdown/issues/963)) ([fb4fb7d](https://github.com/readmeio/markdown/commit/fb4fb7db1998463c9cf43764d533c14383e63a9f))


### 🛠 Fixes & Updates

* **rdmd to rmdx:** wrap scripts + styles in an <HTMLBlock> ([#954](https://github.com/readmeio/markdown/issues/954)) ([2c878b6](https://github.com/readmeio/markdown/commit/2c878b60ceb7b7b536330a900b7abe0b5df81e94))

## Version 7.4.3

### 🛠 Fixes & Updates

* undefined check ([#962](https://github.com/readmeio/markdown/issues/962)) ([cc4a53f](https://github.com/readmeio/markdown/commit/cc4a53ff2153ddffdd84aa4bbd1a9dda3ac75157))
* update tabs & accordions ui ([#961](https://github.com/readmeio/markdown/issues/961)) ([88636cd](https://github.com/readmeio/markdown/commit/88636cdd17d676408721cf7d1781f65b25aff248))

## Version 7.4.2

### ✨ New & Improved

* **Image:** fix alignment oddities ([#956](https://github.com/readmeio/markdown/issues/956)) ([7382d43](https://github.com/readmeio/markdown/commit/7382d43266a0f983b5351a9372f09ee97ebe73ab)), closes [/github.com/readmeio/markdown/pull/956/files#diff-1b96290f278c30bd682c1247de2db226763c471520a387108344a9d53d13de23R19](https://github.com/readmeio//github.com/readmeio/markdown/pull/956/files/issues/diff-1b96290f278c30bd682c1247de2db226763c471520a387108344a9d53d13de23R19) [/github.com/readmeio/markdown/pull/956/files#diff-19c7d495b0c7303322a8a6dcaf6813764594f9e77b9aabc2e5da9a1e274a6d92](https://github.com/readmeio//github.com/readmeio/markdown/pull/956/files/issues/diff-19c7d495b0c7303322a8a6dcaf6813764594f9e77b9aabc2e5da9a1e274a6d92)


### 🛠 Fixes & Updates

* image compiling ([#960](https://github.com/readmeio/markdown/issues/960)) ([6e3a7ac](https://github.com/readmeio/markdown/commit/6e3a7acc78fcd2016203c9ffd3cf04f8d22713cf))


### 📘 Tests & Docs

* update readme for MDX ([#957](https://github.com/readmeio/markdown/issues/957)) ([0b5f89b](https://github.com/readmeio/markdown/commit/0b5f89b86d4866fbe04b7c5f569becb443e0855d))

## Version 7.4.1

### 🛠 Fixes & Updates

* image styles ([#959](https://github.com/readmeio/markdown/issues/959)) ([f89c813](https://github.com/readmeio/markdown/commit/f89c813560ebf80cf712316cb89fa38d5984efa7))

## Version 7.4.0

### ✨ New & Improved

* trigger release ([034928b](https://github.com/readmeio/markdown/commit/034928b6aae112e01d99f93a9fd5bd1d75e1dfb7))


### 🛠 Fixes & Updates

* tabs component color ([#958](https://github.com/readmeio/markdown/issues/958)) ([61cac1c](https://github.com/readmeio/markdown/commit/61cac1c9c2ef10676ec65dcfa20ce7f97ea89d35))
* update component styling ([#955](https://github.com/readmeio/markdown/issues/955)) ([bd18389](https://github.com/readmeio/markdown/commit/bd18389053ccc90342e98198c057c9396d5ab501))

## Version 7.3.0

### ✨ New & Improved

* add downstream styles ([#953](https://github.com/readmeio/markdown/issues/953)) ([0b1b52d](https://github.com/readmeio/markdown/commit/0b1b52ded7aa6e59c945d47a5a579c8fe1ccf79b))


### 🛠 Fixes & Updates

* **img:** set src properly for magic image blocks ([#952](https://github.com/readmeio/markdown/issues/952)) ([8f71fce](https://github.com/readmeio/markdown/commit/8f71fce164fc66308d0d5fc4f8b87deb1eae7f0b)), closes [/github.com/readmeio/markdown/pull/952/files#diff-9b10647639421f1135101ae63ca87780ab63af9e81c8da0b00ea6d0ddd08b8b6R26-R50](https://github.com/readmeio//github.com/readmeio/markdown/pull/952/files/issues/diff-9b10647639421f1135101ae63ca87780ab63af9e81c8da0b00ea6d0ddd08b8b6R26-R50)

## Version 7.2.1

### 🛠 Fixes & Updates

* image block migration ([#951](https://github.com/readmeio/markdown/issues/951)) ([55dc0c9](https://github.com/readmeio/markdown/commit/55dc0c9cffe394ff5e07c28e63fb3c7f94508c9f))

## Version 7.2.0

### ✨ New & Improved

* update built-in components ([#950](https://github.com/readmeio/markdown/issues/950)) ([ba7d225](https://github.com/readmeio/markdown/commit/ba7d2250f2a7d86ea6c324b1352a4bad7b6c8080))

## Version 7.1.0

### ✨ New & Improved

* tabs component ([#948](https://github.com/readmeio/markdown/issues/948)) ([6e110d2](https://github.com/readmeio/markdown/commit/6e110d21429b87fecc1be1245921e0f76669735a))
* tags ([#949](https://github.com/readmeio/markdown/issues/949)) ([3429b11](https://github.com/readmeio/markdown/commit/3429b114addf8750f5e9b8b1e50cf4facddeb2a9))

## Version 7.0.0

### ⚠ BREAKING CHANGES

* CHANGE: MDX!

### ✨ New & Improved

* trigger release ([9183dd0](https://github.com/readmeio/markdown/commit/9183dd079bbfcce8d02c06f18290217c34546e2f))

## Version 6.89.0

### ⚠ BREAKING CHANGES

* CHANGE: MDX!

### ✨ New & Improved

* trigger release ([a54c07e](https://github.com/readmeio/markdown/commit/a54c07ecc7dafbcc2aaf7b1f91397c25bc24a66b))

## Version 6.88.0

### ⚠ BREAKING CHANGES

* CHANGE: This is a near complete rewrite of the library, and converts it to supporting MDX instead of markdown.

### ✨ New & Improved

* merge beta ([#947](https://github.com/readmeio/markdown/issues/947)) ([b9502ad](https://github.com/readmeio/markdown/commit/b9502adb306f099cd91e005df17c0be252019814))

## Version 6.75.0-beta.77

### 🛠 Fixes & Updates

* lists in table headers ([#943](https://github.com/readmeio/markdown/issues/943)) ([6a2e80f](https://github.com/readmeio/markdown/commit/6a2e80f82ed68b7203c412442b4b83165295d362))

## Version 6.75.0-beta.76

### 🛠 Fixes & Updates

* saving tables ([#942](https://github.com/readmeio/markdown/issues/942)) ([50c392e](https://github.com/readmeio/markdown/commit/50c392ea214eb123f53e756f00ab8a074bd7ff12))

## Version 6.75.0-beta.75

### 🛠 Fixes & Updates

* skip null align ([#940](https://github.com/readmeio/markdown/issues/940)) ([7880a89](https://github.com/readmeio/markdown/commit/7880a896b09bc1157bb86b61d5e0fc3d8e8461f4))

## Version 6.75.0-beta.74

### 🛠 Fixes & Updates

* use td ([47650a4](https://github.com/readmeio/markdown/commit/47650a4329f8454d1a2709942313bf887dc4f2d3))

## Version 6.75.0-beta.73

### 🛠 Fixes & Updates

* tables ([#938](https://github.com/readmeio/markdown/issues/938)) ([1cbb175](https://github.com/readmeio/markdown/commit/1cbb175c39dee1248baca69ca8f3791e4f490825))

## Version 6.75.0-beta.72

### ✨ New & Improved

* remark plugins ([#939](https://github.com/readmeio/markdown/issues/939)) ([2747c48](https://github.com/readmeio/markdown/commit/2747c482ca4185da205d24996bb236dd57bfb969))

## Version 6.75.0-beta.71

### ✨ New & Improved

* table blocks ([#937](https://github.com/readmeio/markdown/issues/937)) ([10852a0](https://github.com/readmeio/markdown/commit/10852a04529e28cb60b83eb03b185dc6228b1206))

## Version 6.75.0-beta.70

### 🛠 Fixes & Updates

* compatibility for unknown nodes ([#929](https://github.com/readmeio/markdown/issues/929)) ([5d21b54](https://github.com/readmeio/markdown/commit/5d21b540cafd67e49e3ae465cfbd91ddb651169c))

## Version 6.75.0-beta.69

### ✨ New & Improved

* force release ([d3e4da3](https://github.com/readmeio/markdown/commit/d3e4da356053453445343534a170f795cf153b05))


### 🛠 Fixes & Updates

* **beta:** nix errant log ([#934](https://github.com/readmeio/markdown/issues/934)) ([04b55eb](https://github.com/readmeio/markdown/commit/04b55eb1c6ef0f66e9de312be5d3a55b88755e88)), closes [#933](https://github.com/readmeio/markdown/issues/933) [/github.com/readmeio/markdown/pull/933#discussion_r1664579308](https://github.com/readmeio//github.com/readmeio/markdown/pull/933/issues/discussion_r1664579308)

## Version 6.75.0-beta.68

### 🛠 Fixes & Updates

* **beta:** toc generation when using MDX components ([#933](https://github.com/readmeio/markdown/issues/933)) ([c1408e3](https://github.com/readmeio/markdown/commit/c1408e3fa3c47d155101de9c4ec9f82819f25ca7))

## Version 6.75.0-beta.67

### ✨ New & Improved

* hast heading ids ([#932](https://github.com/readmeio/markdown/issues/932)) ([0075460](https://github.com/readmeio/markdown/commit/0075460eea3695861ab452f4551c5e9b188d0bfe))


### 🛠 Fixes & Updates

* **gha:** update github actions versions ([#930](https://github.com/readmeio/markdown/issues/930)) ([e728a90](https://github.com/readmeio/markdown/commit/e728a9019b423d7e9845e1dbfbf1cd0d6d95b648))

## Version 6.75.0-beta.66

### ✨ New & Improved

* add another html block test ([#928](https://github.com/readmeio/markdown/issues/928)) ([752be9e](https://github.com/readmeio/markdown/commit/752be9e0230c89824844ebad7f8267d2ae626117))


### 🛠 Fixes & Updates

* html block test ([#927](https://github.com/readmeio/markdown/issues/927)) ([7830a3d](https://github.com/readmeio/markdown/commit/7830a3d6e6601174a0bff585825a228032fe2673))

## Version 6.75.0-beta.66

### 🛠 Fixes & Updates

* html block test ([#927](https://github.com/readmeio/markdown/issues/927)) ([7830a3d](https://github.com/readmeio/markdown/commit/7830a3d6e6601174a0bff585825a228032fe2673))

## Version 6.75.0-beta.65

### ✨ New & Improved

* compatibility for rdmd image/embed components ([#919](https://github.com/readmeio/markdown/issues/919)) ([e631c8f](https://github.com/readmeio/markdown/commit/e631c8f0ebce74f2f49e0bc9657170ceddae3a86))

## Version 6.75.0-beta.64

### 🛠 Fixes & Updates

* add image component caption as children ([#918](https://github.com/readmeio/markdown/issues/918)) ([59e1bd3](https://github.com/readmeio/markdown/commit/59e1bd3206a6daaac50cfc2f39cb10fb21048698))

## Version 6.75.0-beta.63

### ✨ New & Improved

* readme-variable ([#913](https://github.com/readmeio/markdown/issues/913)) ([e3c4a5e](https://github.com/readmeio/markdown/commit/e3c4a5e45fa8dd3c106d55c6b6b1e6938073715c))

## Version 6.75.0-beta.62

### ✨ New & Improved

* mdx position ([#917](https://github.com/readmeio/markdown/issues/917)) ([0e080fa](https://github.com/readmeio/markdown/commit/0e080fabe93f7e2bd38aa2fa4718c6702e7ee2cf))

## Version 6.75.0-beta.61

### ✨ New & Improved

* increase code font size ([#912](https://github.com/readmeio/markdown/issues/912)) ([586515f](https://github.com/readmeio/markdown/commit/586515f8880f587f4854af8a1397193efa05e913)), closes [#915](https://github.com/readmeio/markdown/issues/915)

## Version 6.75.0-beta.60

### 🛠 Fixes & Updates

* updates to html block ([#906](https://github.com/readmeio/markdown/issues/906)) ([ddc97db](https://github.com/readmeio/markdown/commit/ddc97dbc9cafad133b4ac1e6f06eef067a1ca6d0))

## Version 6.75.0-beta.59

### ✨ New & Improved

* new <Cards> component ([#908](https://github.com/readmeio/markdown/issues/908)) ([4df0213](https://github.com/readmeio/markdown/commit/4df0213bbdce2345ce9914b5e80e90f8b048d501))

## Version 6.75.0-beta.58

### 🛠 Fixes & Updates

* decode HTML outside of component render ([#905](https://github.com/readmeio/markdown/issues/905)) ([9fdf13f](https://github.com/readmeio/markdown/commit/9fdf13fbc1a8bc1ec0fb207e0ed5da2c9cbd6163))

## Version 6.75.0-beta.57

### ✨ New & Improved

* jsx variables ([#899](https://github.com/readmeio/markdown/issues/899)) ([3ed86e3](https://github.com/readmeio/markdown/commit/3ed86e3e50f681e5dcde9a7315556f2a233cc011))

## Version 6.75.0-beta.56

### 🛠 Fixes & Updates

* embed rendering on the hub ([#904](https://github.com/readmeio/markdown/issues/904)) ([828f0a5](https://github.com/readmeio/markdown/commit/828f0a5debfa5d2352153413eaee933ec340f358))

## Version 6.75.0-beta.55

### ✨ New & Improved

* escapes ([#903](https://github.com/readmeio/markdown/issues/903)) ([94c37bc](https://github.com/readmeio/markdown/commit/94c37bc2dcd8bdfc63e7ecdd3ee761a93ee54924))

## Version 6.75.0-beta.54

### ✨ New & Improved

* add html to hast ([#901](https://github.com/readmeio/markdown/issues/901)) ([6de3d89](https://github.com/readmeio/markdown/commit/6de3d895bac72c2452b552ae8aedca75649aea23))


### 🛠 Fixes & Updates

* cleanup ([e34ebf5](https://github.com/readmeio/markdown/commit/e34ebf579c8a09eea04abe1815775c1c27d8100c))

## Version 6.75.0-beta.53

### 🛠 Fixes & Updates

* embeds and images save better ([#893](https://github.com/readmeio/markdown/issues/893)) ([67e0fec](https://github.com/readmeio/markdown/commit/67e0fec706d0538b9652552800aabe6f5ec0d97e))

## Version 6.75.0-beta.52

### 🛠 Fixes & Updates

* allow non-modules ([70b2a90](https://github.com/readmeio/markdown/commit/70b2a90580f64b1561d8f608ce83272561d3f26f))

## Version 6.75.0-beta.51

### ✨ New & Improved

* plain ([#898](https://github.com/readmeio/markdown/issues/898)) ([0b60259](https://github.com/readmeio/markdown/commit/0b60259b002a61964c0f0a85589d625946f508e9))


### 🛠 Fixes & Updates

* toc ([#900](https://github.com/readmeio/markdown/issues/900)) ([b3e8f7d](https://github.com/readmeio/markdown/commit/b3e8f7d0713361b87ad30077a79c0d08c5abb937))
* types ([86a199b](https://github.com/readmeio/markdown/commit/86a199bacc639772a6bbb7994c6132f8d58db3c5))

## Version 6.75.0-beta.50

### ✨ New & Improved

* trigger build ([e85772c](https://github.com/readmeio/markdown/commit/e85772c32393903cce88bcde5bee5755d46ad6ad))

## Version 6.75.0-beta.49

### 🛠 Fixes & Updates

* migration issues ([#896](https://github.com/readmeio/markdown/issues/896)) ([9752849](https://github.com/readmeio/markdown/commit/97528497c0a1694110d3fd303328480a3fc81a63))

## Version 6.75.0-beta.48

### ✨ New & Improved

* mdx TOC ([#883](https://github.com/readmeio/markdown/issues/883)) ([ef8f9a1](https://github.com/readmeio/markdown/commit/ef8f9a1a812f257146da11c64385edbd9dfb8c3a))

## Version 6.75.0-beta.47

### ✨ New & Improved

* translate recipes between mdx and md ([#892](https://github.com/readmeio/markdown/issues/892)) ([025c8cd](https://github.com/readmeio/markdown/commit/025c8cd54c346cb86d8b3dff4fc66882f7956ba5))

## Version 6.75.0-beta.46

### 🛠 Fixes & Updates

* add externals for node build ([#895](https://github.com/readmeio/markdown/issues/895)) ([3d6eb5d](https://github.com/readmeio/markdown/commit/3d6eb5d8471c0c75e810970a1358ab3964f8ce21))

## Version 6.75.0-beta.45

### 🛠 Fixes & Updates

* callout styling ([#891](https://github.com/readmeio/markdown/issues/891)) ([463b870](https://github.com/readmeio/markdown/commit/463b87037cc1b3164d94d97f70680ef3d1cd7826))

## Version 6.75.0-beta.44

### ✨ New & Improved

* fix glossary item ([#890](https://github.com/readmeio/markdown/issues/890)) ([4ec815f](https://github.com/readmeio/markdown/commit/4ec815fb48a160b9902caada92528b9807cb2ea2))

## Version 6.75.0-beta.43

### ✨ New & Improved

* load styles! ([bdb4441](https://github.com/readmeio/markdown/commit/bdb44414612858bcb26bef6f120001356bd36f6c))

## Version 6.75.0-beta.42

### 🛠 Fixes & Updates

* glossary ([#889](https://github.com/readmeio/markdown/issues/889)) ([d20f8e7](https://github.com/readmeio/markdown/commit/d20f8e76e2811762b8b153fca9b47d6a44ddd173))

## Version 6.75.0-beta.41

### 🛠 Fixes & Updates

* images ([#888](https://github.com/readmeio/markdown/issues/888)) ([4ecbdc7](https://github.com/readmeio/markdown/commit/4ecbdc79bc7c2d749f594947ab377c40cf013df2))

## Version 6.75.0-beta.40

### 🛠 Fixes & Updates

* callout breaks ([#887](https://github.com/readmeio/markdown/issues/887)) ([0949888](https://github.com/readmeio/markdown/commit/0949888ab04fc2e083dc787e2226a600c8965929))

## Version 6.75.0-beta.39

### 🛠 Fixes & Updates

* fix types ([47fc684](https://github.com/readmeio/markdown/commit/47fc684000e0ce1e86b42359f5e47dee2229529a))
* matching node names with main app ([#886](https://github.com/readmeio/markdown/issues/886)) ([1290014](https://github.com/readmeio/markdown/commit/1290014bb3caa595fcbb6a3540117b39e11bed35))
* update variable types ([#885](https://github.com/readmeio/markdown/issues/885)) ([1ccf82d](https://github.com/readmeio/markdown/commit/1ccf82d9fe1e8b36c5dbc90b67846565629eed9b))

## Version 6.75.0-beta.38

### ✨ New & Improved

* compatibility ([#881](https://github.com/readmeio/markdown/issues/881)) ([6432be8](https://github.com/readmeio/markdown/commit/6432be8bb67dd8423ec223eb6355c8b2fa0c217a))

## Version 6.75.0-beta.37

### 🛠 Fixes & Updates

* compilers ([#882](https://github.com/readmeio/markdown/issues/882)) ([6caaafd](https://github.com/readmeio/markdown/commit/6caaafd19de9c13ea4f48df23f74d889725b77ba))

## Version 6.75.0-beta.36

### ✨ New & Improved

* glossary niceness and more ([#879](https://github.com/readmeio/markdown/issues/879)) ([43b5256](https://github.com/readmeio/markdown/commit/43b525686b64f216dae32dbf0b64b03620f39ef3))

## Version 6.75.0-beta.35

### 🛠 Fixes & Updates

* callouts ([#880](https://github.com/readmeio/markdown/issues/880)) ([cf7e284](https://github.com/readmeio/markdown/commit/cf7e2845dd666a78d347c9f3ada2dea8f64c13bd))

## Version 6.75.0-beta.34

### ✨ New & Improved

* embeds! ([#878](https://github.com/readmeio/markdown/issues/878)) ([9dee309](https://github.com/readmeio/markdown/commit/9dee30984b10411016e625eba1f4bfe8b26e4233))

## Version 6.75.0-beta.33

### 🛠 Fixes & Updates

* dynamic import ([06a22ba](https://github.com/readmeio/markdown/commit/06a22bac10e95788f6703c174a1ab22b84697f9e))

## Version 6.75.0-beta.32

### ✨ New & Improved

* fix dynamic require ([2482231](https://github.com/readmeio/markdown/commit/24822311b1f6126a28e6b29d8f4f48d39ba0f78d))
* jsx-coercion ([#876](https://github.com/readmeio/markdown/issues/876)) ([b742c6c](https://github.com/readmeio/markdown/commit/b742c6c734cfef3bdf0a6657221a727a475e9eef))


### 🛠 Fixes & Updates

* types ([#877](https://github.com/readmeio/markdown/issues/877)) ([c0a4d66](https://github.com/readmeio/markdown/commit/c0a4d66723618a9bea8798e65006130015696bdf))

## Version 6.75.0-beta.31

### ✨ New & Improved

* html blocks! ([#875](https://github.com/readmeio/markdown/issues/875)) ([1761667](https://github.com/readmeio/markdown/commit/17616676527c2b431b56fa9e607d27dbd9e3ebd4))

## Version 6.75.0-beta.30

### ✨ New & Improved

* tables ([#874](https://github.com/readmeio/markdown/issues/874)) ([ec439ef](https://github.com/readmeio/markdown/commit/ec439ef36e869195c398ebce2c2b86d80be3d6c1))

## Version 6.75.0-beta.29

### ✨ New & Improved

* image components! ([#857](https://github.com/readmeio/markdown/issues/857)) ([0e015ce](https://github.com/readmeio/markdown/commit/0e015ce7b461c6c544ef34a76e997ea65af7eee8))

## Version 6.75.0-beta.28

### ✨ New & Improved

* **mdx:** gemoji ([#867](https://github.com/readmeio/markdown/issues/867)) ([21ff6f3](https://github.com/readmeio/markdown/commit/21ff6f3a16d9c6602daa6c8ed5af975e60756a12))
* mdx code tabs ([#871](https://github.com/readmeio/markdown/issues/871)) ([7cc4d30](https://github.com/readmeio/markdown/commit/7cc4d309811265aba9ac031c000b3e527a4526df))


### 🛠 Fixes & Updates

* update node-versions ([7d367a7](https://github.com/readmeio/markdown/commit/7d367a7532252c898089203e4e4839318fb19df8))

## Version 6.75.0-beta.27

### ✨ New & Improved

* variables and glossary ([#865](https://github.com/readmeio/markdown/issues/865)) ([aeebd7c](https://github.com/readmeio/markdown/commit/aeebd7ccc51356bdcaf286c8becfa979ae7ce22b))

## Version 6.75.0-beta.26

### ✨ New & Improved

* bump release ([f5dd329](https://github.com/readmeio/markdown/commit/f5dd329e159f105b2e5c3c78d5f68e667b58c266))
* bump release ([#863](https://github.com/readmeio/markdown/issues/863)) ([a8bc8d8](https://github.com/readmeio/markdown/commit/a8bc8d83bdfa6b60bd51c2955a41f2ddcaee137a))


### 🛠 Fixes & Updates

* update ci ([#860](https://github.com/readmeio/markdown/issues/860)) ([6f54f75](https://github.com/readmeio/markdown/commit/6f54f754dbe7ee906092de402a801ed6055e703b))

## Version 6.75.0-beta.25

### ✨ New & Improved

* pass in react ([#859](https://github.com/readmeio/markdown/issues/859)) ([34d9bb6](https://github.com/readmeio/markdown/commit/34d9bb6ae876c1c87784579a3691a115b3512b92))

## Version 6.75.0-beta.24

### ✨ New & Improved

* async run ([#858](https://github.com/readmeio/markdown/issues/858)) ([61a3e19](https://github.com/readmeio/markdown/commit/61a3e196d449e2df8393b1c7db56cf7901d54490))

## Version 6.75.0-beta.23

### ✨ New & Improved

* force release ([073ac1d](https://github.com/readmeio/markdown/commit/073ac1db504046b36d1d3f8618c5dc12700cd19b))

## Version 6.75.0-beta.22

### ✨ New & Improved

* update shighlighter ([3bbed6a](https://github.com/readmeio/markdown/commit/3bbed6a9268d0296486b4db7f3fcd6239d74b581))

## Version 6.75.0-beta.21

### ✨ New & Improved

* fix package name ([82ffcfe](https://github.com/readmeio/markdown/commit/82ffcfe5c49e6a8215c8c9958b5faacc5b7e26b6))

## Version 6.75.0-beta.20

### ✨ New & Improved

* package-lock ([6747a1f](https://github.com/readmeio/markdown/commit/6747a1fa94e26702377067cb058f75a0dadfc720))

## Version 6.75.0-beta.19

### ✨ New & Improved

* revert updates ([98eafe7](https://github.com/readmeio/markdown/commit/98eafe745e4ecc3b8de53a730e0eb6d7f654419b))

## Version 6.75.0-beta.18

### ✨ New & Improved

* build ([c3f2f5c](https://github.com/readmeio/markdown/commit/c3f2f5ce318bf8fb1f84c91a4154ae0ad839ff47))

## Version 6.75.0-beta.17

### ✨ New & Improved

* add usemdxcomponents option ([#848](https://github.com/readmeio/markdown/issues/848)) ([48351a2](https://github.com/readmeio/markdown/commit/48351a2961fd57f18a869bd714ab42ea2817a2f9))

## Version 6.75.0-beta.16

### ✨ New & Improved

* throw ([#844](https://github.com/readmeio/markdown/issues/844)) ([ecdba1b](https://github.com/readmeio/markdown/commit/ecdba1b4c6f7ef8396818c29f329c63aae570147))

## Version 6.75.0-beta.15

### ✨ New & Improved

* rename react ot compile ([#843](https://github.com/readmeio/markdown/issues/843)) ([52111ce](https://github.com/readmeio/markdown/commit/52111cef8482c18e1ec3be333f71d90f46284b4d))

## Version 6.75.0-beta.14

### 🛠 Fixes & Updates

* callout headings ([#842](https://github.com/readmeio/markdown/issues/842)) ([da78ea2](https://github.com/readmeio/markdown/commit/da78ea2f7d868b71a277ed9f7e902324c0c4a6ad))

## Version 6.75.0-beta.13

### ✨ New & Improved

* callouts ([#841](https://github.com/readmeio/markdown/issues/841)) ([02803ea](https://github.com/readmeio/markdown/commit/02803eac0bce745637659fbe18034655dd4dcad9))

## Version 6.75.0-beta.12

### ✨ New & Improved

* cleanup ([42ae43f](https://github.com/readmeio/markdown/commit/42ae43fa6bfb60987bf3d6dfac9f0d78cc9f1a16))

## Version 6.75.0-beta.11

### ✨ New & Improved

* actually use options ([3858c6e](https://github.com/readmeio/markdown/commit/3858c6e7682cd26804500104dc7c5daacc57fe5b))

## Version 6.75.0-beta.10

### ✨ New & Improved

* oops ([277b626](https://github.com/readmeio/markdown/commit/277b62664ae086cacfccfabb5d8aadc717172add))

## Version 6.75.0-beta.9

### ✨ New & Improved

* mdx callouts ([664dfc0](https://github.com/readmeio/markdown/commit/664dfc07b6b4a58a1b1ad67ec6efb434a2ceadab))

## Version 6.75.0-beta.8

### ✨ New & Improved

* fix name, oops ([32f090a](https://github.com/readmeio/markdown/commit/32f090a660cb8493776526b1af52c038a748c3ca))

## Version 6.75.0-beta.7

### ✨ New & Improved

* try umd ([ae038b1](https://github.com/readmeio/markdown/commit/ae038b1544a630b3c9b5218056a5195ec229de30))

## Version 6.75.0-beta.6

### ✨ New & Improved

* import ([ed72644](https://github.com/readmeio/markdown/commit/ed72644b87c02e308e73de0069d647842910e852))

## Version 6.75.0-beta.5

### ✨ New & Improved

* dont optimize? ([69c3a2e](https://github.com/readmeio/markdown/commit/69c3a2eb4a125ebd8352ff41b788be403ca95d9b))

## Version 6.75.0-beta.4

### ✨ New & Improved

* add default?! ([160d78b](https://github.com/readmeio/markdown/commit/160d78b74e41a3c342fe20357d53798329e3d34e))

## Version 6.75.0-beta.3

### ✨ New & Improved

* build ([7bede2e](https://github.com/readmeio/markdown/commit/7bede2e8cebb80a77d5160c67d89fc6947a47ae8))

## Version 6.75.0-beta.2

### ✨ New & Improved

* build ([46aac0a](https://github.com/readmeio/markdown/commit/46aac0afd92b4d0318565b57ed845d1f8abe89a6))

## Version 6.75.0-beta.1

### 📘 Tests & Docs

* tweaks ([6a4d831](https://github.com/readmeio/markdown/commit/6a4d831ee8b155c764a3c3e8dba0c0e282e6dba1))


### ✨ New & Improved

* compile + run ([aa95a65](https://github.com/readmeio/markdown/commit/aa95a65fae77fd9ffa7ec8a23b053aba4026c356))
* initial commit ([201162a](https://github.com/readmeio/markdown/commit/201162a1590f1cb83b41fbef0541436d69720852))
* mdx v1 ([a5faf6d](https://github.com/readmeio/markdown/commit/a5faf6d8202743340b320526db48bac936ae0331))
* mdx v1 ([3250aff](https://github.com/readmeio/markdown/commit/3250aff9669481feb3cf7c839ec96ba98e3a2cda))


### 🛠 Fixes & Updates

* ?? ([2e86b60](https://github.com/readmeio/markdown/commit/2e86b6087677f23901b220bb2de5c44440cd594e))
* cleanup ([5bef7c4](https://github.com/readmeio/markdown/commit/5bef7c485142913c4fd161ebe4a6569c72348893))
* cleanup ([ca4a841](https://github.com/readmeio/markdown/commit/ca4a841fbfcde172f85d4737f3dea572807dc505))
* dont raise ([c4e8a51](https://github.com/readmeio/markdown/commit/c4e8a516494e3b01a43cb33e3148845e3ae5f8b5))
* errors ([b6ed87e](https://github.com/readmeio/markdown/commit/b6ed87e0f80b32d5385d8c4ad23dea1fd4e3087b))
* fix some build stuff ([7147bad](https://github.com/readmeio/markdown/commit/7147bad85f1f1db1b0317bfdae79affa6e07962e))
* more deps + config ([b6cd0f1](https://github.com/readmeio/markdown/commit/b6cd0f1d349ae4faa83e7c473a68ea7407177c09))
* more errors ([2518d47](https://github.com/readmeio/markdown/commit/2518d47570c354fb2177ba43c724417a921897c0))
* reactProcessor ([a74109c](https://github.com/readmeio/markdown/commit/a74109cfda878ddb7997c80e2bc7c08002cee7c1))
* render callouts ([aaf5a75](https://github.com/readmeio/markdown/commit/aaf5a75277e17da130e5041b89c665b036b1dff2))
* render callouts + error boundary ([2dedb0a](https://github.com/readmeio/markdown/commit/2dedb0ab27b356902c2733066e5bab5c54b53fa0))
* types error ([518f698](https://github.com/readmeio/markdown/commit/518f698f937f89b6eea26daaf672badb8a77fb05))
* update demo styling ([bc7198e](https://github.com/readmeio/markdown/commit/bc7198e6c5c8573cec092554e5afe90d501ed8e0))
* update error boundary ([589f23d](https://github.com/readmeio/markdown/commit/589f23d5aba70458d96d26ab2a0ae77397a7aa62))
* update remark-parse version ([cd94111](https://github.com/readmeio/markdown/commit/cd94111ef9541dee8ba41eb8f31aef8351a1ace1))

## Version 6.87.1

### 🛠 Fixes & Updates

* **astToPlainText:** ignore null nodes ([#931](https://github.com/readmeio/markdown/issues/931)) ([6bd7dd0](https://github.com/readmeio/markdown/commit/6bd7dd089d408e8a708e4cc7c347599ed2bb0e3e))

## Version 6.87.0

### ✨ New & Improved

* force release ([39f5e34](https://github.com/readmeio/markdown/commit/39f5e34ebee879394b011cffb024150db7f95762))


### 🛠 Fixes & Updates

* **astToPlainText:** processor improvements ([#925](https://github.com/readmeio/markdown/issues/925)) ([0353cf5](https://github.com/readmeio/markdown/commit/0353cf533923535451d9e18971c7ab1f487c5781)), closes [/github.com/readmeio/markdown/pull/925/files#diff-7af6da0312613e76e9bbc069cbd431d6904f10ebd51a2a70ffc0cc126e249c83R14](https://github.com/readmeio//github.com/readmeio/markdown/pull/925/files/issues/diff-7af6da0312613e76e9bbc069cbd431d6904f10ebd51a2a70ffc0cc126e249c83R14) [/github.com/readmeio/markdown/pull/925/files#diff-7af6da0312613e76e9bbc069cbd431d6904f10ebd51a2a70ffc0cc126e249c83R7-R11](https://github.com/readmeio//github.com/readmeio/markdown/pull/925/files/issues/diff-7af6da0312613e76e9bbc069cbd431d6904f10ebd51a2a70ffc0cc126e249c83R7-R11) [#914](https://github.com/readmeio/markdown/issues/914) [#914](https://github.com/readmeio/markdown/issues/914)

## Version 6.86.1

### 🛠 Fixes & Updates

* **🔥:** handle `[null]` variable defaults ([376094a](https://github.com/readmeio/markdown/commit/376094a61ff583f5625485d30e3ac5a14fbf2dfc))

## Version 6.86.0

### ✨ New & Improved

* bump code font size ([#915](https://github.com/readmeio/markdown/issues/915)) ([abe17eb](https://github.com/readmeio/markdown/commit/abe17eb84549385125ccf23dcd33482a9717976a)), closes [#912](https://github.com/readmeio/markdown/issues/912)
* **astToPlainText:** improved ReadMe block serialization ([#916](https://github.com/readmeio/markdown/issues/916)) ([e2a85a0](https://github.com/readmeio/markdown/commit/e2a85a0761380d892ba826b029427f1ce3192170))

## Version 6.85.0

### ✨ New & Improved

* new `stripTags` option ([#914](https://github.com/readmeio/markdown/issues/914)) ([c8a1fdf](https://github.com/readmeio/markdown/commit/c8a1fdf88bc5abfe1997f16b0862fd98689e0ed4))

## Version 6.84.0

### ✨ New & Improved

* trigger release ([3dfbd42](https://github.com/readmeio/markdown/commit/3dfbd429503412edb9b7d7b6405a60b730e3b6b0))

## Version 6.83.0

### ✨ New & Improved

* support legacy gemoji ([#873](https://github.com/readmeio/markdown/issues/873)) ([c34b8fe](https://github.com/readmeio/markdown/commit/c34b8fe20581b96956aa3e17624e407e41a6e5e3))

## Version 6.82.1

### 🛠 Fixes & Updates

* saving multiple blocks in tables ([#872](https://github.com/readmeio/markdown/issues/872)) ([1e02182](https://github.com/readmeio/markdown/commit/1e02182ef5a3bc5b853d7017271134f371491166))
* update node-versions ([1242dc7](https://github.com/readmeio/markdown/commit/1242dc7f9ebfabe51387497e1ec2377d0f9726a4))

## Version 6.82.0

### ✨ New & Improved

* full emoji list ([#870](https://github.com/readmeio/markdown/issues/870)) ([2edc9db](https://github.com/readmeio/markdown/commit/2edc9db79a6b70db91f405d23b784490f555c83d))

## Version 6.81.0

### ✨ New & Improved

* export owlmoji ([#869](https://github.com/readmeio/markdown/issues/869)) ([58da953](https://github.com/readmeio/markdown/commit/58da95338044c872a1ba2cfe9270af156ffcdbd2))

## Version 6.80.0

### ✨ New & Improved

* use unicode emoji! ([#868](https://github.com/readmeio/markdown/issues/868)) ([b3fa92d](https://github.com/readmeio/markdown/commit/b3fa92d2c757880d940af50cda9de59b2ad6b17c))

## Version 6.79.0

### ✨ New & Improved

* update emojis ([#866](https://github.com/readmeio/markdown/issues/866)) ([d60e65f](https://github.com/readmeio/markdown/commit/d60e65f7bd0acc1ece4774320a4e115a60c0a344))

## Version 6.78.0

### ✨ New & Improved

* loosen react deps ([#852](https://github.com/readmeio/markdown/issues/852)) ([eba64ad](https://github.com/readmeio/markdown/commit/eba64ade9cac3119d20f857e3ef24e66e3276459))

## Version 6.77.3

### 🛠 Fixes & Updates

* wrap: false ([#855](https://github.com/readmeio/markdown/issues/855)) ([9372f59](https://github.com/readmeio/markdown/commit/9372f594727c16c079058f1c36c4b9344390ffb6))

## Version 6.77.2

### 🛠 Fixes & Updates

* add css attribute selector for firefox ([#845](https://github.com/readmeio/markdown/issues/845)) ([f289c1b](https://github.com/readmeio/markdown/commit/f289c1b3f90d75cb637e13361627b23144232cb2))
* dont require newline ([#854](https://github.com/readmeio/markdown/issues/854)) ([3b48c90](https://github.com/readmeio/markdown/commit/3b48c909b1a06fcf3224e99f8a2d63e4a0114725))

## Version 6.77.1

### 🛠 Fixes & Updates

* match tippy version to react-stylguidist ([#840](https://github.com/readmeio/markdown/issues/840)) ([9c0bea9](https://github.com/readmeio/markdown/commit/9c0bea9d78c141fa33aa9820a4dbed1c53f75a4f))

## Version 6.77.0

### ✨ New & Improved

* reusable content parser ([#838](https://github.com/readmeio/markdown/issues/838)) ([c9a1c1b](https://github.com/readmeio/markdown/commit/c9a1c1bc7b98e826b7532f53cea2b446354b0939))

## Version 6.76.0

### ✨ New & Improved

* build ([b5a74a6](https://github.com/readmeio/markdown/commit/b5a74a6db00414fb37cc29660c78c118f13aa370))

## Version 6.75.1

### 🛠 Fixes & Updates

* include shrinkwrap in npm output ([#837](https://github.com/readmeio/markdown/issues/837)) ([d7b2634](https://github.com/readmeio/markdown/commit/d7b2634270d94dc7a9df5d04733c5c72fcdd01d9))

## Version 6.75.0

### ✨ New & Improved

* release ([77bd495](https://github.com/readmeio/markdown/commit/77bd4959c786f1e949a9640ef294868fe2e23dd5))

## Version 6.74.4

### 🛠 Fixes & Updates

* **deps:** more security updates ([#835](https://github.com/readmeio/markdown/issues/835)) ([74bfdc0](https://github.com/readmeio/markdown/commit/74bfdc0dd131c8587e1eaeb9cc1186b8f520cac6))

## Version 6.74.3

### 🛠 Fixes & Updates

* add conditional to reusable content transformer ([#833](https://github.com/readmeio/markdown/issues/833)) ([fee6a85](https://github.com/readmeio/markdown/commit/fee6a855d0a58857621def8f2319c47f9d137267))
* **deps:** updates ([#834](https://github.com/readmeio/markdown/issues/834)) ([591c0e9](https://github.com/readmeio/markdown/commit/591c0e90e76e56966951155d7864c3e7db2e3a4b))

## Version 6.74.2

### 🛠 Fixes & Updates

* positional data in hast ([#831](https://github.com/readmeio/markdown/issues/831)) ([98789f1](https://github.com/readmeio/markdown/commit/98789f1d44ae2174a3837b9d6fa4672d489cb10d))

## Version 6.74.1

### 🛠 Fixes & Updates

* table flattening ([#830](https://github.com/readmeio/markdown/issues/830)) ([54e75f4](https://github.com/readmeio/markdown/commit/54e75f43db8c0424039ba8d3ff439dc069e012cb))

## Version 6.74.0

### ✨ New & Improved

* callout titles h2 ([#829](https://github.com/readmeio/markdown/issues/829)) ([be8b901](https://github.com/readmeio/markdown/commit/be8b9011ff88ab032ba819788c6a8b7058ab87f4)), closes [#828](https://github.com/readmeio/markdown/issues/828)

## Version 6.73.1

### 🛠 Fixes & Updates

* use semantic h3 ([#828](https://github.com/readmeio/markdown/issues/828)) ([372ca7b](https://github.com/readmeio/markdown/commit/372ca7b0e4fc6da85ed2582e68d7a9bccfc08aa6))

## Version 6.73.0

### ✨ New & Improved

* write out reusable content as tags ([#827](https://github.com/readmeio/markdown/issues/827)) ([5b3e0e2](https://github.com/readmeio/markdown/commit/5b3e0e2e50d15a141d0ff842fd52451f2ab79689))

## Version 6.72.0

### ✨ New & Improved

* allow disabling reusable content ([#826](https://github.com/readmeio/markdown/issues/826)) ([3c94936](https://github.com/readmeio/markdown/commit/3c9493649167a4244a2c4c6b30bf6b7862e7cd6d))

## Version 6.71.2

### 🛠 Fixes & Updates

* remove reference-link ([#819](https://github.com/readmeio/markdown/issues/819)) ([36487d5](https://github.com/readmeio/markdown/commit/36487d534eb5642e8c1875a882ac721b77718e17))


### ✨ New & Improved

* li clear float ([#825](https://github.com/readmeio/markdown/issues/825)) ([b5cc2e3](https://github.com/readmeio/markdown/commit/b5cc2e3a923adb79b3a20b4555b5145a4a7c671a))

## Version 6.71.1

### 🛠 Fixes & Updates

* darkmode typo ([#818](https://github.com/readmeio/markdown/issues/818)) ([9be0a84](https://github.com/readmeio/markdown/commit/9be0a84d45eae82bdbfcb484abaae08735cf1a50))

## Version 6.71.0

### ✨ New & Improved

* reusable content syntax ([#817](https://github.com/readmeio/markdown/issues/817)) ([62afb7d](https://github.com/readmeio/markdown/commit/62afb7dfc5ee7a2ab0f7297e0ed4439ecd3cbbc7))

## Version 6.70.1

### 🛠 Fixes & Updates

* normalize root level magic blocks ([#816](https://github.com/readmeio/markdown/issues/816)) ([a4db15f](https://github.com/readmeio/markdown/commit/a4db15fe97f3fedb35b400e03118ca5e125341b1))

## Version 6.70.0

### 🛠 Fixes & Updates

* use slug instead of name ([#815](https://github.com/readmeio/markdown/issues/815)) ([48b7ecd](https://github.com/readmeio/markdown/commit/48b7ecdf4f662bf32ca4ef0c60ef3e50aa8f36a9))


### ✨ New & Improved

* only save inlined magic when in a container ([#814](https://github.com/readmeio/markdown/issues/814)) ([227f12b](https://github.com/readmeio/markdown/commit/227f12b4f4653c98a6e661435daf91c26607874f))

## Version 6.69.0

### ✨ New & Improved

* single line magic blocks ([#812](https://github.com/readmeio/markdown/issues/812)) ([29585c1](https://github.com/readmeio/markdown/commit/29585c1998679ff1b598a732c74a38d552530603))

## Version 6.68.0

### ✨ New & Improved

* mdx-less reusable content ([#811](https://github.com/readmeio/markdown/issues/811)) ([cdebefd](https://github.com/readmeio/markdown/commit/cdebefdd3cb55c2f2c724cc397e98887c5d9867d))

## Version 6.67.0

### ✨ New & Improved

* increment version ([74b57e6](https://github.com/readmeio/markdown/commit/74b57e634e778c5493ae115e992a2925fcdb3187))

## Version 6.66.1

### 🛠 Fixes & Updates

* tables with invalid html ([#809](https://github.com/readmeio/markdown/issues/809)) ([6e98c6a](https://github.com/readmeio/markdown/commit/6e98c6a4b355cbcedc95c7b8315cae52736ba6ae))

## Version 6.66.0

### 🛠 Fixes & Updates

* **dependabot:** only notify on prod deps ([#802](https://github.com/readmeio/markdown/issues/802)) ([fb8cb96](https://github.com/readmeio/markdown/commit/fb8cb96c5101a4fc00bcc389e1e9387882ff4400))


### ✨ New & Improved

* adds new transformer for inline code nodes inside table cells ([#805](https://github.com/readmeio/markdown/issues/805)) ([9e42dd9](https://github.com/readmeio/markdown/commit/9e42dd9dedfee9da59ce7887dde947f940fa34f7))

## Version 6.65.3

### 🛠 Fixes & Updates

* compact headings ([#801](https://github.com/readmeio/markdown/issues/801)) ([64d707e](https://github.com/readmeio/markdown/commit/64d707ee561c7aa46d4581d458029be730efc030))

## Version 6.65.2

### 🛠 Fixes & Updates

* **code-tabs:** setting theme ([#786](https://github.com/readmeio/markdown/issues/786)) ([0be0a91](https://github.com/readmeio/markdown/commit/0be0a91560eaba0995e783e7cb6ae0292b432e53))
* tabindex for code and callouts without h3 ([#796](https://github.com/readmeio/markdown/issues/796)) ([1963bb0](https://github.com/readmeio/markdown/commit/1963bb0e4a1ead667e427ebf653c4118ce7325c7))

## Version 6.65.1

### 🛠 Fixes & Updates

* better variable parsing ([#792](https://github.com/readmeio/markdown/issues/792)) ([357a300](https://github.com/readmeio/markdown/commit/357a300b059f325b6bdef294e080a09801d8c923))

## Version 6.65.0

### ✨ New & Improved

* escaping code titles ([#790](https://github.com/readmeio/markdown/issues/790)) ([14395f8](https://github.com/readmeio/markdown/commit/14395f8ba5980f14007bf53f126c3dc489f22d37))

## Version 6.64.0

### 🛠 Fixes & Updates

* code tabs with * ([#787](https://github.com/readmeio/markdown/issues/787)) ([6068041](https://github.com/readmeio/markdown/commit/606804135feb2af5edae4e456cd2da4702860448))
* styles and toc ([#777](https://github.com/readmeio/markdown/issues/777)) ([a50de42](https://github.com/readmeio/markdown/commit/a50de4247d323ad45c7ffe3950898d65b6920912))


### ✨ New & Improved

* add focus and active states ([#788](https://github.com/readmeio/markdown/issues/788)) ([fd9ce0a](https://github.com/readmeio/markdown/commit/fd9ce0ac336125d56cd76ec88f17ca24528f2008))
* remove custom actions for deploying and launching Markdown review apps ([#784](https://github.com/readmeio/markdown/issues/784)) ([ac3af11](https://github.com/readmeio/markdown/commit/ac3af11f38c0dffafb36a323a0e8a9c4b544c587))

## Version 6.63.0

### 🛠 Fixes & Updates

* **stylelint:** upgrade to latest and fix all issues ([#774](https://github.com/readmeio/markdown/issues/774)) ([e12967c](https://github.com/readmeio/markdown/commit/e12967c35f67e6ca94c63d77d79a1aa14788114c))


### ✨ New & Improved

* trigger release ([a52d43a](https://github.com/readmeio/markdown/commit/a52d43adc5dcc2dbc364423355595b4d3bbd07b8))

## Version 6.62.6

### 🛠 Fixes & Updates

* **image:** center align ([#770](https://github.com/readmeio/markdown/issues/770)) ([06281f8](https://github.com/readmeio/markdown/commit/06281f84e8a0158ca1418b412733c8289aadfdd8))

## Version 6.62.5

### 🛠 Fixes & Updates

* glossary item border styles ([#768](https://github.com/readmeio/markdown/issues/768)) ([423e171](https://github.com/readmeio/markdown/commit/423e1715111d8a9d0a45e8ab1e14ab588238c9ab))

## Version 6.62.4

### 🛠 Fixes & Updates

* **deps-dev:** bump codeql scanner ([#764](https://github.com/readmeio/markdown/issues/764)) ([6fa1d08](https://github.com/readmeio/markdown/commit/6fa1d08a939bcec3f03938d40a69b4f1f22df283))
* react warning in image component ([#763](https://github.com/readmeio/markdown/issues/763)) ([5683f38](https://github.com/readmeio/markdown/commit/5683f3850a3254947e6e296a416d63fc7970393e))
* stylelint ([#756](https://github.com/readmeio/markdown/issues/756)) ([0412c1f](https://github.com/readmeio/markdown/commit/0412c1ff57f427aceb7fdf8c660e3658c7973157))

## Version 6.62.3

### 🛠 Fixes & Updates

* add css semi-colons ([#755](https://github.com/readmeio/markdown/issues/755)) ([70b0328](https://github.com/readmeio/markdown/commit/70b0328d16a8f5067d94ddff6f9af2e97a052caa))

## Version 6.62.2

### 🛠 Fixes & Updates

* **deps:** bumping syntax-highlighter ([#751](https://github.com/readmeio/markdown/issues/751)) ([f801658](https://github.com/readmeio/markdown/commit/f8016585b149884552e680ce67df572520f08041))

## Version 6.62.1

### 🛠 Fixes & Updates

* **deps:** bump @readme/syntax-highlighter ([#746](https://github.com/readmeio/markdown/issues/746)) ([24a4986](https://github.com/readmeio/markdown/commit/24a49864d459cc97706f7d5746a7e1bac6344c83))

## Version 6.62.0

### ✨ New & Improved

* allow colgroup + col ([#738](https://github.com/readmeio/markdown/issues/738)) ([9e1bd0d](https://github.com/readmeio/markdown/commit/9e1bd0d8f4bc95303583481b6d9bb3d9fdb28e80))

## Version 6.61.1

### 🛠 Fixes & Updates

* centering in firefox ([#721](https://github.com/readmeio/markdown/issues/721)) ([6a62281](https://github.com/readmeio/markdown/commit/6a62281827dd47e5fb0677232565b05e8e3d535e))
* **image:** force SVG dimensions in lightbox ([#734](https://github.com/readmeio/markdown/issues/734)) ([71fc4e5](https://github.com/readmeio/markdown/commit/71fc4e5033326a2a47772366d7fe4501f7b191df))

## Version 6.61.0

### ✨ New & Improved

* update emoji url ([#677](https://github.com/readmeio/markdown/issues/677)) ([7727d6b](https://github.com/readmeio/markdown/commit/7727d6bb81c6096a676047f940a4a01275f98e84))

## Version 6.60.1

### ✨ New & Improved

* **img:** pure css lightbox ([#672](https://github.com/readmeio/markdown/issues/672)) ([995c508](https://github.com/readmeio/markdown/commit/995c508800403f5b0e8b13f6d105f58efcdb2108))

## Version 6.60.0

### ✨ New & Improved

* add align attribute to images ([#644](https://github.com/readmeio/markdown/issues/644)) ([27b7412](https://github.com/readmeio/markdown/commit/27b7412f7f3ed384ff7f00d88c9f8980a0de2579))

## Version 6.59.1

### 🛠 Fixes & Updates

* treat code-tabs as div in hast ([#664](https://github.com/readmeio/markdown/issues/664)) ([7dc5a98](https://github.com/readmeio/markdown/commit/7dc5a9894efd4e0320edb6c460fd627643d51bec))

## Version 6.59.0

### 📘 Tests & Docs

* fixing a broken image link in the readme ([90bbb7d](https://github.com/readmeio/markdown/commit/90bbb7d0d6830c5a4725e3c65c239a542fbad6ca))
* **code blocks:** minor language change ([88f548e](https://github.com/readmeio/markdown/commit/88f548e55f598f67f0bb5921087f2383cbbb3e58))
* **callouts:** remove unnecessary metadata ([#651](https://github.com/readmeio/markdown/issues/651)) ([e6360be](https://github.com/readmeio/markdown/commit/e6360befd8ce1944b13465736c3947f8e4c46609))


### ✨ New & Improved

* **code-tabs:** treat single code blocks as tab ([#652](https://github.com/readmeio/markdown/issues/652)) ([d542538](https://github.com/readmeio/markdown/commit/d5425388ace8ec48edd9473afec9603efb9cd5bc))


### 🛠 Fixes & Updates

* **deps:** bump readmeio/rdme from 8.1.1 to 8.2.0 ([#648](https://github.com/readmeio/markdown/issues/648)) ([1d2ce39](https://github.com/readmeio/markdown/commit/1d2ce391bb5f5a48999c9a1684733a294ccb48f6))
* single code tab title ([#654](https://github.com/readmeio/markdown/issues/654)) ([5a005f5](https://github.com/readmeio/markdown/commit/5a005f54bede97e2312fd8c5260a8c49ff0ee0c5))

## Version 6.58.1

### 🛠 Fixes & Updates

* callout error icon ([#645](https://github.com/readmeio/markdown/issues/645)) ([f33d2c7](https://github.com/readmeio/markdown/commit/f33d2c7e0734a1c23f9cb62db25086a081e5bf5d))

## Version 6.58.0

### ✨ New & Improved

* **code:** remove dark mode ([#637](https://github.com/readmeio/markdown/issues/637)) ([f6a3ca4](https://github.com/readmeio/markdown/commit/f6a3ca4b926150120999aaf568ff6fbcc4fec253))


### 🛠 Fixes & Updates

* **deps:** bump readmeio/rdme from 8.0.4 to 8.1.1 ([#639](https://github.com/readmeio/markdown/issues/639)) ([bfcee5e](https://github.com/readmeio/markdown/commit/bfcee5ea8ce8153aef56288480a922c24a4ad396))
* git rid of globals ([#632](https://github.com/readmeio/markdown/issues/632)) ([fb40a33](https://github.com/readmeio/markdown/commit/fb40a3344d762f4f45869876d77c0654097e7f2e))
* **darkmode:** maybe ([#631](https://github.com/readmeio/markdown/issues/631)) ([c64f9f8](https://github.com/readmeio/markdown/commit/c64f9f8e016a51594422bb0489d2955f9ec5c0d9))

## Version 6.57.1

### 🛠 Fixes & Updates

* immutable options ([#630](https://github.com/readmeio/markdown/issues/630)) ([bac888b](https://github.com/readmeio/markdown/commit/bac888b3029320bf046f3d04c67f6724e2419698))

## Version 6.57.0

### ✨ New & Improved

* **code:** dark mode ([#625](https://github.com/readmeio/markdown/issues/625)) ([395a67e](https://github.com/readmeio/markdown/commit/395a67ef92be755811b54375d5b13987e7506648))
* show border for empty th ([#627](https://github.com/readmeio/markdown/issues/627)) ([804cdb0](https://github.com/readmeio/markdown/commit/804cdb0bc6707d6907ab9be1f4b9a9cf9a829136))


### 🛠 Fixes & Updates

* blank api headers crashing reference pages ([#628](https://github.com/readmeio/markdown/issues/628)) ([f40cf99](https://github.com/readmeio/markdown/commit/f40cf9975ef5a03fa22b8604fb6b8c353ada5178))

## Version 6.56.0

### 🛠 Fixes & Updates

* **deps-dev:** bump eslint from 8.25.0 to 8.27.0 ([#624](https://github.com/readmeio/markdown/issues/624)) ([bcb6393](https://github.com/readmeio/markdown/commit/bcb63931791d042d5c7e9c1b50cf43db22a1eab8))
* **deps:** bump readmeio/rdme from 7.5.0 to 8.0.0 ([#612](https://github.com/readmeio/markdown/issues/612)) ([53cdd23](https://github.com/readmeio/markdown/commit/53cdd235db82ba0227ce9293df400697f54a4f3d))
* **deps:** bump readmeio/rdme from 8.0.0 to 8.0.4 ([#621](https://github.com/readmeio/markdown/issues/621)) ([08d5789](https://github.com/readmeio/markdown/commit/08d5789eb573e30a6225fe7900be544b558c804a))


### ✨ New & Improved

* center iframes ([#620](https://github.com/readmeio/markdown/issues/620)) ([28a567b](https://github.com/readmeio/markdown/commit/28a567b6f0d12a3be974849657ba62c2e036df3b))

## Version 6.55.2

### 🛠 Fixes & Updates

* allow "compact" callouts ([#611](https://github.com/readmeio/markdown/issues/611)) ([b56d2fc](https://github.com/readmeio/markdown/commit/b56d2fcf854de69713897e9791fccedf2b287b52))

## Version 6.55.1

### 🛠 Fixes & Updates

* callouts with multiple blocks ([#610](https://github.com/readmeio/markdown/issues/610)) ([9a01f83](https://github.com/readmeio/markdown/commit/9a01f8391593c2fc830f49dbf54f9e72d68ddcbc))

## Version 6.55.0

### ✨ New & Improved

* html block ([#609](https://github.com/readmeio/markdown/issues/609)) ([6e9d8db](https://github.com/readmeio/markdown/commit/6e9d8db0d901f131206f3ac23400bfd844e0836c))

## Version 6.54.1

### 🛠 Fixes & Updates

* trim callout titles ([#608](https://github.com/readmeio/markdown/issues/608)) ([1d12893](https://github.com/readmeio/markdown/commit/1d12893c4cbaafac440a291c044cce24a51d8970))

## Version 6.54.0

### ✨ New & Improved

* allow nesting callouts ([#601](https://github.com/readmeio/markdown/issues/601)) ([e624b9a](https://github.com/readmeio/markdown/commit/e624b9a18de59e570e15b5f899de71af06d77d4e))


### 🛠 Fixes & Updates

* sparse tables ([#607](https://github.com/readmeio/markdown/issues/607)) ([2f043aa](https://github.com/readmeio/markdown/commit/2f043aa078cd3e21d1853cc2f5d15114ac2bf878))

## Version 6.53.1

### 📘 Tests & Docs

* add link for emoji list ([#547](https://github.com/readmeio/markdown/issues/547)) ([bab15ff](https://github.com/readmeio/markdown/commit/bab15ff32b750b028e14fe18642b37b0ba2137ea))


### 🛠 Fixes & Updates

* **deps-dev:** bump @testing-library/react from 12.1.2 to 12.1.5 ([#504](https://github.com/readmeio/markdown/issues/504)) ([a9ffb70](https://github.com/readmeio/markdown/commit/a9ffb708ee4429710443bc9cd84ce0bcf0dfa954))
* **deps:** bump npm from 8.10.0 to 8.13.2 ([#533](https://github.com/readmeio/markdown/issues/533)) ([3ca6ac8](https://github.com/readmeio/markdown/commit/3ca6ac886a2e28540aa01522cb3d83765f00724c))
* **deps:** bump nth-check from 2.0.0 to 2.0.1 ([#444](https://github.com/readmeio/markdown/issues/444)) ([67191cd](https://github.com/readmeio/markdown/commit/67191cd1ddd9bc1589a4b56c232ba6db1e95befc))
* **deps:** bump scss-tokenizer from 0.3.0 to 0.4.3 ([#596](https://github.com/readmeio/markdown/issues/596)) ([d91f5da](https://github.com/readmeio/markdown/commit/d91f5da4315aa0943013946698ec5b3a97911d4d))
* **deps:** bump semver-regex from 3.1.2 to 3.1.4 ([#497](https://github.com/readmeio/markdown/issues/497)) ([3171fcb](https://github.com/readmeio/markdown/commit/3171fcbe51438d4ec12f2778025e11af5b670ee9))
* **deps:** bump undici from 5.8.0 to 5.9.1 ([#572](https://github.com/readmeio/markdown/issues/572)) ([5028530](https://github.com/readmeio/markdown/commit/502853001d0cf10ebfc471c1c5772b42588448ba))
* dockerize browser tests ([#598](https://github.com/readmeio/markdown/issues/598)) ([c6a43ee](https://github.com/readmeio/markdown/commit/c6a43eeccc508c8e2f9465a2c74a29d0a13113ec))


### ✨ New & Improved

* **glossary:** dark mode ([#599](https://github.com/readmeio/markdown/issues/599)) ([6d9e7eb](https://github.com/readmeio/markdown/commit/6d9e7eb92ee958bd9db1e88bfbb316adf6efd3bd))

## Version 6.53.0

### ✨ New & Improved

* add lazy flag for images ([#594](https://github.com/readmeio/markdown/issues/594)) ([fda31b8](https://github.com/readmeio/markdown/commit/fda31b8dcc60706545d5e42e0c4ebbb0c06cdb5b))

## Version 6.52.2

### ✨ New & Improved

* **anchor:** menu item styling for doc links ([#589](https://github.com/readmeio/markdown/issues/589)) ([31dbf68](https://github.com/readmeio/markdown/commit/31dbf684832cf204eb952b50a2e59d60152975e5))

## Version 6.52.1

### 🛠 Fixes & Updates

* avoid nesting button in code block ([#587](https://github.com/readmeio/markdown/issues/587)) ([a9a5d5d](https://github.com/readmeio/markdown/commit/a9a5d5ded76bcc3ceb23147747342462bad19630))

## Version 6.52.0

### 🛠 Fixes & Updates

* **anchor:** ignore anchor hash when parsing internal link syntax ([#576](https://github.com/readmeio/markdown/issues/576)) ([25c5460](https://github.com/readmeio/markdown/commit/25c5460c975e7d353009a9610b0c50108cf4ed1d))


### ✨ New & Improved

* ensure bordered images are rendered via a magic block ([#579](https://github.com/readmeio/markdown/issues/579)) ([c3fb6f2](https://github.com/readmeio/markdown/commit/c3fb6f299dde6619dea8e789042f746242d486af))

## Version 6.51.0

### ✨ New & Improved

* always use ATX format for headers ([#571](https://github.com/readmeio/markdown/issues/571)) ([270e86f](https://github.com/readmeio/markdown/commit/270e86f50e93746561f97e3702ec52de5d23bd4c))

## Version 6.50.0

### 🛠 Fixes & Updates

* callout warning icon ([#564](https://github.com/readmeio/markdown/issues/564)) ([197ce6f](https://github.com/readmeio/markdown/commit/197ce6fce413b60dc3612d652f985cf8ce8fbfb7))


### ✨ New & Improved

* throw when parsing invalid magic block json ([#563](https://github.com/readmeio/markdown/issues/563)) ([72a59dc](https://github.com/readmeio/markdown/commit/72a59dcc2790fb2721504e7ddee69042e03163c3))

## Version 6.49.0

### ✨ New & Improved

* try using purecomponent for html ([#562](https://github.com/readmeio/markdown/issues/562)) ([6f44d4b](https://github.com/readmeio/markdown/commit/6f44d4b1cfe2ae2724ab425f08056a78c27138f4))

## Version 6.48.3

### 🛠 Fixes & Updates

* astToPlainText with lone image ([#561](https://github.com/readmeio/markdown/issues/561)) ([477322a](https://github.com/readmeio/markdown/commit/477322acfd54a03ad785edb6dcf01577d8665fa9))
* **deps:** bump readmeio/rdme from 7.2.2 to 7.5.0 ([#556](https://github.com/readmeio/markdown/issues/556)) ([7240820](https://github.com/readmeio/markdown/commit/7240820652c81b5391c4552353bf7901945e8288))
* **deps:** update packages ([#560](https://github.com/readmeio/markdown/issues/560)) ([fe99fbc](https://github.com/readmeio/markdown/commit/fe99fbc22111a50f25a9ef4dbd1e518f2bd71aa6))

## Version 6.48.2

### 🛠 Fixes & Updates

* images to plain text at the root ([#555](https://github.com/readmeio/markdown/issues/555)) ([ce2cc56](https://github.com/readmeio/markdown/commit/ce2cc56b28650b850ad04c6ea531f9bf95a112a5))

## Version 6.48.1

### 🛠 Fixes & Updates

* use title for images in plain text ([#554](https://github.com/readmeio/markdown/issues/554)) ([bdee9dd](https://github.com/readmeio/markdown/commit/bdee9ddbc79ee5fe16e9633eafbda645b15f69d9))

## Version 6.48.0

### ✨ New & Improved

* **glossary-item:** use react-tippy to control tooltips ([#553](https://github.com/readmeio/markdown/issues/553)) ([0302473](https://github.com/readmeio/markdown/commit/03024739dd439ebac3ffc45b35c073d80eb576c4))


### 🛠 Fixes & Updates

* correct first line spacing ([#552](https://github.com/readmeio/markdown/issues/552)) ([3495dff](https://github.com/readmeio/markdown/commit/3495dffa8542ab0ff7ef763c20f1e8c7d4d05bb1))

## Version 6.47.0

### ✨ New & Improved

* **release:** trigger build ([00b91cc](https://github.com/readmeio/markdown/commit/00b91ccfac60004ab7d8d78515c67a1ffe8d1797))
* updating our callout emoji regex to use `emoji-regex` ([#536](https://github.com/readmeio/markdown/issues/536)) ([87fdde2](https://github.com/readmeio/markdown/commit/87fdde2fe48d958694308e0b7facec18a7e6219e))
* upgrading out of date deps ([#542](https://github.com/readmeio/markdown/issues/542)) ([f8aae4f](https://github.com/readmeio/markdown/commit/f8aae4f9a387974079e8d958917e936755b45820))


### 🛠 Fixes & Updates

* **deps:** bump terser from 5.8.0 to 5.14.2 ([#546](https://github.com/readmeio/markdown/issues/546)) ([454eafe](https://github.com/readmeio/markdown/commit/454eafef0b9cf409bb3ef413b265dfca8a3afd7b))
* re-adding @commitlint/config-conventional back as a devDep ([ba2a4e7](https://github.com/readmeio/markdown/commit/ba2a4e72be7bc2d2251fb75a2151b247f042e518))
* **build:** try adding commitlint.config.js ([5288d20](https://github.com/readmeio/markdown/commit/5288d2028694cbe381af0bc32cc494783a59245b))

## Version 6.46.1

### 🛠 Fixes & Updates

* add alt text option for images ([#535](https://github.com/readmeio/markdown/issues/535)) ([4d7876b](https://github.com/readmeio/markdown/commit/4d7876b3bac9013626feef69bad4c879ad73565d))

## Version 6.46.0

### ✨ New & Improved

* don't render style in safeMode ([#525](https://github.com/readmeio/markdown/issues/525)) ([8a68880](https://github.com/readmeio/markdown/commit/8a6888017fdbcfe125353718773b5449952796bd))

## Version 6.45.0

### 🛠 Fixes & Updates

* **deps:** bump readmeio/rdme from 7.2.0 to 7.2.2 ([#522](https://github.com/readmeio/markdown/issues/522)) ([4b34bb4](https://github.com/readmeio/markdown/commit/4b34bb49deb84482c95726d83e3e8a8627bad01e))


### ✨ New & Improved

* fix plain string compiler ([#532](https://github.com/readmeio/markdown/issues/532)) ([278d5ed](https://github.com/readmeio/markdown/commit/278d5ed3e31b58799c46852d98c7d03e248df053))
* **demo:** polish sticky scrolling ([#523](https://github.com/readmeio/markdown/issues/523)) ([3c6c2e6](https://github.com/readmeio/markdown/commit/3c6c2e623e993ba7d8a2ff950ed12435040d0f6d))

## Version 6.44.0

### ✨ New & Improved

* **release:** trigger build ([ff9e757](https://github.com/readmeio/markdown/commit/ff9e757a8db1e2ad5ea4e3d095ecb09d06fb0f10))

## Version 6.43.2

### 🛠 Fixes & Updates

* support safeMode in node ([#520](https://github.com/readmeio/markdown/issues/520)) ([e5f7a74](https://github.com/readmeio/markdown/commit/e5f7a746ea80d53e15e95491e3b00fcd470d80de))

## Version 6.43.1

### 🛠 Fixes & Updates

* escape html when rendering in safeMode ([#519](https://github.com/readmeio/markdown/issues/519)) ([e1ae9e1](https://github.com/readmeio/markdown/commit/e1ae9e143135347a9fdf6df89477680d1e67f604))

## Version 6.43.0

### 🛠 Fixes & Updates

* **deps-dev:** bump jest-image-snapshot to ^5.1.0 ([91243a5](https://github.com/readmeio/markdown/commit/91243a52159212ce3ffe541fb38bbc02240475e9))


### ✨ New & Improved

* add safeMode flag ([#517](https://github.com/readmeio/markdown/issues/517)) ([4e79005](https://github.com/readmeio/markdown/commit/4e79005f3cc0c1820536657059ad3d2083a66e1d))

## Version 6.42.0

### ⚠ BREAKING CHANGES

* CHANGE: Certain tags and a lot of attributes will be stripped from html blocks

### 🛠 Fixes & Updates

* incrementing version ([4eeff92](https://github.com/readmeio/markdown/commit/4eeff927f347dc2ff951a05099acad0770254f1a))


### ✨ New & Improved

* incrementing version ([7639794](https://github.com/readmeio/markdown/commit/76397941cb4c454844961fd9fe0402e8067dbd75))

## Version 6.41.1

### 🛠 Fixes & Updates

* sanitize html blocks ([#510](https://github.com/readmeio/markdown/issues/510)) ([eb9759b](https://github.com/readmeio/markdown/commit/eb9759b279187549415aa3090a3d10ac9e252876))

## Version 6.41.0

### 🛠 Fixes & Updates

* auto-open review apps on Heroku ([#494](https://github.com/readmeio/markdown/issues/494)) ([427c917](https://github.com/readmeio/markdown/commit/427c917ec714409259aa94e9899e0437546efa02))
* don't run Review App workflow on Markdown PRs opened by Dependabot ([#506](https://github.com/readmeio/markdown/issues/506)) ([53865bd](https://github.com/readmeio/markdown/commit/53865bd86e8c3885428c402807911fef3c3c2e02))
* update deps ([#496](https://github.com/readmeio/markdown/issues/496)) ([41b8935](https://github.com/readmeio/markdown/commit/41b8935e2b68956053b0228d44c09cea9beb9be3))


### ✨ New & Improved

* add yaml compiler ([#509](https://github.com/readmeio/markdown/issues/509)) ([ac238d1](https://github.com/readmeio/markdown/commit/ac238d1d58164071eafeb893992662e4e00c6aec))

## Version 6.40.0

### 📘 Tests & Docs

* **callouts:** minor updates ([#445](https://github.com/readmeio/markdown/issues/445)) ([f99df00](https://github.com/readmeio/markdown/commit/f99df00ea2c11e9cae7d7023ae0795b991b04651))


### ✨ New & Improved

* add escape type ([#489](https://github.com/readmeio/markdown/issues/489)) ([dd3d851](https://github.com/readmeio/markdown/commit/dd3d851f2d0b165c851adf2469ef1b207e881745))

## Version 6.39.4

### 🛠 Fixes & Updates

* serializing images 😬 ([#488](https://github.com/readmeio/markdown/issues/488)) ([7b08151](https://github.com/readmeio/markdown/commit/7b08151783648773bd9790a4d6cb07a46ed9ffc4))

## Version 6.39.3

### 🛠 Fixes & Updates

* swap out our custom heading tokenizer to more closely follow remark-parse ([#486](https://github.com/readmeio/markdown/issues/486)) ([9140793](https://github.com/readmeio/markdown/commit/91407939a71616ac9764bc7b20025f69c91acf14))

## Version 6.39.2

### 🛠 Fixes & Updates

* auto-deploy changes to Heroku (markdown-demo) ([#484](https://github.com/readmeio/markdown/issues/484)) ([e425040](https://github.com/readmeio/markdown/commit/e4250404960f2e5b381c0aa57d3dc5ced52b652a))
* **table:** correctly save magic block ([#485](https://github.com/readmeio/markdown/issues/485)) ([66771c3](https://github.com/readmeio/markdown/commit/66771c3ef77b3f6664430edebbc6f8e1ed3e5bd4))
* update snapshot ([#479](https://github.com/readmeio/markdown/issues/479)) ([64e87f9](https://github.com/readmeio/markdown/commit/64e87f9be6bf8ddef2bcdc715a22b994b1708516))

## Version 6.39.1

### 🛠 Fixes & Updates

* **deps:** bump readmeio/rdme from 7.1.1 to 7.2.0 ([#474](https://github.com/readmeio/markdown/issues/474)) ([3c1564d](https://github.com/readmeio/markdown/commit/3c1564d9037596e41fbcd12aec5f8992744b101b))

## Version 6.39.0

### ✨ New & Improved

* save newlines with spaces ([#471](https://github.com/readmeio/markdown/issues/471)) ([63649e7](https://github.com/readmeio/markdown/commit/63649e73656f1e41c3c5ef7284ddad22d4831193))


### 🛠 Fixes & Updates

* **deps:** bump readmeio/rdme from 7.0.3 to 7.1.1 ([#468](https://github.com/readmeio/markdown/issues/468)) ([6eac32f](https://github.com/readmeio/markdown/commit/6eac32f06196a32d88f661b3169065eb4a2bf3df))
* save images in markdown format when they don't have a width ([#472](https://github.com/readmeio/markdown/issues/472)) ([b2cc22e](https://github.com/readmeio/markdown/commit/b2cc22ec45dbe05eb7b963e8ec9a3f1bc4aab02b))

## Version 6.38.8

### 📘 Tests & Docs

* updating the pr template ([#462](https://github.com/readmeio/markdown/issues/462)) ([7b513e0](https://github.com/readmeio/markdown/commit/7b513e0fbca17afa03d8b89a61429133b852b487))


### 🛠 Fixes & Updates

* new editor embed block empty state ([#466](https://github.com/readmeio/markdown/issues/466)) ([ad1f5f6](https://github.com/readmeio/markdown/commit/ad1f5f6d2c6d485f4977816fa930d2c3cadd8818))
* **tables:** preserve breaks in tables ([#467](https://github.com/readmeio/markdown/issues/467)) ([ea9ddb9](https://github.com/readmeio/markdown/commit/ea9ddb945fdc72f95c14ea7386f1ed00e7f32159))

## Version 6.38.7

### 🛠 Fixes & Updates

* **gemoji:** add compiler for font-awesome emojis ([#461](https://github.com/readmeio/markdown/issues/461)) ([36f0b9d](https://github.com/readmeio/markdown/commit/36f0b9d38a3e32cd8a77e0f7dd33e113de54f2a7))
* **deps:** bump minimist from 1.2.5 to 1.2.6 ([#458](https://github.com/readmeio/markdown/issues/458)) ([adc55c2](https://github.com/readmeio/markdown/commit/adc55c2a54295ecd8978d7d1d0589c18ed724d3c))
* **deps:** bump readmeio/rdme from 7.0.1 to 7.0.3 ([#459](https://github.com/readmeio/markdown/issues/459)) ([3433623](https://github.com/readmeio/markdown/commit/343362394183d22e9284ec835bd31b0f463a29a5))

## Version 6.38.6

### 🛠 Fixes & Updates

* **seo:** add href to TOC ([#455](https://github.com/readmeio/markdown/issues/455)) ([a99f57f](https://github.com/readmeio/markdown/commit/a99f57f926fdcdfc9791a6904794939d18194344))
* **deps:** bump readmeio/rdme from 7.0.0 to 7.0.1 ([#453](https://github.com/readmeio/markdown/issues/453)) ([39baac0](https://github.com/readmeio/markdown/commit/39baac074233aa2220ac4892d5fbe9d13dea40f6))
* **deps:** use `rdme` GitHub Action 🚀  ([#452](https://github.com/readmeio/markdown/issues/452)) ([3d811a6](https://github.com/readmeio/markdown/commit/3d811a629f2c6c1da74cc1effb03cbd292ff9d11))


### 📘 Tests & Docs

* also delete SECURITY.md ([6b0eb1f](https://github.com/readmeio/markdown/commit/6b0eb1f2bc3d973dfe028fa54af213dad0c3c14d))
* delete CoC in favor of shared org files ([6eb18ac](https://github.com/readmeio/markdown/commit/6eb18acce1cf5f77fd5f6417abea245c5bad996e))


### ✨ New & Improved

* add class for blank-line ([#457](https://github.com/readmeio/markdown/issues/457)) ([347cfa6](https://github.com/readmeio/markdown/commit/347cfa60cb45a23d3cb50671290b168bd91ce006))

## Version 6.38.5

### 📘 Tests & Docs

* graphql/JSX lang support, contributing ([#448](https://github.com/readmeio/markdown/issues/448)) ([e3c8b43](https://github.com/readmeio/markdown/commit/e3c8b435cdb7f97aa5ffb566c7e0e3a3fdb25534))


### 🛠 Fixes & Updates

* **SEO:** add href to TOC ([#447](https://github.com/readmeio/markdown/issues/447)) ([06a463e](https://github.com/readmeio/markdown/commit/06a463e540c94b4a250be9238ea0ee2de245e74a))
* **deps:** bump actions/checkout from 2.3.4 to 3 ([#442](https://github.com/readmeio/markdown/issues/442)) ([dd78e22](https://github.com/readmeio/markdown/commit/dd78e2289e141e8b116c3bcbc163eb2676cab0db))
* **deps:** bump actions/setup-node from 2.4.0 to 3 ([#440](https://github.com/readmeio/markdown/issues/440)) ([d134aab](https://github.com/readmeio/markdown/commit/d134aab5447f34cb695bb513f47e1b34f1164442))
* page crashing on invalid url in embed block ([#449](https://github.com/readmeio/markdown/issues/449)) ([f5715e8](https://github.com/readmeio/markdown/commit/f5715e86a0615201a7beb2b3dfd06e4be79f9945))
* **deps:** revert actions/checkout@v3 ([#450](https://github.com/readmeio/markdown/issues/450)) ([88460cd](https://github.com/readmeio/markdown/commit/88460cdc223d5aa90d77a2f5d8b993ce8e178592))

## Version 6.38.4

### 🛠 Fixes & Updates

* code block regex should allow empty tab contents ([#436](https://github.com/readmeio/markdown/issues/436)) ([282cc34](https://github.com/readmeio/markdown/commit/282cc349c2555e7995ec0a776e51f021956f0f12))

## Version 6.38.4-next.1

### 🛠 Fixes & Updates

* code block regex should allow empty tab contents ([#436](https://github.com/readmeio/markdown/issues/436)) ([282cc34](https://github.com/readmeio/markdown/commit/282cc349c2555e7995ec0a776e51f021956f0f12))

## Version 6.38.3

### 🛠 Fixes & Updates

* **deps-dev:** update @readme/variable to v13.6.7 ([b2af5f3](https://github.com/readmeio/markdown/commit/b2af5f314943dee0829b6168cbd108ce0f2a3642))

## Version 6.38.2

### 🛠 Fixes & Updates

* **deps:** bump @readme/emojis from 4.0.0 to 4.0.1 ([#384](https://github.com/readmeio/markdown/issues/384)) ([048ee9f](https://github.com/readmeio/markdown/commit/048ee9f913f4dad7422fd3bb979b30d3b0b52aea))
* **deps-dev:** update @readme/variable to v13.6.6 ([#424](https://github.com/readmeio/markdown/issues/424)) ([2faef66](https://github.com/readmeio/markdown/commit/2faef662f468f3693de3b8bd758ad0c8677cae34))
* **deps-dev:** update @readme/variable to v13.6.6 ([cbc6cce](https://github.com/readmeio/markdown/commit/cbc6cceb9aa791da9819dee7b7a3f7571bb4a886))

## Version 6.38.2-next.2

### 🛠 Fixes & Updates

* **deps-dev:** update @readme/variable to v13.6.6 ([#424](https://github.com/readmeio/markdown/issues/424)) ([2faef66](https://github.com/readmeio/markdown/commit/2faef662f468f3693de3b8bd758ad0c8677cae34))

## Version 6.38.2-next.1

### 🛠 Fixes & Updates

* **deps:** bump @readme/emojis from 4.0.0 to 4.0.1 ([#384](https://github.com/readmeio/markdown/issues/384)) ([048ee9f](https://github.com/readmeio/markdown/commit/048ee9f913f4dad7422fd3bb979b30d3b0b52aea))

## Version 6.38.1

### 📘 Tests & Docs

* align status badge ([f43f035](https://github.com/readmeio/markdown/commit/f43f0354c67b9f2778c1f33272854d565af215f1))


### 🛠 Fixes & Updates

* **devDeps:** update @readme/variable to 13.6.5 ([#419](https://github.com/readmeio/markdown/issues/419)) ([363f4fe](https://github.com/readmeio/markdown/commit/363f4fe2b441077ddc5a8de7bcc82b5f4d6eb172))
* **deps:** update @readme/variable to 13.6.5 ([992e275](https://github.com/readmeio/markdown/commit/992e275db48c27231263d0a9bcf0220b57a5eda2)), closes [#419](https://github.com/readmeio/markdown/issues/419)

## Version 6.38.0

### ✨ New & Improved

* add width support to image compiler ([#417](https://github.com/readmeio/markdown/issues/417)) ([8fc2d50](https://github.com/readmeio/markdown/commit/8fc2d500900c406f6685f3ed5596257fcaef9b39))

## Version 6.38.0-next.1

### ✨ New & Improved

* add width support to image compiler ([#417](https://github.com/readmeio/markdown/issues/417)) ([8fc2d50](https://github.com/readmeio/markdown/commit/8fc2d500900c406f6685f3ed5596257fcaef9b39))

## Version 6.37.0

### ✨ New & Improved

* compile custom magic blocks ([#399](https://github.com/readmeio/markdown/issues/399)) ([d62229a](https://github.com/readmeio/markdown/commit/d62229a6f12a6280ec4e313e22cdb1802b49796a))

## Version 6.36.2

### 🛠 Fixes & Updates

* upgrading syntax-highlighter to the latest release ([#396](https://github.com/readmeio/markdown/issues/396)) ([7fa4d87](https://github.com/readmeio/markdown/commit/7fa4d8754932116c423384894e7b61427debfb17))

## Version 6.36.1

### 🛠 Fixes & Updates

* bumping @readme/syntax-highlighter to resolve upstram webpack issues ([#394](https://github.com/readmeio/markdown/issues/394)) ([cb913ad](https://github.com/readmeio/markdown/commit/cb913ad329fc318340f46ff71e214c5092c45fbe))

## Version 6.36.0

### ✨ New & Improved

* upgrading syntax-highlighter to support Lua and Solidity ([#391](https://github.com/readmeio/markdown/issues/391)) ([3466ece](https://github.com/readmeio/markdown/commit/3466ecefc97405a3e2ebe953a1d754f4eb8be6b2))

## Version 6.36.0-next.1

### ✨ New & Improved

* upgrading syntax-highlighter to support Lua and Solidity ([#391](https://github.com/readmeio/markdown/issues/391)) ([3466ece](https://github.com/readmeio/markdown/commit/3466ecefc97405a3e2ebe953a1d754f4eb8be6b2))

## Version 6.35.1

### 🛠 Fixes & Updates

* allow undefined code children ([#390](https://github.com/readmeio/markdown/issues/390)) ([27c30f6](https://github.com/readmeio/markdown/commit/27c30f6ac03830d9b500bbfc0690963749261c5e))

## Version 6.35.1-next.1

### 🛠 Fixes & Updates

* allow undefined code children ([#390](https://github.com/readmeio/markdown/issues/390)) ([27c30f6](https://github.com/readmeio/markdown/commit/27c30f6ac03830d9b500bbfc0690963749261c5e))

## Version 6.35.0

### ✨ New & Improved

* more compiler updates ([#383](https://github.com/readmeio/markdown/issues/383)) ([313e905](https://github.com/readmeio/markdown/commit/313e9056e8eb114bc556bc50c163ebafaa6f1bcc))


### 🛠 Fixes & Updates

* release workflow yaml indent ([30dc493](https://github.com/readmeio/markdown/commit/30dc493cea96e5d36c7c969ca6ba96375a396757))

## Version 6.35.0-next.1

### ✨ New & Improved

* more compiler updates ([#383](https://github.com/readmeio/markdown/issues/383)) ([313e905](https://github.com/readmeio/markdown/commit/313e9056e8eb114bc556bc50c163ebafaa6f1bcc))


### 🛠 Fixes & Updates

* release workflow yaml indent ([30dc493](https://github.com/readmeio/markdown/commit/30dc493cea96e5d36c7c969ca6ba96375a396757))

## Version 6.34.0

### ✨ New & Improved

* less lossy md() ([#377](https://github.com/readmeio/markdown/issues/377)) ([4189554](https://github.com/readmeio/markdown/commit/4189554e6f332ca396c6095ad3f028f567c7c2f3))

## Version 6.34.0-next.1

### ✨ New & Improved

* less lossy md() ([#377](https://github.com/readmeio/markdown/issues/377)) ([4189554](https://github.com/readmeio/markdown/commit/4189554e6f332ca396c6095ad3f028f567c7c2f3))

## Version 6.33.2

### 🛠 Fixes & Updates

* include icon in callout to string ([#373](https://github.com/readmeio/markdown/issues/373)) ([208ddb5](https://github.com/readmeio/markdown/commit/208ddb5ece9f6069b49adf5717cbc50988895705))
* **deps-dev:** upgrading eslint to v8 ([#363](https://github.com/readmeio/markdown/issues/363)) ([431dcae](https://github.com/readmeio/markdown/commit/431dcaefb99c4885324c5be429b876fe0946a0ad))

## Version 6.33.2-next.2

### 🛠 Fixes & Updates

* include icon in callout to string ([#373](https://github.com/readmeio/markdown/issues/373)) ([208ddb5](https://github.com/readmeio/markdown/commit/208ddb5ece9f6069b49adf5717cbc50988895705))

## Version 6.33.2-next.1

### 🛠 Fixes & Updates

* **deps-dev:** upgrading eslint to v8 ([#363](https://github.com/readmeio/markdown/issues/363)) ([431dcae](https://github.com/readmeio/markdown/commit/431dcaefb99c4885324c5be429b876fe0946a0ad))

## Version 6.33.1

### 🛠 Fixes & Updates

* allow indented code on first line ([#362](https://github.com/readmeio/markdown/issues/362)) ([2b55c09](https://github.com/readmeio/markdown/commit/2b55c092e669ddf1488c792748f9c9775742e97d))
* trigger release ([00a259b](https://github.com/readmeio/markdown/commit/00a259b436b69a1b3c907c75bf9b9dae2486caaa))

## Version 6.33.1-next.1

### 🛠 Fixes & Updates

* allow indented code on first line ([#362](https://github.com/readmeio/markdown/issues/362)) ([2b55c09](https://github.com/readmeio/markdown/commit/2b55c092e669ddf1488c792748f9c9775742e97d))

## Version 6.33.0

### 🛠 Fixes & Updates

* trigger release ([3a3b24c](https://github.com/readmeio/markdown/commit/3a3b24cbe80d0af7aeeab36cc0513bc6ca195181))


### ✨ New & Improved

* trigger release ([9549095](https://github.com/readmeio/markdown/commit/9549095fc9c4587812bd482bf2d1f52b295e53ff))

## Version 6.32.2

### 🛠 Fixes & Updates

* publish new release ([670b575](https://github.com/readmeio/markdown/commit/670b5752a7092f6da78b55839288846bb8db1df4))

## Version 6.32.2-next.1

### 🛠 Fixes & Updates

* publish new release ([670b575](https://github.com/readmeio/markdown/commit/670b5752a7092f6da78b55839288846bb8db1df4))

## Version 6.32.1

### 🛠 Fixes & Updates

* remove publishConfig ([#358](https://github.com/readmeio/markdown/issues/358)) ([1ad9913](https://github.com/readmeio/markdown/commit/1ad991305558f7eb6a27f029b57635faedd88d07))

## Version 6.32.1-next.1

### 🛠 Fixes & Updates

* remove publishConfig ([#358](https://github.com/readmeio/markdown/issues/358)) ([1ad9913](https://github.com/readmeio/markdown/commit/1ad991305558f7eb6a27f029b57635faedd88d07))

## Version 6.32.0-next.3

### 🛠 Fixes & Updates

* remove publishConfig ([#358](https://github.com/readmeio/markdown/issues/358)) ([1ad9913](https://github.com/readmeio/markdown/commit/1ad991305558f7eb6a27f029b57635faedd88d07))

## Version 6.32.0

### ✨ New & Improved

* autoregister custom component tags and attrs ([#342](https://github.com/readmeio/markdown/issues/342)) ([e58309a](https://github.com/readmeio/markdown/commit/e58309aa27aebd6fccfc73a32e0f25daa7167aa9))


### 🛠 Fixes & Updates

* dont load codemirror in node ([#317](https://github.com/readmeio/markdown/issues/317)) ([a640832](https://github.com/readmeio/markdown/commit/a6408323994c6ab16995ae314ad621810a1085fb))
* normalize h2 font-weight ([#352](https://github.com/readmeio/markdown/issues/352)) ([a6eedcf](https://github.com/readmeio/markdown/commit/a6eedcf3c6f5259778430250b112e306bbe17be2))

## Version 6.32.0-next.2

### 🛠 Fixes & Updates

* normalize h2 font-weight ([#352](https://github.com/readmeio/markdown/issues/352)) ([a6eedcf](https://github.com/readmeio/markdown/commit/a6eedcf3c6f5259778430250b112e306bbe17be2))

## Version 6.32.0-next.1

### ✨ New & Improved

* autoregister custom component tags and attrs ([#342](https://github.com/readmeio/markdown/issues/342)) ([e58309a](https://github.com/readmeio/markdown/commit/e58309aa27aebd6fccfc73a32e0f25daa7167aa9))

## Version 6.31.1-next.1

### 🛠 Fixes & Updates

* dont load codemirror in node ([#317](https://github.com/readmeio/markdown/issues/317)) ([a640832](https://github.com/readmeio/markdown/commit/a6408323994c6ab16995ae314ad621810a1085fb))

## Version 6.31.0

### 📘 Tests & Docs

* adding a code of conduct ([b00b1f5](https://github.com/readmeio/markdown/commit/b00b1f5b368970db97577a13a84bedbffc73afe5))


### ✨ New & Improved

* add dark option for code blocks ([#284](https://github.com/readmeio/markdown/issues/284)) ([885b844](https://github.com/readmeio/markdown/commit/885b8441a6ad423b4d59a14a7430c882f5ea1fad))


### 🛠 Fixes & Updates

* **deps:** bumping @readme/syntax-highlighter and @readme/variable ([#308](https://github.com/readmeio/markdown/issues/308)) ([36aca90](https://github.com/readmeio/markdown/commit/36aca902a8f1d900670c22d095373674c69b5c45))
* **deps:** bumping syntax-highlighter to support graphql ([#309](https://github.com/readmeio/markdown/issues/309)) ([c38ba00](https://github.com/readmeio/markdown/commit/c38ba0003dec308268f8f6afafa563f45872cd19)), closes [#173](https://github.com/readmeio/markdown/issues/173)
* package updates ([#316](https://github.com/readmeio/markdown/issues/316)) ([8740f2f](https://github.com/readmeio/markdown/commit/8740f2f48030e9b26328f76c3dfe631a54b50b2f))

## Version 6.31.0-next.1

### ✨ New & Improved

* add dark option for code blocks ([#284](https://github.com/readmeio/markdown/issues/284)) ([885b844](https://github.com/readmeio/markdown/commit/885b8441a6ad423b4d59a14a7430c882f5ea1fad))

## Version 6.30.7-next.1

### 📘 Tests & Docs

* adding a code of conduct ([b00b1f5](https://github.com/readmeio/markdown/commit/b00b1f5b368970db97577a13a84bedbffc73afe5))


### 🛠 Fixes & Updates

* **deps:** bumping @readme/syntax-highlighter and @readme/variable ([#308](https://github.com/readmeio/markdown/issues/308)) ([36aca90](https://github.com/readmeio/markdown/commit/36aca902a8f1d900670c22d095373674c69b5c45))
* **deps:** bumping syntax-highlighter to support graphql ([#309](https://github.com/readmeio/markdown/issues/309)) ([c38ba00](https://github.com/readmeio/markdown/commit/c38ba0003dec308268f8f6afafa563f45872cd19)), closes [#173](https://github.com/readmeio/markdown/issues/173)

## Version 6.30.6

### 📘 Tests & Docs

* **readme:** add Local Development section ([#283](https://github.com/readmeio/markdown/issues/283)) ([f2414ed](https://github.com/readmeio/markdown/commit/f2414ed570961c56b683c1547466265cf4ff596f))
* adding a security policy ([bbc81a2](https://github.com/readmeio/markdown/commit/bbc81a26d3a94c57e5345325d8cb0780d06bd467))
*
### 🛠 Fixes & Updates

* **deps-dev:** bump @readme/variable from 13.5.4 to 13.6.0 ([#307](https://github.com/readmeio/markdown/issues/307)) ([51da52a](https://github.com/readmeio/markdown/commit/51da52aa3a241c6f927cde5c60bcd0186a1da1ba))

## Version 6.30.6-next.5

### 🛠 Fixes & Updates

* **deps:** bumping syntax-highlighter to support graphql ([#309](https://github.com/readmeio/markdown/issues/309)) ([c38ba00](https://github.com/readmeio/markdown/commit/c38ba0003dec308268f8f6afafa563f45872cd19)), closes [#173](https://github.com/readmeio/markdown/issues/173)

## Version 6.30.6-next.4

### 📘 Tests & Docs

* adding a code of conduct ([b00b1f5](https://github.com/readmeio/markdown/commit/b00b1f5b368970db97577a13a84bedbffc73afe5))


### 🛠 Fixes & Updates

* **deps:** bumping @readme/syntax-highlighter and @readme/variable ([#308](https://github.com/readmeio/markdown/issues/308)) ([36aca90](https://github.com/readmeio/markdown/commit/36aca902a8f1d900670c22d095373674c69b5c45))

## Version 6.30.6-next.3

### 🛠 Fixes & Updates

* **deps-dev:** bump @readme/variable from 13.5.4 to 13.6.0 ([#307](https://github.com/readmeio/markdown/issues/307)) ([51da52a](https://github.com/readmeio/markdown/commit/51da52aa3a241c6f927cde5c60bcd0186a1da1ba))
* **deps:** bump actions/setup-node from 2.3.0 to 2.4.0 ([#251](https://github.com/readmeio/markdown/issues/251)) ([c013b36](https://github.com/readmeio/markdown/commit/c013b360570875390f44cfde458ece7a6d565c1a))
* **deps-dev:** bump semantic-release from 17.4.4 to 17.4.7 ([#277](https://github.com/readmeio/markdown/issues/277)) ([bfcfd3f](https://github.com/readmeio/markdown/commit/bfcfd3f4fb9eeb6d2c07d6bbb3435df70e6cefba))
* **chore:** bumping dependencies and resolving `npm audit` warnings ([#303](https://github.com/readmeio/markdown/issues/303)) ([3a79d61](https://github.com/readmeio/markdown/commit/3a79d61670ebd82a73d38bb6a677bb061276e5fb))

## Version 6.30.6-next.2

### 🛠 Fixes & Updates

* **chore:** bumping dependencies and resolving `npm audit` warnings ([#303](https://github.com/readmeio/markdown/issues/303)) ([3a79d61](https://github.com/readmeio/markdown/commit/3a79d61670ebd82a73d38bb6a677bb061276e5fb))

## Version 6.30.6-next.1

### 📘 Tests & Docs

* **readme:** add Local Development section ([#283](https://github.com/readmeio/markdown/issues/283)) ([f2414ed](https://github.com/readmeio/markdown/commit/f2414ed570961c56b683c1547466265cf4ff596f))
* adding a security policy ([bbc81a2](https://github.com/readmeio/markdown/commit/bbc81a26d3a94c57e5345325d8cb0780d06bd467))


### 🛠 Fixes & Updates

* **deps:** bump actions/setup-node from 2.3.0 to 2.4.0 ([#251](https://github.com/readmeio/markdown/issues/251)) ([c013b36](https://github.com/readmeio/markdown/commit/c013b360570875390f44cfde458ece7a6d565c1a))
* **deps-dev:** bump semantic-release from 17.4.4 to 17.4.7 ([#277](https://github.com/readmeio/markdown/issues/277)) ([bfcfd3f](https://github.com/readmeio/markdown/commit/bfcfd3f4fb9eeb6d2c07d6bbb3435df70e6cefba))

## Version 6.30.5

### 🛠 Fixes & Updates

* add back support for certain ranges of emoji ([#279](https://github.com/readmeio/markdown/issues/279)) ([163863f](https://github.com/readmeio/markdown/commit/163863f9d6d99009f1c6f1f1d08ef6f81bda3ab2))

## Version 6.30.5-next.1

### 🛠 Fixes & Updates

* add back support for certain ranges of emoji ([#279](https://github.com/readmeio/markdown/issues/279)) ([163863f](https://github.com/readmeio/markdown/commit/163863f9d6d99009f1c6f1f1d08ef6f81bda3ab2))

## Version 6.30.4

### 🛠 Fixes & Updates

* **deps-dev:** bump eslint from 7.31.0 to 7.32.0 ([#248](https://github.com/readmeio/markdown/issues/248)) ([76e5a79](https://github.com/readmeio/markdown/commit/76e5a7970c729a1198fec21c97e6eaacbc81b6a5))
* **deps:** minor package updates ([#263](https://github.com/readmeio/markdown/issues/263)) ([ca4c777](https://github.com/readmeio/markdown/commit/ca4c77765bfe50ee9a669aadab5bba0ef684a619))

## Version 6.30.3

### 🛠 Fixes & Updates

* <a href="javascript:alert('eek')">oops?</a> ([f3b7bc7](https://github.com/readmeio/markdown/commit/f3b7bc7d986e0fbf82a4b6d68707250434161d9a))
* **deps:** bump actions/setup-node from 2.2.0 to 2.3.0 ([#235](https://github.com/readmeio/markdown/issues/235)) ([95e3a2b](https://github.com/readmeio/markdown/commit/95e3a2b6599b49993df3106cbd20efb46d18e873))
* **deps-dev:** bump css-loader from 5.0.2 to 6.2.0 ([#229](https://github.com/readmeio/markdown/issues/229)) ([325396b](https://github.com/readmeio/markdown/commit/325396b299fd12bc03f5a763d938e12f6aefc1a7))
* **deps-dev:** bump jest-image-snapshot from 4.3.0 to 4.5.1 ([#211](https://github.com/readmeio/markdown/issues/211)) ([c31fd91](https://github.com/readmeio/markdown/commit/c31fd916c0f89bf41bac00697d94a06b89f9f5f7))
* **deps-dev:** bump puppeteer from 10.0.0 to 10.1.0 ([#216](https://github.com/readmeio/markdown/issues/216)) ([da27029](https://github.com/readmeio/markdown/commit/da27029c31a1bf25f4d594c427dabd005dc8ea21))
* **deps:** bump remark-slug from 6.0.0 to 6.1.0 ([#242](https://github.com/readmeio/markdown/issues/242)) ([dce932b](https://github.com/readmeio/markdown/commit/dce932b75d6e99a50cc1476163680cd489425c15))
* **dev-deps:** minor updates ([#240](https://github.com/readmeio/markdown/issues/240)) ([32ac1b7](https://github.com/readmeio/markdown/commit/32ac1b782fd9c6cc5ee5e6202fc9f291f2c03b95))
* variable stringification ([#241](https://github.com/readmeio/markdown/issues/241)) ([5059014](https://github.com/readmeio/markdown/commit/50590143b0768b89229f38dc8b059a38fef1800e))

## Version 6.30.3-next.3

### 🛠 Fixes & Updates

* variable stringification ([#241](https://github.com/readmeio/markdown/issues/241)) ([5059014](https://github.com/readmeio/markdown/commit/50590143b0768b89229f38dc8b059a38fef1800e))

## Version 6.30.3-next.2

### 🛠 Fixes & Updates

* **deps:** bump actions/setup-node from 2.2.0 to 2.3.0 ([#235](https://github.com/readmeio/markdown/issues/235)) ([95e3a2b](https://github.com/readmeio/markdown/commit/95e3a2b6599b49993df3106cbd20efb46d18e873))
* **deps-dev:** bump css-loader from 5.0.2 to 6.2.0 ([#229](https://github.com/readmeio/markdown/issues/229)) ([325396b](https://github.com/readmeio/markdown/commit/325396b299fd12bc03f5a763d938e12f6aefc1a7))
* **deps-dev:** bump jest-image-snapshot from 4.3.0 to 4.5.1 ([#211](https://github.com/readmeio/markdown/issues/211)) ([c31fd91](https://github.com/readmeio/markdown/commit/c31fd916c0f89bf41bac00697d94a06b89f9f5f7))
* **deps-dev:** bump puppeteer from 10.0.0 to 10.1.0 ([#216](https://github.com/readmeio/markdown/issues/216)) ([da27029](https://github.com/readmeio/markdown/commit/da27029c31a1bf25f4d594c427dabd005dc8ea21))
* **dev-deps:** minor updates ([#240](https://github.com/readmeio/markdown/issues/240)) ([32ac1b7](https://github.com/readmeio/markdown/commit/32ac1b782fd9c6cc5ee5e6202fc9f291f2c03b95))

## Version 6.30.3-next.1

### 🛠 Fixes & Updates

* <a href="javascript:alert('eek')">oops?</a> ([f3b7bc7](https://github.com/readmeio/markdown/commit/f3b7bc7d986e0fbf82a4b6d68707250434161d9a))

## Version 6.30.2

### 🛠 Fixes & Updates

* **a11y:** making image captions their alt text ([#231](https://github.com/readmeio/markdown/issues/231)) ([cd8ddfb](https://github.com/readmeio/markdown/commit/cd8ddfbe79b0701c713db3995912228cba900e3d))

## Version 6.30.2-next.1

### 🛠 Fixes & Updates

* **a11y:** making image captions their alt text ([#231](https://github.com/readmeio/markdown/issues/231)) ([cd8ddfb](https://github.com/readmeio/markdown/commit/cd8ddfbe79b0701c713db3995912228cba900e3d))

## Version 6.30.1

### 🛠 Fixes & Updates

* **heading:** add aria-label to anchors ([#230](https://github.com/readmeio/markdown/issues/230)) ([1df0220](https://github.com/readmeio/markdown/commit/1df0220e4995ecd64c93d2a0fe155d6ec9f956e2))
* **A11y:** making copy code button accessible ([#228](https://github.com/readmeio/markdown/issues/228)) ([2d8d594](https://github.com/readmeio/markdown/commit/2d8d59440c582111483950ba3f95746a59e31fc7))
* **toc:** wrap children in an <li> for screen readers controls ([#232](https://github.com/readmeio/markdown/issues/232)) ([6e983a3](https://github.com/readmeio/markdown/commit/6e983a325fffc9670a2763a48fcf230e7303fbe2))

## Version 6.30.1-next.3

### 🛠 Fixes & Updates

* **toc:** wrap children in an <li> for screen readers controls ([#232](https://github.com/readmeio/markdown/issues/232)) ([6e983a3](https://github.com/readmeio/markdown/commit/6e983a325fffc9670a2763a48fcf230e7303fbe2))

## Version 6.30.1-next.2

### 🛠 Fixes & Updates

* **heading:** add aria-label to anchors ([#230](https://github.com/readmeio/markdown/issues/230)) ([1df0220](https://github.com/readmeio/markdown/commit/1df0220e4995ecd64c93d2a0fe155d6ec9f956e2))

## Version 6.30.1-next.1

### 🛠 Fixes & Updates

* **A11y:** making copy code button accessible ([#228](https://github.com/readmeio/markdown/issues/228)) ([2d8d594](https://github.com/readmeio/markdown/commit/2d8d59440c582111483950ba3f95746a59e31fc7))

## Version 6.30.0

### 🛠 Fixes & Updates

* use different font size for h1 ([#220](https://github.com/readmeio/markdown/issues/220)) ([bdaa498](https://github.com/readmeio/markdown/commit/bdaa4985f7fdf4a9c8af93b1700eecc8a6ba5c61))


### ✨ New & Improved

* export callout icons ([#219](https://github.com/readmeio/markdown/issues/219)) ([7391b14](https://github.com/readmeio/markdown/commit/7391b143d4ae889556e4be0d7c78650049c143ba))

## Version 6.30.0-next.1

### ✨ New & Improved

* export callout icons ([#219](https://github.com/readmeio/markdown/issues/219)) ([7391b14](https://github.com/readmeio/markdown/commit/7391b143d4ae889556e4be0d7c78650049c143ba))

## Version 6.29.1-next.1

### 🛠 Fixes & Updates

* use different font size for h1 ([#220](https://github.com/readmeio/markdown/issues/220)) ([bdaa498](https://github.com/readmeio/markdown/commit/bdaa4985f7fdf4a9c8af93b1700eecc8a6ba5c61))

## Version 6.29.0

### 🛠 Fixes & Updates

* **deps-dev:** bump @babel/plugin-proposal-object-rest-spread ([#190](https://github.com/readmeio/markdown/issues/190)) ([0599876](https://github.com/readmeio/markdown/commit/0599876805f645bf9cc129c1eed28db27915328f))
* **deps-dev:** bump @babel/preset-env from 7.12.13 to 7.14.7 ([#197](https://github.com/readmeio/markdown/issues/197)) ([0eb0e19](https://github.com/readmeio/markdown/commit/0eb0e19b1761fd225d28e6f4ca62ab72b647b4e0))
* **deps-dev:** bump @commitlint/config-conventional ([#195](https://github.com/readmeio/markdown/issues/195)) ([43bc4b4](https://github.com/readmeio/markdown/commit/43bc4b47db7e7b82d8c162e42011c23960b99078))
* **deps:** bump actions/setup-node from 2.1.2 to 2.2.0 ([#205](https://github.com/readmeio/markdown/issues/205)) ([decc3bd](https://github.com/readmeio/markdown/commit/decc3bdb24fd904777e7a96296539ff06a835b2f))
* **deps-dev:** bump core-js from 3.8.3 to 3.15.2 ([#201](https://github.com/readmeio/markdown/issues/201)) ([6f8c953](https://github.com/readmeio/markdown/commit/6f8c9536488ea7b030cae18480fef775c6037110))
* **deps-dev:** bump eslint from 7.29.0 to 7.30.0 ([#209](https://github.com/readmeio/markdown/issues/209)) ([5309d0e](https://github.com/readmeio/markdown/commit/5309d0e2cc84e2eb6ad971d5d58ace789c1cedd3))
* **deps-dev:** bump husky from 4.3.8 to 7.0.1 ([#208](https://github.com/readmeio/markdown/issues/208)) ([1f09f4a](https://github.com/readmeio/markdown/commit/1f09f4ad0a308ac3b82e4663e59259baa73ee068))
* **deps-dev:** bump mini-css-extract-plugin from 1.3.6 to 2.1.0 ([#214](https://github.com/readmeio/markdown/issues/214)) ([427e304](https://github.com/readmeio/markdown/commit/427e3044e9cc04b38bef927b10ae28d040042c87))
* **deps:** bump rehype-raw from 4.0.2 to 5.1.0 ([#198](https://github.com/readmeio/markdown/issues/198)) ([43fc7f6](https://github.com/readmeio/markdown/commit/43fc7f60807966f500c6056f0071286aa0289f1a))
* removing the variable subpackage in favor of @readme/variable ([#207](https://github.com/readmeio/markdown/issues/207)) ([36768dc](https://github.com/readmeio/markdown/commit/36768dc7c44f39af36447f6e0a266f43bf8e7526))


### ✨ New & Improved

* export components ([#218](https://github.com/readmeio/markdown/issues/218)) ([4f888f6](https://github.com/readmeio/markdown/commit/4f888f6a4e0db2429b30652b32efceb2a6139fae))

## Version 6.29.0-next.1

### 🛠 Fixes & Updates

* **deps-dev:** bump @babel/plugin-proposal-object-rest-spread ([#190](https://github.com/readmeio/markdown/issues/190)) ([0599876](https://github.com/readmeio/markdown/commit/0599876805f645bf9cc129c1eed28db27915328f))
* **deps-dev:** bump @babel/preset-env from 7.12.13 to 7.14.7 ([#197](https://github.com/readmeio/markdown/issues/197)) ([0eb0e19](https://github.com/readmeio/markdown/commit/0eb0e19b1761fd225d28e6f4ca62ab72b647b4e0))
* **deps-dev:** bump @commitlint/config-conventional ([#195](https://github.com/readmeio/markdown/issues/195)) ([43bc4b4](https://github.com/readmeio/markdown/commit/43bc4b47db7e7b82d8c162e42011c23960b99078))
* **deps:** bump actions/setup-node from 2.1.2 to 2.2.0 ([#205](https://github.com/readmeio/markdown/issues/205)) ([decc3bd](https://github.com/readmeio/markdown/commit/decc3bdb24fd904777e7a96296539ff06a835b2f))
* **deps-dev:** bump core-js from 3.8.3 to 3.15.2 ([#201](https://github.com/readmeio/markdown/issues/201)) ([6f8c953](https://github.com/readmeio/markdown/commit/6f8c9536488ea7b030cae18480fef775c6037110))
* **deps-dev:** bump eslint from 7.29.0 to 7.30.0 ([#209](https://github.com/readmeio/markdown/issues/209)) ([5309d0e](https://github.com/readmeio/markdown/commit/5309d0e2cc84e2eb6ad971d5d58ace789c1cedd3))
* **deps-dev:** bump husky from 4.3.8 to 7.0.1 ([#208](https://github.com/readmeio/markdown/issues/208)) ([1f09f4a](https://github.com/readmeio/markdown/commit/1f09f4ad0a308ac3b82e4663e59259baa73ee068))
* **deps-dev:** bump mini-css-extract-plugin from 1.3.6 to 2.1.0 ([#214](https://github.com/readmeio/markdown/issues/214)) ([427e304](https://github.com/readmeio/markdown/commit/427e3044e9cc04b38bef927b10ae28d040042c87))
* **deps:** bump rehype-raw from 4.0.2 to 5.1.0 ([#198](https://github.com/readmeio/markdown/issues/198)) ([43fc7f6](https://github.com/readmeio/markdown/commit/43fc7f60807966f500c6056f0071286aa0289f1a))
* removing the variable subpackage in favor of @readme/variable ([#207](https://github.com/readmeio/markdown/issues/207)) ([36768dc](https://github.com/readmeio/markdown/commit/36768dc7c44f39af36447f6e0a266f43bf8e7526))


### ✨ New & Improved

* export components ([#218](https://github.com/readmeio/markdown/issues/218)) ([4f888f6](https://github.com/readmeio/markdown/commit/4f888f6a4e0db2429b30652b32efceb2a6139fae))

## Version 6.28.1

### 🛠 Fixes & Updates

* typos in variable subpackage exports ([#203](https://github.com/readmeio/markdown/issues/203)) ([4c6695e](https://github.com/readmeio/markdown/commit/4c6695efcc8dcdeb93c12dcdbb897f99529bedb8))

## Version 6.28.1-next.1

### 🛠 Fixes & Updates

* typos in variable subpackage exports ([#203](https://github.com/readmeio/markdown/issues/203)) ([4c6695e](https://github.com/readmeio/markdown/commit/4c6695efcc8dcdeb93c12dcdbb897f99529bedb8))

## Version 6.28.0

### 📘 Tests & Docs

* add category to each page ([#171](https://github.com/readmeio/markdown/issues/171)) ([9a5e1c6](https://github.com/readmeio/markdown/commit/9a5e1c613113f04523bbb7d83eacd0621fde570a))
* remove unnecessary slug parameter, newlines ([8e0ac53](https://github.com/readmeio/markdown/commit/8e0ac533255f9a95b956fbaaccb3c6957767ea11)), closes [/github.com/readmeio/markdown/pull/173#issuecomment-867169250](https://github.com/readmeio//github.com/readmeio/markdown/pull/173/issues/issuecomment-867169250)
* update custom CSS guidance ([#172](https://github.com/readmeio/markdown/issues/172)) ([5c3725d](https://github.com/readmeio/markdown/commit/5c3725d4bafd5c11fa3bb1cd93b6d725772d31a7))


### ✨ New & Improved

* adopt variable ([#200](https://github.com/readmeio/markdown/issues/200)) ([947e31e](https://github.com/readmeio/markdown/commit/947e31e08e02fe4d82c628ebd5bf3dd268ff3471))


### 🛠 Fixes & Updates

* **deps-dev:** bump @babel/core from 7.12.13 to 7.14.6 ([#169](https://github.com/readmeio/markdown/issues/169)) ([8666a71](https://github.com/readmeio/markdown/commit/8666a7150fb937d3fb4c2146543cb63649b369e8))
* **deps-dev:** bump @commitlint/cli from 11.0.0 to 12.1.4 ([#182](https://github.com/readmeio/markdown/issues/182)) ([50325ed](https://github.com/readmeio/markdown/commit/50325edf4388832a9a55d57974b2dc6782c65761))
* **deps-dev:** bump @commitlint/config-angular from 11.0.0 to 12.1.4 ([#162](https://github.com/readmeio/markdown/issues/162)) ([227c5ed](https://github.com/readmeio/markdown/commit/227c5edbed986810953c8e19ec345c651f696ee9))
* **deps-dev:** bump @readme/variable from 11.0.0 to 13.4.12 ([#188](https://github.com/readmeio/markdown/issues/188)) ([16724d8](https://github.com/readmeio/markdown/commit/16724d84940b5211716264577a080a5d95d7dbbe))
* **deps-dev:** bump babel-jest from 26.6.3 to 27.0.5 ([#187](https://github.com/readmeio/markdown/issues/187)) ([dd26212](https://github.com/readmeio/markdown/commit/dd262123e9dc6af8147c1250907014b2d92d8054))
* **deps-dev:** bump codemirror from 5.59.2 to 5.62.0 ([#177](https://github.com/readmeio/markdown/issues/177)) ([35eb916](https://github.com/readmeio/markdown/commit/35eb9165940c818aa848f37bc6a1dd317968fded))
* **deps-dev:** bump eslint from 7.19.0 to 7.29.0 ([#184](https://github.com/readmeio/markdown/issues/184)) ([7e032cf](https://github.com/readmeio/markdown/commit/7e032cfc4b91ac9b0f43e0931ae770d8ff54fcbe))
* **deps:** bump hast-util-sanitize from 2.0.3 to 4.0.0 ([#156](https://github.com/readmeio/markdown/issues/156)) ([e5fda67](https://github.com/readmeio/markdown/commit/e5fda673e975259b3b09a8260b93b52240c970d4))
* **deps-dev:** bump puppeteer from 9.1.1 to 10.0.0 ([#191](https://github.com/readmeio/markdown/issues/191)) ([3218a8d](https://github.com/readmeio/markdown/commit/3218a8d0221fe4b40b67fc922571d93479cbafb7))
* **deps:** bump rehype-react from 5.0.1 to 6.2.1 ([#175](https://github.com/readmeio/markdown/issues/175)) ([101218f](https://github.com/readmeio/markdown/commit/101218f9167247878720d0c98850ca51d5af3eff))
* **deps:** bump rehype-sanitize from 3.0.1 to 4.0.0 ([#176](https://github.com/readmeio/markdown/issues/176)) ([bb3956d](https://github.com/readmeio/markdown/commit/bb3956d5b5fbf16a1f0f19536efc12cff4d13029))
* **deps:** bump remark-disable-tokenizers from 1.0.24 to 1.1.0 ([#179](https://github.com/readmeio/markdown/issues/179)) ([53ae45f](https://github.com/readmeio/markdown/commit/53ae45ff00ac3433c8bfebaaa970047004d7bf36))
* **deps-dev:** bump semantic-release from 17.3.8 to 17.4.4 ([#181](https://github.com/readmeio/markdown/issues/181)) ([ad92db6](https://github.com/readmeio/markdown/commit/ad92db6be891a5a11d601798ae77bdfc0212f2ee))
* **deps:** bump unist-util-select from 3.0.4 to 4.0.0 ([#180](https://github.com/readmeio/markdown/issues/180)) ([caa51ff](https://github.com/readmeio/markdown/commit/caa51ff18be86c45e957997a3886f5b0c1ed91a1))
* **deps-dev:** bump webpack from 4.46.0 to 5.39.0 ([#170](https://github.com/readmeio/markdown/issues/170)) ([91523e8](https://github.com/readmeio/markdown/commit/91523e89e44a1bd8edaedf22d455e664fb1816d2))
* **deps-dev:** bump webpack-merge from 5.7.3 to 5.8.0 ([#174](https://github.com/readmeio/markdown/issues/174)) ([ea0aefa](https://github.com/readmeio/markdown/commit/ea0aefab27c0a3968878b8cedbdc1aec03acf3df))
* **deps:** general maintenance ([#186](https://github.com/readmeio/markdown/issues/186)) ([c2c59b7](https://github.com/readmeio/markdown/commit/c2c59b7a9948dfb92d406ef14621422ac5efd604))
* updatee package-log.json ([59e2df2](https://github.com/readmeio/markdown/commit/59e2df20ea46a21033464350ae4c82d9a3296a9c))
* **deps:** upgrading syntax-highlighter to 10.8.0 ([#185](https://github.com/readmeio/markdown/issues/185)) ([6f3c06c](https://github.com/readmeio/markdown/commit/6f3c06c34c3790e56dcdc5976bcadbd5206413cf))

## Version 6.28.0-next.1

### ✨ New & Improved

* adopt variable ([#200](https://github.com/readmeio/markdown/issues/200)) ([947e31e](https://github.com/readmeio/markdown/commit/947e31e08e02fe4d82c628ebd5bf3dd268ff3471))


### 🛠 Fixes & Updates

* **deps-dev:** bump @readme/variable from 11.0.0 to 13.4.12 ([#188](https://github.com/readmeio/markdown/issues/188)) ([16724d8](https://github.com/readmeio/markdown/commit/16724d84940b5211716264577a080a5d95d7dbbe))
* **deps-dev:** bump babel-jest from 26.6.3 to 27.0.5 ([#187](https://github.com/readmeio/markdown/issues/187)) ([dd26212](https://github.com/readmeio/markdown/commit/dd262123e9dc6af8147c1250907014b2d92d8054))
* **deps-dev:** bump eslint from 7.19.0 to 7.29.0 ([#184](https://github.com/readmeio/markdown/issues/184)) ([7e032cf](https://github.com/readmeio/markdown/commit/7e032cfc4b91ac9b0f43e0931ae770d8ff54fcbe))
* **deps-dev:** bump puppeteer from 9.1.1 to 10.0.0 ([#191](https://github.com/readmeio/markdown/issues/191)) ([3218a8d](https://github.com/readmeio/markdown/commit/3218a8d0221fe4b40b67fc922571d93479cbafb7))
* **deps:** bump unist-util-select from 3.0.4 to 4.0.0 ([#180](https://github.com/readmeio/markdown/issues/180)) ([caa51ff](https://github.com/readmeio/markdown/commit/caa51ff18be86c45e957997a3886f5b0c1ed91a1))
* **deps:** general maintenance ([#186](https://github.com/readmeio/markdown/issues/186)) ([c2c59b7](https://github.com/readmeio/markdown/commit/c2c59b7a9948dfb92d406ef14621422ac5efd604))
* updatee package-log.json ([59e2df2](https://github.com/readmeio/markdown/commit/59e2df20ea46a21033464350ae4c82d9a3296a9c))

## Version 6.27.3-next.4

### 🛠 Fixes & Updates

* **deps-dev:** bump webpack from 4.46.0 to 5.39.0 ([#170](https://github.com/readmeio/markdown/issues/170)) ([91523e8](https://github.com/readmeio/markdown/commit/91523e89e44a1bd8edaedf22d455e664fb1816d2))

## Version 6.27.3-next.3

### 🛠 Fixes & Updates

* **deps-dev:** bump @commitlint/cli from 11.0.0 to 12.1.4 ([#182](https://github.com/readmeio/markdown/issues/182)) ([50325ed](https://github.com/readmeio/markdown/commit/50325edf4388832a9a55d57974b2dc6782c65761))
* **deps:** bump hast-util-sanitize from 2.0.3 to 4.0.0 ([#156](https://github.com/readmeio/markdown/issues/156)) ([e5fda67](https://github.com/readmeio/markdown/commit/e5fda673e975259b3b09a8260b93b52240c970d4))
* **deps-dev:** bump semantic-release from 17.3.8 to 17.4.4 ([#181](https://github.com/readmeio/markdown/issues/181)) ([ad92db6](https://github.com/readmeio/markdown/commit/ad92db6be891a5a11d601798ae77bdfc0212f2ee))
* **deps:** upgrading syntax-highlighter to 10.8.0 ([#185](https://github.com/readmeio/markdown/issues/185)) ([6f3c06c](https://github.com/readmeio/markdown/commit/6f3c06c34c3790e56dcdc5976bcadbd5206413cf))


### 📘 Tests & Docs

* remove unnecessary slug parameter, newlines ([8e0ac53](https://github.com/readmeio/markdown/commit/8e0ac533255f9a95b956fbaaccb3c6957767ea11)), closes [/github.com/readmeio/markdown/pull/173#issuecomment-867169250](https://github.com/readmeio//github.com/readmeio/markdown/pull/173/issues/issuecomment-867169250)

## Version 6.27.3-next.2

### 🛠 Fixes & Updates

* **deps-dev:** bump @commitlint/config-angular from 11.0.0 to 12.1.4 ([#162](https://github.com/readmeio/markdown/issues/162)) ([227c5ed](https://github.com/readmeio/markdown/commit/227c5edbed986810953c8e19ec345c651f696ee9))
* **deps-dev:** bump codemirror from 5.59.2 to 5.62.0 ([#177](https://github.com/readmeio/markdown/issues/177)) ([35eb916](https://github.com/readmeio/markdown/commit/35eb9165940c818aa848f37bc6a1dd317968fded))
* **deps:** bump rehype-react from 5.0.1 to 6.2.1 ([#175](https://github.com/readmeio/markdown/issues/175)) ([101218f](https://github.com/readmeio/markdown/commit/101218f9167247878720d0c98850ca51d5af3eff))
* **deps:** bump rehype-sanitize from 3.0.1 to 4.0.0 ([#176](https://github.com/readmeio/markdown/issues/176)) ([bb3956d](https://github.com/readmeio/markdown/commit/bb3956d5b5fbf16a1f0f19536efc12cff4d13029))
* **deps:** bump remark-disable-tokenizers from 1.0.24 to 1.1.0 ([#179](https://github.com/readmeio/markdown/issues/179)) ([53ae45f](https://github.com/readmeio/markdown/commit/53ae45ff00ac3433c8bfebaaa970047004d7bf36))
* **deps-dev:** bump webpack-merge from 5.7.3 to 5.8.0 ([#174](https://github.com/readmeio/markdown/issues/174)) ([ea0aefa](https://github.com/readmeio/markdown/commit/ea0aefab27c0a3968878b8cedbdc1aec03acf3df))

## Version 6.27.3-next.1

### 🛠 Fixes & Updates

* **deps-dev:** bump @babel/core from 7.12.13 to 7.14.6 ([#169](https://github.com/readmeio/markdown/issues/169)) ([8666a71](https://github.com/readmeio/markdown/commit/8666a7150fb937d3fb4c2146543cb63649b369e8))


### 📘 Tests & Docs

* add category to each page ([#171](https://github.com/readmeio/markdown/issues/171)) ([9a5e1c6](https://github.com/readmeio/markdown/commit/9a5e1c613113f04523bbb7d83eacd0621fde570a))
* update custom CSS guidance ([#172](https://github.com/readmeio/markdown/issues/172)) ([5c3725d](https://github.com/readmeio/markdown/commit/5c3725d4bafd5c11fa3bb1cd93b6d725772d31a7))

## Version 6.27.2

### 🛠 Fixes & Updates

* **compat:** replace matchAll to support iOS safari <= 12 ([#168](https://github.com/readmeio/markdown/issues/168)) ([24142c0](https://github.com/readmeio/markdown/commit/24142c0dfe7e41e3d89c99ba9f3d0e23e3e8c746))

### ✨ New & Improved

* **tables:** hide empty table header rows ([#99](https://github.com/readmeio/markdown/issues/99)) ([8b6d24b](https://github.com/readmeio/markdown/commit/8b6d24bf3b1cebfce19b161bb669e504bddf083d))

## Version 6.27.2-next.1

### ✨ New & Improved

* **tables:** hide empty table header rows ([#99](https://github.com/readmeio/markdown/issues/99)) ([8b6d24b](https://github.com/readmeio/markdown/commit/8b6d24bf3b1cebfce19b161bb669e504bddf083d))

## Version 6.27.1

### 🛠 Fixes & Updates

* **image:** filter null magic blocks ([#158](https://github.com/readmeio/markdown/issues/158)) ([603e0b5](https://github.com/readmeio/markdown/commit/603e0b57b14ad064ccf2b68920e371fee3aacfe0))
* fix release (not all masters are mains) ([0f5a8e9](https://github.com/readmeio/markdown/commit/0f5a8e9b4412cb35dfc17c986fc26a64ae9c6eb3))
* fix release branch ([345e44f](https://github.com/readmeio/markdown/commit/345e44f5968770de3235af6a92ad86b2022e5f4e))
* **tables:** fix tables overflowing divs and unaligned borders ([#160](https://github.com/readmeio/markdown/issues/160)) ([aa5fc94](https://github.com/readmeio/markdown/commit/aa5fc948f99c90e0961ff88a1af180a28af100d7))
* trigger release ([b7349c2](https://github.com/readmeio/markdown/commit/b7349c297698174cd22930bb53fcd68b402e5fc4))

## Version 6.27.1-next.3

### 🛠 Fixes & Updates

* trigger release ([b7349c2](https://github.com/readmeio/markdown/commit/b7349c297698174cd22930bb53fcd68b402e5fc4))

## Version 6.27.1-next.2

### 🛠 Fixes & Updates

* **tables:** fix tables overflowing divs and unaligned borders ([#160](https://github.com/readmeio/markdown/issues/160)) ([aa5fc94](https://github.com/readmeio/markdown/commit/aa5fc948f99c90e0961ff88a1af180a28af100d7))

## Version 6.27.1-next.1

### 🛠 Fixes & Updates

* **image:** filter null magic blocks ([#158](https://github.com/readmeio/markdown/issues/158)) ([603e0b5](https://github.com/readmeio/markdown/commit/603e0b57b14ad064ccf2b68920e371fee3aacfe0))
* fix release (not all masters are mains) ([0f5a8e9](https://github.com/readmeio/markdown/commit/0f5a8e9b4412cb35dfc17c986fc26a64ae9c6eb3))
* fix release branch ([345e44f](https://github.com/readmeio/markdown/commit/345e44f5968770de3235af6a92ad86b2022e5f4e))

## Version 6.27.0-next.1

### ✨ New & Improved

* adding support for highlighting OCaml and R languages ([#151](https://github.com/readmeio/markdown/issues/151)) ([b901605](https://github.com/readmeio/markdown/commit/b90160520a74f624faedf780d5bea6df583aa180))

## Version 6.26.9

## Version 6.26.9-next.1

## Version 6.26.8

## Version 6.26.8-next.1

## Version 6.26.7

### 🛠 Fixes & Updates

* bump syntax highlighter ([#141](https://github.com/readmeio/markdown/issues/141)) ([78e5fd5](https://github.com/readmeio/markdown/commit/78e5fd51202fb8b7a0cce527a84ef2313a7ccdf2))
* **code:** silence DOM err on inline snippets ([#140](https://github.com/readmeio/markdown/issues/140)) ([2a345a4](https://github.com/readmeio/markdown/commit/2a345a49a4237df15a1d7eb1a6bf33af7524841d)), closes [readme/syntax-highlighter#94](https://github.com/readme/syntax-highlighter/issues/94) [#94](https://github.com/readmeio/markdown/issues/94) [/www.w3.org/TR/html401/struct/text.html#h-9](https://github.com/readmeio//www.w3.org/TR/html401/struct/text.html/issues/h-9)

## Version 6.26.6

### 🛠 Fixes & Updates

* magic tables collect all cells ([#139](https://github.com/readmeio/markdown/issues/139)) ([ae6fd84](https://github.com/readmeio/markdown/commit/ae6fd843ec2c13ed539dee33fc4ce1efd65085f8))

## Version 6.26.6-next.1

### 🛠 Fixes & Updates

* magic tables collect all cells ([#139](https://github.com/readmeio/markdown/issues/139)) ([ae6fd84](https://github.com/readmeio/markdown/commit/ae6fd843ec2c13ed539dee33fc4ce1efd65085f8))

## Version 6.26.5

### 🛠 Fixes & Updates

* force release ([627b253](https://github.com/readmeio/markdown/commit/627b253252e7c2804af946ab3f67a6105cbeb4a7))
* **deps:** force release ([bbf4568](https://github.com/readmeio/markdown/commit/bbf4568961d2fdf1285d24845c3a501188f0fd90))

## Version 6.26.5-next.1

### 🛠 Fixes & Updates

* force release ([627b253](https://github.com/readmeio/markdown/commit/627b253252e7c2804af946ab3f67a6105cbeb4a7))
* **deps:** force release ([bbf4568](https://github.com/readmeio/markdown/commit/bbf4568961d2fdf1285d24845c3a501188f0fd90))

## Version 6.26.4-next.1

## Version 6.26.4

### 🛠 Fixes & Updates

* force release ([6c6e1b6](https://github.com/readmeio/markdown/commit/6c6e1b6f89436f44bceb241564afbeba858b0b27))

## Version 6.26.3-next.2

### 🛠 Fixes & Updates

* force release ([6c6e1b6](https://github.com/readmeio/markdown/commit/6c6e1b6f89436f44bceb241564afbeba858b0b27))

## Version 6.26.3-next.1

## Version 6.26.3

### 🛠 Fixes & Updates

* allow disabling per tokenizer ([#136](https://github.com/readmeio/markdown/issues/136)) ([9bdd6e7](https://github.com/readmeio/markdown/commit/9bdd6e7b035ec56a96014f6163ff843734fc66d8))
* force release ([38e9364](https://github.com/readmeio/markdown/commit/38e93644e21a17778f41e413294b18d62e26eb23))

## Version 6.26.2

### 🛠 Fixes & Updates

* html in callouts ([#135](https://github.com/readmeio/markdown/issues/135)) ([aee4b91](https://github.com/readmeio/markdown/commit/aee4b918851b9c03fac1847507d156a1edd4704c))

## Version 6.26.2-next.1

### 🛠 Fixes & Updates

* html in callouts ([#135](https://github.com/readmeio/markdown/issues/135)) ([aee4b91](https://github.com/readmeio/markdown/commit/aee4b918851b9c03fac1847507d156a1edd4704c))

## Version 6.26.1

### 🛠 Fixes & Updates

* loosening up our @readme/variable peerDep ([#131](https://github.com/readmeio/markdown/issues/131)) ([104e21d](https://github.com/readmeio/markdown/commit/104e21db1b9b102c38a82fdd43a2481ac8f94dad))


### ✨ New & Improved

* fix glossary term overflow in tables ([#108](https://github.com/readmeio/markdown/issues/108)) ([52e8d9e](https://github.com/readmeio/markdown/commit/52e8d9efddcfdd205c17be6fdbd62c70f6b31fe5))

## Version 6.26.1-next.1

### ✨ New & Improved

* fix glossary term overflow in tables ([#108](https://github.com/readmeio/markdown/issues/108)) ([52e8d9e](https://github.com/readmeio/markdown/commit/52e8d9efddcfdd205c17be6fdbd62c70f6b31fe5))

## Version 6.26.0

### ✨ New & Improved

* allow disabling tokenizers ([#119](https://github.com/readmeio/markdown/issues/119)) ([0418a05](https://github.com/readmeio/markdown/commit/0418a0543e0b15a00b51c0de38180c9de2f2b5fe))


### 🛠 Fixes & Updates

* add back padding to lists in callouts ([#126](https://github.com/readmeio/markdown/issues/126)) ([184c238](https://github.com/readmeio/markdown/commit/184c2389acd48ef19eceee1d2e23402fddbfe235))
* **deps:** syntax-highlighter@10.4.4 + variable@11 ([#123](https://github.com/readmeio/markdown/issues/123)) ([8ef1575](https://github.com/readmeio/markdown/commit/8ef1575ba67bdd56bb40deab3860d92f8c33e15f))


### 📘 Tests & Docs

* update the PR template ([#127](https://github.com/readmeio/markdown/issues/127)) ([72c4475](https://github.com/readmeio/markdown/commit/72c44756b674b0676be1dce951677b062fb22542))

## Version 6.26.0-next.1

### ✨ New & Improved

* allow disabling tokenizers ([#119](https://github.com/readmeio/markdown/issues/119)) ([0418a05](https://github.com/readmeio/markdown/commit/0418a0543e0b15a00b51c0de38180c9de2f2b5fe))

## Version 6.25.3-next.2

### 🛠 Fixes & Updates

* **deps:** syntax-highlighter@10.4.4 + variable@11 ([#123](https://github.com/readmeio/markdown/issues/123)) ([8ef1575](https://github.com/readmeio/markdown/commit/8ef1575ba67bdd56bb40deab3860d92f8c33e15f))

## Version 6.25.3-next.1

### 🛠 Fixes & Updates

* add back padding to lists in callouts ([#126](https://github.com/readmeio/markdown/issues/126)) ([184c238](https://github.com/readmeio/markdown/commit/184c2389acd48ef19eceee1d2e23402fddbfe235))


### 📘 Tests & Docs

* update the PR template ([#127](https://github.com/readmeio/markdown/issues/127)) ([72c4475](https://github.com/readmeio/markdown/commit/72c44756b674b0676be1dce951677b062fb22542))

## Version 6.25.2

### 🛠 Fixes & Updates

* force release ([b28ed0b](https://github.com/readmeio/markdown/commit/b28ed0bcdc720fd6ac3545bfb9215bbde2686620))

## Version 6.25.1

### 🛠 Fixes & Updates

* **recipes:** add 'slug' to whitelist ([#118](https://github.com/readmeio/markdown/issues/118)) ([03d966a](https://github.com/readmeio/markdown/commit/03d966a86b0a271525ee52f6ab28cd288796997d))

## Version 6.25.1-next.1

### 🛠 Fixes & Updates

* **recipes:** add 'slug' to whitelist ([#118](https://github.com/readmeio/markdown/issues/118)) ([03d966a](https://github.com/readmeio/markdown/commit/03d966a86b0a271525ee52f6ab28cd288796997d))

## Version 6.25.0

### 🛠 Fixes & Updates

* add variables and glossary items to TOC ([#115](https://github.com/readmeio/markdown/issues/115)) ([94e505d](https://github.com/readmeio/markdown/commit/94e505d7399523e9083d47d9ef4ed2750df954aa))
* **deps:** bump [@readme](https://github.com/readme) packages ([#98](https://github.com/readmeio/markdown/issues/98)) ([8f54042](https://github.com/readmeio/markdown/commit/8f5404280f628a934c5397bfbf0420861133be54))
* **deps-dev:** bump @babel/core from 7.11.0 to 7.12.9 ([2234951](https://github.com/readmeio/markdown/commit/2234951bf5c4fdaf94ea14b798f5f80b19d8c736))
* **deps-dev:** bump @readme/variable to v10.0.7 ([d6006d6](https://github.com/readmeio/markdown/commit/d6006d6867ad941dcc3cebb109cf9784aa22be57))
* **deps-dev:** bump css-loader from 3.6.0 to 5.0.1 ([2849a7d](https://github.com/readmeio/markdown/commit/2849a7dfd58603d842933cdf3c5834b610774a47))
* **deps-dev:** bump node-sass from 4.14.1 to 5.0.0 ([576ac1e](https://github.com/readmeio/markdown/commit/576ac1e46e802ccdd27c777013c01d62bfa7f98e))
* **deps-dev:** bump sass-loader from 7.3.1 to 10.1.0 ([ba4b402](https://github.com/readmeio/markdown/commit/ba4b40251b766729397464551e97c9bda7da651f))
* **deps-dev:** bump terser-webpack-plugin from 3.0.8 to 4.2.3 ([979b1ec](https://github.com/readmeio/markdown/commit/979b1ecbd5a16f00a6ab514bcfe41f642820cf3f))
* **deps-dev:** bump webpack-merge from 4.2.2 to 5.4.0 ([3c08dc9](https://github.com/readmeio/markdown/commit/3c08dc9d44526695b7a72b706567865f3f467e64))
* don't run eslint on `test.watch` ([#102](https://github.com/readmeio/markdown/issues/102)) ([59a6dfe](https://github.com/readmeio/markdown/commit/59a6dfe43d3607f5d878989a92bcaf9443228c26))
* **bundlewatch:** honor skip commit message ([#101](https://github.com/readmeio/markdown/issues/101)) ([796bc9c](https://github.com/readmeio/markdown/commit/796bc9ce2aad883c27fbcf8cd26cb170f0575b27))
* **release:** trigger on deps and deps-dev chores ([bcf7569](https://github.com/readmeio/markdown/commit/bcf7569a3b0372b6d0acb64ac96f35b714dfe30f))
* **webpack:** update merge import ([74d6e8a](https://github.com/readmeio/markdown/commit/74d6e8a7f8277fe7fd019b10e0a26eaa6400727d))
* update release note sections ([2bb84fe](https://github.com/readmeio/markdown/commit/2bb84fe54d2e897303cee426805a40e712ddf642))
* **deps:** update various dev dependencies ([#97](https://github.com/readmeio/markdown/issues/97)) ([1506072](https://github.com/readmeio/markdown/commit/150607267bdfa9226b62df18d236536e41c176e4))
* user script extraction and execution ([#100](https://github.com/readmeio/markdown/issues/100)) ([3eeeee9](https://github.com/readmeio/markdown/commit/3eeeee9ff7f44998457a85cff83b7760efc135a3))


### 📘 Tests & Docs

* sync exported markdown to RDMD site ([#105](https://github.com/readmeio/markdown/issues/105)) ([8651c88](https://github.com/readmeio/markdown/commit/8651c883beedb9711258f1a1b3f4799fd110c4c5))
* update docs to latest markdown ([#107](https://github.com/readmeio/markdown/issues/107)) ([239d0df](https://github.com/readmeio/markdown/commit/239d0df022aecd9996db9b00f86b9ea4f2442341))


### ✨ New & Improved

* visual regression testing and dev server app ([#94](https://github.com/readmeio/markdown/issues/94)) ([0774166](https://github.com/readmeio/markdown/commit/07741663d0a603c7f178b63ebed6a81695e36ec2))

## Version 6.25.0-next.2

### 🛠 Fixes & Updates

* add variables and glossary items to TOC ([#115](https://github.com/readmeio/markdown/issues/115)) ([94e505d](https://github.com/readmeio/markdown/commit/94e505d7399523e9083d47d9ef4ed2750df954aa))


### 📘 Tests & Docs

* sync exported markdown to RDMD site ([#105](https://github.com/readmeio/markdown/issues/105)) ([8651c88](https://github.com/readmeio/markdown/commit/8651c883beedb9711258f1a1b3f4799fd110c4c5))
* update docs to latest markdown ([#107](https://github.com/readmeio/markdown/issues/107)) ([239d0df](https://github.com/readmeio/markdown/commit/239d0df022aecd9996db9b00f86b9ea4f2442341))

## Version 6.25.0-next.1

### ✨ New & Improved

* visual regression testing and dev server app ([#94](https://github.com/readmeio/markdown/issues/94)) ([0774166](https://github.com/readmeio/markdown/commit/07741663d0a603c7f178b63ebed6a81695e36ec2))


### 🛠 Fixes & Updates

* don't run eslint on `test.watch` ([#102](https://github.com/readmeio/markdown/issues/102)) ([59a6dfe](https://github.com/readmeio/markdown/commit/59a6dfe43d3607f5d878989a92bcaf9443228c26))

## Version 6.24.1-next.4

### 🛠 Fixes & Updates

* **bundlewatch:** honor skip commit message ([#101](https://github.com/readmeio/markdown/issues/101)) ([796bc9c](https://github.com/readmeio/markdown/commit/796bc9ce2aad883c27fbcf8cd26cb170f0575b27))

## Version 6.24.1-next.3

### 🛠 Fixes & Updates

* user script extraction and execution ([#100](https://github.com/readmeio/markdown/issues/100)) ([3eeeee9](https://github.com/readmeio/markdown/commit/3eeeee9ff7f44998457a85cff83b7760efc135a3))

## Version 6.24.1-next.2

### 🛠 Fixes & Updates

* **deps:** bump [@readme](https://github.com/readme) packages ([#98](https://github.com/readmeio/markdown/issues/98)) ([8f54042](https://github.com/readmeio/markdown/commit/8f5404280f628a934c5397bfbf0420861133be54))
* **deps-dev:** bump @readme/variable to v10.0.7 ([d6006d6](https://github.com/readmeio/markdown/commit/d6006d6867ad941dcc3cebb109cf9784aa22be57))
* **release:** trigger on deps and deps-dev chores ([bcf7569](https://github.com/readmeio/markdown/commit/bcf7569a3b0372b6d0acb64ac96f35b714dfe30f))
* **deps:** update various dev dependencies ([#97](https://github.com/readmeio/markdown/issues/97)) ([1506072](https://github.com/readmeio/markdown/commit/150607267bdfa9226b62df18d236536e41c176e4))

## Version 6.24.1-next.1

### 🛠 Fixes & Updates

* **deps-dev:** bump @babel/core from 7.11.0 to 7.12.9 ([2234951](https://github.com/readmeio/markdown/commit/2234951bf5c4fdaf94ea14b798f5f80b19d8c736))
* **deps-dev:** bump css-loader from 3.6.0 to 5.0.1 ([2849a7d](https://github.com/readmeio/markdown/commit/2849a7dfd58603d842933cdf3c5834b610774a47))
* **deps-dev:** bump node-sass from 4.14.1 to 5.0.0 ([576ac1e](https://github.com/readmeio/markdown/commit/576ac1e46e802ccdd27c777013c01d62bfa7f98e))
* **deps-dev:** bump sass-loader from 7.3.1 to 10.1.0 ([ba4b402](https://github.com/readmeio/markdown/commit/ba4b40251b766729397464551e97c9bda7da651f))
* **deps-dev:** bump terser-webpack-plugin from 3.0.8 to 4.2.3 ([979b1ec](https://github.com/readmeio/markdown/commit/979b1ecbd5a16f00a6ab514bcfe41f642820cf3f))
* **deps-dev:** bump webpack-merge from 4.2.2 to 5.4.0 ([3c08dc9](https://github.com/readmeio/markdown/commit/3c08dc9d44526695b7a72b706567865f3f467e64))
* **webpack:** update merge import ([74d6e8a](https://github.com/readmeio/markdown/commit/74d6e8a7f8277fe7fd019b10e0a26eaa6400727d))
* update release note sections ([2bb84fe](https://github.com/readmeio/markdown/commit/2bb84fe54d2e897303cee426805a40e712ddf642))

## Version 6.24.0

### ✨ New & Improved

* **release:** add a next channel ([#91](https://github.com/readmeio/markdown/issues/91)) ([5938622](https://github.com/readmeio/markdown/commit/59386226fc8785f159fe97464ad4aef48dbb58b8))

## Version 6.24.0-next.1

### ✨ New & Improved

* **release:** add a next channel ([#91](https://github.com/readmeio/markdown/issues/91)) ([5938622](https://github.com/readmeio/markdown/commit/59386226fc8785f159fe97464ad4aef48dbb58b8))

## Version 6.23.0

### ✨ New & Improved

* treat react and react-dom as external deps ([#90](https://github.com/readmeio/markdown/issues/90)) ([7be16d7](https://github.com/readmeio/markdown/commit/7be16d7a4de3ede54a3c46ef7cc5797a1a47888e))


### 🛠 Fixes & Updates

* **magic-block-parser:** handle excess table data ([#78](https://github.com/readmeio/markdown/issues/78)) ([33bab04](https://github.com/readmeio/markdown/commit/33bab043c579c2ee2531aad0c69c94e6edd02cb7))

## Version 6.22.3

### 🛠 Fixes & Updates

* add codemirror as exp dep ([#82](https://github.com/readmeio/markdown/issues/82)) ([5a3aa52](https://github.com/readmeio/markdown/commit/5a3aa520627dc7aa4c0413ce25be24849897e86b))
* **code:** copying interpolated variables ([#75](https://github.com/readmeio/markdown/issues/75)) ([872adca](https://github.com/readmeio/markdown/commit/872adcaa1f64ac61a6fb160f04f4dd0b7dd46f3d))

## Version 6.22.2

### 🛠 Fixes & Updates

* compat mode in ssr ([#74](https://github.com/readmeio/markdown/issues/74)) ([64f1135](https://github.com/readmeio/markdown/commit/64f11350402377e78dbe75e66615803be4ec76e6))
* pinned callouts dont render body ([#73](https://github.com/readmeio/markdown/issues/73)) ([b78994e](https://github.com/readmeio/markdown/commit/b78994e1ddd18946d6581ed692bde5956b541a3c))

## Version 6.22.1

### 🛠 Fixes & Updates

* tabbed code block regex ([#70](https://github.com/readmeio/markdown/issues/70)) ([118ecd4](https://github.com/readmeio/markdown/commit/118ecd48d00bd478aa0dbb8fbf9889e2a977d01b))

## Version 6.22.0

### ✨ New & Improved

* specify component-to-custom magic block mappings ([#60](https://github.com/readmeio/markdown/issues/60)) ([460270b](https://github.com/readmeio/markdown/commit/460270be16a2ca4709d57089b70a179d622daabf))

## Version 6.21.0

### ✨ New & Improved

* adding a new `copyButtons` option for disabling code copy btns ([#59](https://github.com/readmeio/markdown/issues/59)) ([e4c40fd](https://github.com/readmeio/markdown/commit/e4c40fde5f0e6411e24b25ba44c8c424bf406913))

## Version 6.20.1

### 🛠 Fixes & Updates

* don't default link targets to "self" ([#58](https://github.com/readmeio/markdown/issues/58)) ([96979ae](https://github.com/readmeio/markdown/commit/96979ae5d54b37dc235c0014ef7d65651327b555))

## Version 6.20.0

### ✨ New & Improved

* expose the core setup method ([#51](https://github.com/readmeio/markdown/issues/51)) ([3e85a53](https://github.com/readmeio/markdown/commit/3e85a539d99eb86ff1dea3ea050eb2b5add9aa74))

## Version 6.19.0

### 🛠 Fixes & Updates

* **release:** tiny details ([98c8bf5](https://github.com/readmeio/markdown/commit/98c8bf54e1df18402684bc92e708e0f8c719449f))


### ✨ New & Improved

* table of contents generator ([#43](https://github.com/readmeio/markdown/issues/43)) ([056bea6](https://github.com/readmeio/markdown/commit/056bea6d43ee3868f703fe76c3b74d521b2564da))

## Version 6.18.0

### 📘 Tests & Docs

* **readme:** formatting and copy edits ([ce9d154](https://github.com/readmeio/markdown/commit/ce9d1549445cda85998ad6380f7168ce26231ff9))
* update link ([d90138d](https://github.com/readmeio/markdown/commit/d90138d855582cbd7aab4c229b83a3d88de9e933))
* update links, minor edits ([57e1fd5](https://github.com/readmeio/markdown/commit/57e1fd5e114d2fd9e50987485cdf1f0c872aec6a))


### 🛠 Fixes & Updates

* **compat mode:** don't inject inline scripts on server ([#40](https://github.com/readmeio/markdown/issues/40)) ([0a1e72e](https://github.com/readmeio/markdown/commit/0a1e72e08f3f1d6c43410cb9b45045275a62438e))


### ✨ New & Improved

* allow download attr in a-tags ([#39](https://github.com/readmeio/markdown/issues/39)) ([87d8099](https://github.com/readmeio/markdown/commit/87d8099e77095ce2aabe3a8c94c5da44d0b5a2a7))

## Version 6.17.2

### 🛠 Fixes & Updates

* run build pre-release ([1b72836](https://github.com/readmeio/markdown/commit/1b7283689b709e40670d568734872026758c7f50))

## Version 6.17.1

### 🛠 Fixes & Updates

* _actually_ publish releases to npm ([c6a8883](https://github.com/readmeio/markdown/commit/c6a88835ebf4fd7a7ba7537ac932eaa03468404a))
* release comment links ([0e87904](https://github.com/readmeio/markdown/commit/0e87904691c1a11180c0a7c3ec04ddc1295398a8))
* remove next as release branch ([c67c794](https://github.com/readmeio/markdown/commit/c67c794744997a04d2b7e52d6a2322be530de628))

## Version 6.17.0

### 📘 Tests & Docs

* update status badge ([d6d7238](https://github.com/readmeio/markdown/commit/d6d723859ded6ea42b66aa52926014d09f758980))


### ✨ New & Improved

* **rdmd/callout:** fix icon alignment ([#853](https://github.com/readmeio/markdown/issues/853)) ([7ee7b5f](https://github.com/readmeio/markdown/commit/7ee7b5f472c6b0248e4fb9745631b18e8e2cbb59))
* promote the markdown engine into a dedicated repo ([#12](https://github.com/readmeio/markdown/issues/12)) ([6093851](https://github.com/readmeio/markdown/commit/6093851f26007da7a5775e381027773e948db644))

## 6.16.0 (2020-07-23)

* build: updating dist files ([15a2997](https://github.com/readmeio/api-explorer/commit/15a2997))
* feat: upgrading @readme/react-jsonschema-form to v1.2.0 (#852) ([4e37271](https://github.com/readmeio/api-explorer/commit/4e37271)), closes [#852](https://github.com/readmeio/api-explorer/issues/852)
* docs: updating the root readme a bit ([895a637](https://github.com/readmeio/api-explorer/commit/895a637))



## <small>6.15.2 (2020-07-18)</small>

* build: updating dist files ([d08064d](https://github.com/readmeio/api-explorer/commit/d08064d))
* fix: adding support for handling requestBody if its in a $ref (#847) ([7f80255](https://github.com/readmeio/api-explorer/commit/7f80255)), closes [#847](https://github.com/readmeio/api-explorer/issues/847)
* feat: adding support for handling `default` responses (#846) ([783fe1a](https://github.com/readmeio/api-explorer/commit/783fe1a)), closes [#846](https://github.com/readmeio/api-explorer/issues/846)
* chore(deps): bump lodash from 4.17.15 to 4.17.19 in /packages/api-logs (#843) ([50d7600](https://github.com/readmeio/api-explorer/commit/50d7600)), closes [#843](https://github.com/readmeio/api-explorer/issues/843)
* chore(deps): bump lodash from 4.17.15 to 4.17.19 in /packages/markdown (#844) ([0088cd9](https://github.com/readmeio/api-explorer/commit/0088cd9)), closes [#844](https://github.com/readmeio/api-explorer/issues/844)
* chore(deps): bump lodash from 4.17.15 to 4.17.19 in /packages/oas-to-har (#840) ([9a7ffa7](https://github.com/readmeio/api-explorer/commit/9a7ffa7)), closes [#840](https://github.com/readmeio/api-explorer/issues/840)
* chore(deps): bump lodash from 4.17.15 to 4.17.19 in /packages/variable (#839) ([fc545eb](https://github.com/readmeio/api-explorer/commit/fc545eb)), closes [#839](https://github.com/readmeio/api-explorer/issues/839)
* chore(deps): bump lodash in /packages/api-explorer (#837) ([1f62788](https://github.com/readmeio/api-explorer/commit/1f62788)), closes [#837](https://github.com/readmeio/api-explorer/issues/837)
* chore(deps): bump lodash in /packages/markdown-magic (#841) ([aa44d36](https://github.com/readmeio/api-explorer/commit/aa44d36)), closes [#841](https://github.com/readmeio/api-explorer/issues/841)
* chore(deps): bump lodash in /packages/oas-extensions (#836) ([d0e2f34](https://github.com/readmeio/api-explorer/commit/d0e2f34)), closes [#836](https://github.com/readmeio/api-explorer/issues/836)
* chore(deps): bump lodash in /packages/oas-to-snippet (#842) ([e71eb63](https://github.com/readmeio/api-explorer/commit/e71eb63)), closes [#842](https://github.com/readmeio/api-explorer/issues/842)
* chore(deps): bump lodash in /packages/syntax-highlighter (#845) ([07759a6](https://github.com/readmeio/api-explorer/commit/07759a6)), closes [#845](https://github.com/readmeio/api-explorer/issues/845)



## <small>6.15.1 (2020-07-16)</small>

* build: updating dist files ([d9bda4f](https://github.com/readmeio/api-explorer/commit/d9bda4f))
* fix: upgrading fetch-har to 3.0.1 (#838) ([2c9b0ac](https://github.com/readmeio/api-explorer/commit/2c9b0ac)), closes [#838](https://github.com/readmeio/api-explorer/issues/838)
* style(logs): match null state to logged-out designs (#833) ([9a6a8da](https://github.com/readmeio/api-explorer/commit/9a6a8da)), closes [#833](https://github.com/readmeio/api-explorer/issues/833)



## 6.15.0 (2020-07-15)

* build: updating dist files ([563fc28](https://github.com/readmeio/api-explorer/commit/563fc28))
* feat: adding support for highlighting diffs (#835) ([eb04c38](https://github.com/readmeio/api-explorer/commit/eb04c38)), closes [#835](https://github.com/readmeio/api-explorer/issues/835)
* style(rdmd): fix link text-decoration (#826) ([e080e92](https://github.com/readmeio/api-explorer/commit/e080e92)), closes [#826](https://github.com/readmeio/api-explorer/issues/826)
* chore(deps-dev): bump nock from 12.0.3 to 13.0.2 (#827) ([12a52b5](https://github.com/readmeio/api-explorer/commit/12a52b5)), closes [#827](https://github.com/readmeio/api-explorer/issues/827)
* chore(deps): upgrading @readme/oas-tooling to 3.5.2 (#834) ([700fe08](https://github.com/readmeio/api-explorer/commit/700fe08)), closes [#834](https://github.com/readmeio/api-explorer/issues/834)
* docs: make cookie example better (#825) ([89480ee](https://github.com/readmeio/api-explorer/commit/89480ee)), closes [#825](https://github.com/readmeio/api-explorer/issues/825)



## <small>6.14.1 (2020-07-06)</small>

* build: updating dist files ([92a9664](https://github.com/readmeio/api-explorer/commit/92a9664))
* chore(deps): upgrading httpsnippet-client-api to 2.1.6 (#824) ([f20c13c](https://github.com/readmeio/api-explorer/commit/f20c13c)), closes [#824](https://github.com/readmeio/api-explorer/issues/824)
* ci: setting up codeql (#822) ([379510b](https://github.com/readmeio/api-explorer/commit/379510b)), closes [#822](https://github.com/readmeio/api-explorer/issues/822)



## 6.14.0 (2020-07-02)

* build: updating dist files ([a2d903c](https://github.com/readmeio/api-explorer/commit/a2d903c))
* enhancement(rdmd): more compat mode features! (#820) ([d2c95bc](https://github.com/readmeio/api-explorer/commit/d2c95bc)), closes [#820](https://github.com/readmeio/api-explorer/issues/820)
* chore(snippet): exporting supported langs (#821) ([5ab8519](https://github.com/readmeio/api-explorer/commit/5ab8519)), closes [#821](https://github.com/readmeio/api-explorer/issues/821)



## <small>6.13.1 (2020-07-01)</small>

* build: updating dist files ([22f9e7f](https://github.com/readmeio/api-explorer/commit/22f9e7f))
* fix: decouple react highlight from code snippets (#819) ([3cb1e63](https://github.com/readmeio/api-explorer/commit/3cb1e63)), closes [#819](https://github.com/readmeio/api-explorer/issues/819)



## 6.13.0 (2020-07-01)

* build: updating dist files ([604fe8d](https://github.com/readmeio/api-explorer/commit/604fe8d))
* feat: adding support for cookie auth (#817) ([5a2ef14](https://github.com/readmeio/api-explorer/commit/5a2ef14)), closes [#817](https://github.com/readmeio/api-explorer/issues/817)
* feat: decoupling OAS code snippet generation into a standalone package (#812) ([8fbe211](https://github.com/readmeio/api-explorer/commit/8fbe211)), closes [#812](https://github.com/readmeio/api-explorer/issues/812)
* hotfix: application/x-www-form-urlencoded bug (#818) ([a40b605](https://github.com/readmeio/api-explorer/commit/a40b605)), closes [#818](https://github.com/readmeio/api-explorer/issues/818) [#807](https://github.com/readmeio/api-explorer/issues/807) [/github.com/readmeio/api-explorer/blob/59a5d060997321936ae356f2ba3f36e34c81c520/packages/oas-to-har/src/index.js#L198](https://github.com//github.com/readmeio/api-explorer/blob/59a5d060997321936ae356f2ba3f36e34c81c520/packages/oas-to-har/src/index.js/issues/L198) [/github.com/Kong/httpsnippet/blob/633b825364ab050f02556cfa837148a1e136fd69/src/index.js#L126-L128](https://github.com//github.com/Kong/httpsnippet/blob/633b825364ab050f02556cfa837148a1e136fd69/src/index.js/issues/L126-L128)
* fix: issue where application/x-www-form-urlencoded payloads weren't being handled properly (#807) ([c08ca55](https://github.com/readmeio/api-explorer/commit/c08ca55)), closes [#807](https://github.com/readmeio/api-explorer/issues/807) [/github.com/readmeio/api-explorer/blob/59a5d060997321936ae356f2ba3f36e34c81c520/packages/oas-to-har/src/index.js#L198](https://github.com//github.com/readmeio/api-explorer/blob/59a5d060997321936ae356f2ba3f36e34c81c520/packages/oas-to-har/src/index.js/issues/L198) [/github.com/Kong/httpsnippet/blob/633b825364ab050f02556cfa837148a1e136fd69/src/index.js#L126-L128](https://github.com//github.com/Kong/httpsnippet/blob/633b825364ab050f02556cfa837148a1e136fd69/src/index.js/issues/L126-L128)
* fix(markdown): add missing compilers (#808) ([3a6e720](https://github.com/readmeio/api-explorer/commit/3a6e720)), closes [#808](https://github.com/readmeio/api-explorer/issues/808) [#772](https://github.com/readmeio/api-explorer/issues/772)
* chore(deps-dev): bump @babel/plugin-proposal-class-properties (#811) ([a791fd5](https://github.com/readmeio/api-explorer/commit/a791fd5)), closes [#811](https://github.com/readmeio/api-explorer/issues/811)
* chore(deps-dev): bump babel-jest from 26.0.1 to 26.1.0 (#814) ([bf4d56b](https://github.com/readmeio/api-explorer/commit/bf4d56b)), closes [#814](https://github.com/readmeio/api-explorer/issues/814)
* chore(deps-dev): bump eslint from 7.2.0 to 7.3.1 (#813) ([172d3a0](https://github.com/readmeio/api-explorer/commit/172d3a0)), closes [#813](https://github.com/readmeio/api-explorer/issues/813)
* chore(deps-dev): bump jest from 26.0.1 to 26.1.0 (#815) ([6afc047](https://github.com/readmeio/api-explorer/commit/6afc047)), closes [#815](https://github.com/readmeio/api-explorer/issues/815)
* chore(deps): bump actions/setup-node from v2.0.0 to v2.1.0 (#810) ([31d5a07](https://github.com/readmeio/api-explorer/commit/31d5a07)), closes [#810](https://github.com/readmeio/api-explorer/issues/810)
* docs: removing the checklist from our pr template ([4d3afff](https://github.com/readmeio/api-explorer/commit/4d3afff))
* test: loading in our new decoupled jest-expect-har package (#809) ([e83966d](https://github.com/readmeio/api-explorer/commit/e83966d)), closes [#809](https://github.com/readmeio/api-explorer/issues/809)



## <small>6.12.1 (2020-07-01)</small>

* build: updating dist files ([5f4cc3e](https://github.com/readmeio/api-explorer/commit/5f4cc3e))
* fix: issue where application/x-www-form-urlencoded payloads weren't being handled properly (#807) ([82f8a61](https://github.com/readmeio/api-explorer/commit/82f8a61)), closes [#807](https://github.com/readmeio/api-explorer/issues/807) [/github.com/readmeio/api-explorer/blob/59a5d060997321936ae356f2ba3f36e34c81c520/packages/oas-to-har/src/index.js#L198](https://github.com//github.com/readmeio/api-explorer/blob/59a5d060997321936ae356f2ba3f36e34c81c520/packages/oas-to-har/src/index.js/issues/L198) [/github.com/Kong/httpsnippet/blob/633b825364ab050f02556cfa837148a1e136fd69/src/index.js#L126-L128](https://github.com//github.com/Kong/httpsnippet/blob/633b825364ab050f02556cfa837148a1e136fd69/src/index.js/issues/L126-L128)



## 6.12.0 (2020-06-26)

* build: updating dist files ([ff88109](https://github.com/readmeio/api-explorer/commit/ff88109))
* feat(markdown):  (#660) ([268a282](https://github.com/readmeio/api-explorer/commit/268a282)), closes [#660](https://github.com/readmeio/api-explorer/issues/660) [readmeio/readme#2700](https://github.com/readmeio/readme/issues/2700)
* feat(markdown): server-side rdmd bundle (#767) ([4422341](https://github.com/readmeio/api-explorer/commit/4422341)), closes [#767](https://github.com/readmeio/api-explorer/issues/767)
* chore(deps-dev): bump auto-changelog from 2.0.0 to 2.1.0 (#801) ([928d8c0](https://github.com/readmeio/api-explorer/commit/928d8c0)), closes [#801](https://github.com/readmeio/api-explorer/issues/801)
* chore(deps-dev): bump lerna from 3.22.0 to 3.22.1 (#805) ([a9d5823](https://github.com/readmeio/api-explorer/commit/a9d5823)), closes [#805](https://github.com/readmeio/api-explorer/issues/805)
* chore(deps-dev): bump terser-webpack-plugin from 3.0.3 to 3.0.6 (#802) ([062314a](https://github.com/readmeio/api-explorer/commit/062314a)), closes [#802](https://github.com/readmeio/api-explorer/issues/802)
* chore(deps-dev): bump webpack-cli from 3.3.11 to 3.3.12 (#803) ([04305d5](https://github.com/readmeio/api-explorer/commit/04305d5)), closes [#803](https://github.com/readmeio/api-explorer/issues/803)
* chore(deps-dev): swapping auto-changelog for conventional-changelog (#806) ([0ae9135](https://github.com/readmeio/api-explorer/commit/0ae9135)), closes [#806](https://github.com/readmeio/api-explorer/issues/806)
* chore(deps): bump actions/checkout from v2.2.0 to v2.3.1 (#800) ([211417c](https://github.com/readmeio/api-explorer/commit/211417c)), closes [#800](https://github.com/readmeio/api-explorer/issues/800)
* chore(deps): extracting @readme/http-status-codes into its own repo (#799) ([342e0ed](https://github.com/readmeio/api-explorer/commit/342e0ed)), closes [#799](https://github.com/readmeio/api-explorer/issues/799)
* Fix various RDMD syntax edge cases for code tabs component. (#729) ([5ce0cab](https://github.com/readmeio/api-explorer/commit/5ce0cab)), closes [#729](https://github.com/readmeio/api-explorer/issues/729) [#719](https://github.com/readmeio/api-explorer/issues/719) [#724](https://github.com/readmeio/api-explorer/issues/724) [#723](https://github.com/readmeio/api-explorer/issues/723)
* ci: changing the label dependabot uses ([ca0f0bd](https://github.com/readmeio/api-explorer/commit/ca0f0bd))



## <small>6.11.1 (2020-06-19)</small>

* v6.11.1 ([fb97a88](https://github.com/readmeio/api-explorer/commit/fb97a88))
* build: updating dist files ([7ba0755](https://github.com/readmeio/api-explorer/commit/7ba0755))
* chore(deps): upgrading @readme/oas-tooling and httpsnippet-client-api (#798) ([fce709e](https://github.com/readmeio/api-explorer/commit/fce709e)), closes [#798](https://github.com/readmeio/api-explorer/issues/798)
* chore(deps): upgrading httpsnippet-client-api to resolve issues (#797) ([f60e81d](https://github.com/readmeio/api-explorer/commit/f60e81d)), closes [#797](https://github.com/readmeio/api-explorer/issues/797)
* ci: addition of a bundlewatch workflow  (#796) ([a87bc2b](https://github.com/readmeio/api-explorer/commit/a87bc2b)), closes [#796](https://github.com/readmeio/api-explorer/issues/796)



## 6.11.0 (2020-06-17)

* v6.11.0 ([9a82589](https://github.com/readmeio/api-explorer/commit/9a82589))
* build: updating dist files ([9ab90b2](https://github.com/readmeio/api-explorer/commit/9ab90b2))
* build: updating dist files ([584af21](https://github.com/readmeio/api-explorer/commit/584af21))
* style: removing an eslint disable in the http-status-codes pkg ([3e35c56](https://github.com/readmeio/api-explorer/commit/3e35c56))
* feat: adding support for cookies to oas-to-har (#794) ([37b020d](https://github.com/readmeio/api-explorer/commit/37b020d)), closes [#794](https://github.com/readmeio/api-explorer/issues/794)
* feat: addition of a new "node-simple" client language for our api sdk module (#792) ([8f53c87](https://github.com/readmeio/api-explorer/commit/8f53c87)), closes [#792](https://github.com/readmeio/api-explorer/issues/792)
* chore(deps): upgrading httpsnippet-client-api to 2.1.1 (#795) ([12cba96](https://github.com/readmeio/api-explorer/commit/12cba96)), closes [#795](https://github.com/readmeio/api-explorer/issues/795)
* fix: implementing a hack for circlar objects in the example app ([3362719](https://github.com/readmeio/api-explorer/commit/3362719))



## <small>6.10.2 (2020-06-12)</small>

* v6.10.2 ([283446d](https://github.com/readmeio/api-explorer/commit/283446d))
* build: updating dist files ([fbb2afe](https://github.com/readmeio/api-explorer/commit/fbb2afe))
* build(deps-dev): bump @babel/core from 7.9.6 to 7.10.2 (#755) ([ad0702d](https://github.com/readmeio/api-explorer/commit/ad0702d)), closes [#755](https://github.com/readmeio/api-explorer/issues/755)
* build(deps-dev): bump @babel/plugin-proposal-class-properties (#771) ([77be329](https://github.com/readmeio/api-explorer/commit/77be329)), closes [#771](https://github.com/readmeio/api-explorer/issues/771)
* build(deps-dev): bump @babel/plugin-proposal-object-rest-spread (#770) ([0147338](https://github.com/readmeio/api-explorer/commit/0147338)), closes [#770](https://github.com/readmeio/api-explorer/issues/770)
* build(deps-dev): bump @babel/plugin-proposal-optional-chaining (#758) ([8894490](https://github.com/readmeio/api-explorer/commit/8894490)), closes [#758](https://github.com/readmeio/api-explorer/issues/758)
* build(deps-dev): bump @babel/preset-env from 7.9.6 to 7.10.2 (#754) ([4a5de0c](https://github.com/readmeio/api-explorer/commit/4a5de0c)), closes [#754](https://github.com/readmeio/api-explorer/issues/754)
* build(deps-dev): bump @babel/preset-react from 7.9.4 to 7.10.1 (#761) ([26c4fe2](https://github.com/readmeio/api-explorer/commit/26c4fe2)), closes [#761](https://github.com/readmeio/api-explorer/issues/761)
* build(deps-dev): bump @readme/eslint-config from 3.1.2 to 3.1.3 (#753) ([87dc486](https://github.com/readmeio/api-explorer/commit/87dc486)), closes [#753](https://github.com/readmeio/api-explorer/issues/753)
* build(deps-dev): bump terser-webpack-plugin from 2.3.6 to 3.0.3 (#751) ([e57a11f](https://github.com/readmeio/api-explorer/commit/e57a11f)), closes [#751](https://github.com/readmeio/api-explorer/issues/751)
* fix(rdmd): don't set scrollTop if el is undefined (#793) ([fc804bd](https://github.com/readmeio/api-explorer/commit/fc804bd)), closes [#793](https://github.com/readmeio/api-explorer/issues/793)
* chore: attaching my name to workflow dep updates ([193755f](https://github.com/readmeio/api-explorer/commit/193755f))
* chore: bumping the dependabot frequency to monthly ([0bc5c37](https://github.com/readmeio/api-explorer/commit/0bc5c37))
* chore: updating dependabot to keep an eye on our workflow deps ([23c3b9d](https://github.com/readmeio/api-explorer/commit/23c3b9d))
* chore(deps-dev): bump @readme/oas-examples from 3.0.0 to 3.4.0 (#774) ([7e4e12d](https://github.com/readmeio/api-explorer/commit/7e4e12d)), closes [#774](https://github.com/readmeio/api-explorer/issues/774)
* chore(deps-dev): bump eslint from 7.1.0 to 7.2.0 (#773) ([22e2eca](https://github.com/readmeio/api-explorer/commit/22e2eca)), closes [#773](https://github.com/readmeio/api-explorer/issues/773)
* chore(deps-dev): bump nock from 12.0.2 to 12.0.3 (#785) ([8d9028a](https://github.com/readmeio/api-explorer/commit/8d9028a)), closes [#785](https://github.com/readmeio/api-explorer/issues/785)
* chore(deps-dev): bump style-loader from 1.1.4 to 1.2.1 (#782) ([42500e7](https://github.com/readmeio/api-explorer/commit/42500e7)), closes [#782](https://github.com/readmeio/api-explorer/issues/782)
* chore(deps-dev): upgrading @readme/eslint-config to 3.2.0 (#791) ([ea7f9f5](https://github.com/readmeio/api-explorer/commit/ea7f9f5)), closes [#791](https://github.com/readmeio/api-explorer/issues/791)
* chore(deps): bump actions/checkout from v1 to v2.2.0 (#780) ([e87fa1a](https://github.com/readmeio/api-explorer/commit/e87fa1a)), closes [#780](https://github.com/readmeio/api-explorer/issues/780)
* chore(deps): bump actions/setup-node from v1 to v2.0.0 (#781) ([6c1e9bd](https://github.com/readmeio/api-explorer/commit/6c1e9bd)), closes [#781](https://github.com/readmeio/api-explorer/issues/781)
* chore(deps): bump codemirror from 5.53.2 to 5.54.0 (#788) ([eb44fac](https://github.com/readmeio/api-explorer/commit/eb44fac)), closes [#788](https://github.com/readmeio/api-explorer/issues/788)
* chore(deps): bump fetch-har from 2.3.1 to 2.3.2 (#786) ([66bcfe9](https://github.com/readmeio/api-explorer/commit/66bcfe9)), closes [#786](https://github.com/readmeio/api-explorer/issues/786)
* chore(deps): bump httpsnippet from 1.19.1 to 1.20.0 (#778) ([44ff101](https://github.com/readmeio/api-explorer/commit/44ff101)), closes [#778](https://github.com/readmeio/api-explorer/issues/778)
* chore(markdown-magic): peg deps (#766) ([f2e7078](https://github.com/readmeio/api-explorer/commit/f2e7078)), closes [#766](https://github.com/readmeio/api-explorer/issues/766)
* style: updating dependabot to follow our commit standards ([a06d86d](https://github.com/readmeio/api-explorer/commit/a06d86d))



## <small>6.10.1 (2020-06-04)</small>

* Downgrade markdown-magic deps and fix tests. (#765) ([f427a06](https://github.com/readmeio/api-explorer/commit/f427a06)), closes [#765](https://github.com/readmeio/api-explorer/issues/765)
* v6.10.1 ([c1cd6ae](https://github.com/readmeio/api-explorer/commit/c1cd6ae))
* build: updating dist files ([9f07331](https://github.com/readmeio/api-explorer/commit/9f07331))
* build(deps-dev): bump babel-jest from 25.4.0 to 26.0.1 (#757) ([66fdf7b](https://github.com/readmeio/api-explorer/commit/66fdf7b)), closes [#757](https://github.com/readmeio/api-explorer/issues/757)
* build(deps-dev): bump css-loader from 3.4.2 to 3.5.3 (#756) ([1d7cec0](https://github.com/readmeio/api-explorer/commit/1d7cec0)), closes [#756](https://github.com/readmeio/api-explorer/issues/756)
* build(deps-dev): bump gh-pages from 2.2.0 to 3.0.0 (#752) ([41126c1](https://github.com/readmeio/api-explorer/commit/41126c1)), closes [#752](https://github.com/readmeio/api-explorer/issues/752)
* build(deps): bump hast-util-sanitize from 1.2.0 to 2.0.2 (#759) ([25e0a22](https://github.com/readmeio/api-explorer/commit/25e0a22)), closes [#759](https://github.com/readmeio/api-explorer/issues/759)
* build(deps): bump rehype-sanitize from 2.0.3 to 3.0.1 (#760) ([4afd624](https://github.com/readmeio/api-explorer/commit/4afd624)), closes [#760](https://github.com/readmeio/api-explorer/issues/760)
* build(deps): bump remark-rehype from 6.0.0 to 7.0.0 (#762) ([0d37738](https://github.com/readmeio/api-explorer/commit/0d37738)), closes [#762](https://github.com/readmeio/api-explorer/issues/762)
* feat: fixing some ssr issues with the markdown renderer  (#705) ([52690a0](https://github.com/readmeio/api-explorer/commit/52690a0)), closes [#705](https://github.com/readmeio/api-explorer/issues/705)
* fix(rdmd/anchors): remove dash sanitization (#764) ([64a5345](https://github.com/readmeio/api-explorer/commit/64a5345)), closes [#764](https://github.com/readmeio/api-explorer/issues/764) [#714](https://github.com/readmeio/api-explorer/issues/714)
* ci: create Dependabot config file (#730) ([8ffb9d2](https://github.com/readmeio/api-explorer/commit/8ffb9d2)), closes [#730](https://github.com/readmeio/api-explorer/issues/730)
* ci: slimming down the dependabot config to run on everything ([7bdf08a](https://github.com/readmeio/api-explorer/commit/7bdf08a))



## 6.10.0 (2020-06-03)

* Rearchitecting how the syntax highlighter library is unit tested (#727) ([4e08a61](https://github.com/readmeio/api-explorer/commit/4e08a61)), closes [#727](https://github.com/readmeio/api-explorer/issues/727)
* Strip preceding dashes from anchor IDs. (#714) ([2acf81a](https://github.com/readmeio/api-explorer/commit/2acf81a)), closes [#714](https://github.com/readmeio/api-explorer/issues/714)
* v6.10.0 ([7aa3958](https://github.com/readmeio/api-explorer/commit/7aa3958))
* chore: updating dist files ([8715f5f](https://github.com/readmeio/api-explorer/commit/8715f5f))
* chore(deps-dev): Bump @babel/plugin-proposal-object-rest-spread (#707) ([728689f](https://github.com/readmeio/api-explorer/commit/728689f)), closes [#707](https://github.com/readmeio/api-explorer/issues/707)
* chore(deps-dev): Bump eslint from 7.0.0 to 7.1.0 (#709) ([e1652e3](https://github.com/readmeio/api-explorer/commit/e1652e3)), closes [#709](https://github.com/readmeio/api-explorer/issues/709)
* chore(deps-dev): Bump lerna from 3.20.2 to 3.22.0 (#706) ([dba4a99](https://github.com/readmeio/api-explorer/commit/dba4a99)), closes [#706](https://github.com/readmeio/api-explorer/issues/706)
* chore(deps-dev): Bump prettier from 2.0.1 to 2.0.5 (#708) ([ef5b957](https://github.com/readmeio/api-explorer/commit/ef5b957)), closes [#708](https://github.com/readmeio/api-explorer/issues/708)
* chore(deps-dev): upgrading @readme/eslint-config to the latest (#725) ([d164da5](https://github.com/readmeio/api-explorer/commit/d164da5)), closes [#725](https://github.com/readmeio/api-explorer/issues/725)
* chore(deps): upgrading @readme/oas-tooling (#720) ([a47df16](https://github.com/readmeio/api-explorer/commit/a47df16)), closes [#720](https://github.com/readmeio/api-explorer/issues/720)
* feat: add support for syntax highlighting more languages  (#728) ([13cb4e4](https://github.com/readmeio/api-explorer/commit/13cb4e4)), closes [#728](https://github.com/readmeio/api-explorer/issues/728)
* feat: validate oas on preview (#721) ([4e6df88](https://github.com/readmeio/api-explorer/commit/4e6df88)), closes [#721](https://github.com/readmeio/api-explorer/issues/721)
* test: start running unit tests against node 14 (#722) ([03e7026](https://github.com/readmeio/api-explorer/commit/03e7026)), closes [#722](https://github.com/readmeio/api-explorer/issues/722)



## <small>6.9.6 (2020-05-18)</small>

* v6.9.6 ([70f1979](https://github.com/readmeio/api-explorer/commit/70f1979))
* build: updating dist files ([c9fb1b5](https://github.com/readmeio/api-explorer/commit/c9fb1b5))
* style: introducing enforcement on commit messages (#703) ([7dba727](https://github.com/readmeio/api-explorer/commit/7dba727)), closes [#703](https://github.com/readmeio/api-explorer/issues/703)
* feat: improved har generation (#689) ([2e6ac2e](https://github.com/readmeio/api-explorer/commit/2e6ac2e)), closes [#689](https://github.com/readmeio/api-explorer/issues/689)
* chore(deps-dev): Bump auto-changelog from 1.16.4 to 2.0.0 (#692) ([b8aefee](https://github.com/readmeio/api-explorer/commit/b8aefee)), closes [#692](https://github.com/readmeio/api-explorer/issues/692)
* chore(deps-dev): Bump jest from 25.4.0 to 26.0.1 (#694) ([8c901c6](https://github.com/readmeio/api-explorer/commit/8c901c6)), closes [#694](https://github.com/readmeio/api-explorer/issues/694)
* chore(deps-dev): Bump webpack-dev-server from 3.10.3 to 3.11.0 (#695) ([6a4edbf](https://github.com/readmeio/api-explorer/commit/6a4edbf)), closes [#695](https://github.com/readmeio/api-explorer/issues/695)
* chore(deps): Bump yaml from 1.8.3 to 1.10.0 (#702) ([d751af0](https://github.com/readmeio/api-explorer/commit/d751af0)), closes [#702](https://github.com/readmeio/api-explorer/issues/702)



## <small>6.9.5 (2020-05-12)</small>

* Better code block dark theme in response schema sidebar. (#700) ([879c1d5](https://github.com/readmeio/api-explorer/commit/879c1d5)), closes [#700](https://github.com/readmeio/api-explorer/issues/700)
* v6.9.5 ([13bcfec](https://github.com/readmeio/api-explorer/commit/13bcfec))
* build: updating dist files ([cd8054e](https://github.com/readmeio/api-explorer/commit/cd8054e))
* fix: continuous reference header display (#598) ([4e11de9](https://github.com/readmeio/api-explorer/commit/4e11de9)), closes [#598](https://github.com/readmeio/api-explorer/issues/598)



## <small>6.9.4 (2020-05-11)</small>

* Fix RDMD titles' font size issue. (#699) ([de7e8c1](https://github.com/readmeio/api-explorer/commit/de7e8c1)), closes [#699](https://github.com/readmeio/api-explorer/issues/699)
* fix/table-parse-optional-chaining (#697) ([38d3f51](https://github.com/readmeio/api-explorer/commit/38d3f51)), closes [#697](https://github.com/readmeio/api-explorer/issues/697)
* v6.9.4 ([06aa341](https://github.com/readmeio/api-explorer/commit/06aa341))
* chore: updating dist files ([5db18ce](https://github.com/readmeio/api-explorer/commit/5db18ce))
* chore(deps-dev): upgrading @readme/eslint-config to 3.0 and eslint to 7 (#698) ([42236b6](https://github.com/readmeio/api-explorer/commit/42236b6)), closes [#698](https://github.com/readmeio/api-explorer/issues/698)



## <small>6.9.3 (2020-05-11)</small>

* v6.9.3 ([c667702](https://github.com/readmeio/api-explorer/commit/c667702))
* build: updating dist files ([73fed38](https://github.com/readmeio/api-explorer/commit/73fed38))
* fix: update @readme/oas-tooling to resolve a HARError bug (#696) ([92f9869](https://github.com/readmeio/api-explorer/commit/92f9869)), closes [#696](https://github.com/readmeio/api-explorer/issues/696)



## <small>6.9.2 (2020-05-08)</small>

* Fix RDMD camelCase anchor splitting. (#687) ([8f40a7e](https://github.com/readmeio/api-explorer/commit/8f40a7e)), closes [#687](https://github.com/readmeio/api-explorer/issues/687)
* Fixing issue where nested table parsing failed from null hAST values (#686) ([0c7d2a4](https://github.com/readmeio/api-explorer/commit/0c7d2a4)), closes [#686](https://github.com/readmeio/api-explorer/issues/686)
* v6.9.2 ([5e68ef3](https://github.com/readmeio/api-explorer/commit/5e68ef3))
* build: updating dist files ([2d23f8f](https://github.com/readmeio/api-explorer/commit/2d23f8f))
* fix(markdown): smart lightbox aspect ratios (#688) ([a74dbf5](https://github.com/readmeio/api-explorer/commit/a74dbf5)), closes [#688](https://github.com/readmeio/api-explorer/issues/688) [#666](https://github.com/readmeio/api-explorer/issues/666)



## <small>6.9.1 (2020-05-07)</small>

* v6.9.1 ([a8ce876](https://github.com/readmeio/api-explorer/commit/a8ce876))
* build: updating dist files ([a57d583](https://github.com/readmeio/api-explorer/commit/a57d583))
* fix(markdown): IE11 support (#684) ([2da5334](https://github.com/readmeio/api-explorer/commit/2da5334)), closes [#684](https://github.com/readmeio/api-explorer/issues/684) [#680](https://github.com/readmeio/api-explorer/issues/680)



## 6.9.0 (2020-05-06)

* Fix Firefox lightbox bug. (#682) ([8afc8da](https://github.com/readmeio/api-explorer/commit/8afc8da)), closes [#682](https://github.com/readmeio/api-explorer/issues/682)
* v6.9.0 ([3970e17](https://github.com/readmeio/api-explorer/commit/3970e17))
* build: updating dist files ([318e2bd](https://github.com/readmeio/api-explorer/commit/318e2bd))
* feature: prompt to log into docs for hubs with logs (#683) ([84027ec](https://github.com/readmeio/api-explorer/commit/84027ec)), closes [#683](https://github.com/readmeio/api-explorer/issues/683) [/github.com/readmeio/api-explorer/pull/683#discussion_r421133565](https://github.com//github.com/readmeio/api-explorer/pull/683/issues/discussion_r421133565)



## 6.8.0 (2020-05-06)

* v6.8.0 ([1e04f35](https://github.com/readmeio/api-explorer/commit/1e04f35))
* build: updating dist files ([621cf1b](https://github.com/readmeio/api-explorer/commit/621cf1b))
* feat: nested ast processing (#679) ([67066b8](https://github.com/readmeio/api-explorer/commit/67066b8)), closes [#679](https://github.com/readmeio/api-explorer/issues/679)



## 6.7.0 (2020-05-05)

* RDMD CSS theming and style adjustments. (#671) ([9150d7a](https://github.com/readmeio/api-explorer/commit/9150d7a)), closes [#671](https://github.com/readmeio/api-explorer/issues/671)
* v6.7.0 ([2cfc916](https://github.com/readmeio/api-explorer/commit/2cfc916))
* build: update dist files ([ea1868c](https://github.com/readmeio/api-explorer/commit/ea1868c))
* chore(deps-dev): Bump @babel/core from 7.9.0 to 7.9.6 (#677) ([8d277ac](https://github.com/readmeio/api-explorer/commit/8d277ac)), closes [#677](https://github.com/readmeio/api-explorer/issues/677)
* chore(deps-dev): Bump @babel/preset-env from 7.9.5 to 7.9.6 (#676) ([8e507de](https://github.com/readmeio/api-explorer/commit/8e507de)), closes [#676](https://github.com/readmeio/api-explorer/issues/676)
* chore(deps-dev): Bump webpack from 4.42.0 to 4.43.0 (#674) ([37917ed](https://github.com/readmeio/api-explorer/commit/37917ed)), closes [#674](https://github.com/readmeio/api-explorer/issues/674)
* chore(deps): Bump react-hot-loader from 4.12.16 to 4.12.21 (#675) ([4dcfcc7](https://github.com/readmeio/api-explorer/commit/4dcfcc7)), closes [#675](https://github.com/readmeio/api-explorer/issues/675)



## <small>6.6.8 (2020-05-01)</small>

* Fix RDMD lightbox bug. (#670) ([b666fc8](https://github.com/readmeio/api-explorer/commit/b666fc8)), closes [#670](https://github.com/readmeio/api-explorer/issues/670)
* v6.6.8 ([671893c](https://github.com/readmeio/api-explorer/commit/671893c))
* build: updating dist files ([4fd3911](https://github.com/readmeio/api-explorer/commit/4fd3911))



## <small>6.6.7 (2020-05-01)</small>

* Fix RDMD backwards compatible anchors. (#669) ([28a66ff](https://github.com/readmeio/api-explorer/commit/28a66ff)), closes [#669](https://github.com/readmeio/api-explorer/issues/669)
* v6.6.7 ([0577b73](https://github.com/readmeio/api-explorer/commit/0577b73))
* build: updating dist files ([ab4e982](https://github.com/readmeio/api-explorer/commit/ab4e982))



## <small>6.6.6 (2020-05-01)</small>

* Add callout icon size and weight theme variables. (#661) ([8a592ee](https://github.com/readmeio/api-explorer/commit/8a592ee)), closes [#661](https://github.com/readmeio/api-explorer/issues/661)
* Fix magic block callout icons alignment. (#664) ([72821cb](https://github.com/readmeio/api-explorer/commit/72821cb)), closes [#664](https://github.com/readmeio/api-explorer/issues/664)
* v6.6.6 ([6f280a5](https://github.com/readmeio/api-explorer/commit/6f280a5))
* build: update dist files ([57a6c12](https://github.com/readmeio/api-explorer/commit/57a6c12))
* style(explorer): add .markdown-body class to excerpt (#665) ([cd1daaf](https://github.com/readmeio/api-explorer/commit/cd1daaf)), closes [#665](https://github.com/readmeio/api-explorer/issues/665)



## <small>6.6.5 (2020-04-30)</small>

* v6.6.5 ([18979a8](https://github.com/readmeio/api-explorer/commit/18979a8))
* build: updating dist files ([e8b5355](https://github.com/readmeio/api-explorer/commit/e8b5355))
* chore(deps): upgrading @readme/oas-tooling to 3.3.5 (#663) ([a427fbc](https://github.com/readmeio/api-explorer/commit/a427fbc)), closes [#663](https://github.com/readmeio/api-explorer/issues/663)



## <small>6.6.4 (2020-04-30)</small>

* Fix RDMD callout titles... (AGAIN 🎩) (#659) ([296ebeb](https://github.com/readmeio/api-explorer/commit/296ebeb)), closes [#659](https://github.com/readmeio/api-explorer/issues/659)
* v6.6.4 ([764039d](https://github.com/readmeio/api-explorer/commit/764039d))
* build: updating dist files ([8fa9021](https://github.com/readmeio/api-explorer/commit/8fa9021))



## <small>6.6.3 (2020-04-30)</small>

* Fix newlines in tabbed codeblocks (#654) ([3e75da6](https://github.com/readmeio/api-explorer/commit/3e75da6)), closes [#654](https://github.com/readmeio/api-explorer/issues/654)
* v6.6.3 ([0238060](https://github.com/readmeio/api-explorer/commit/0238060))
* build: updating dist files ([72424f3](https://github.com/readmeio/api-explorer/commit/72424f3))
* fix: RDMD callout titles. (#656) ([d3dbb0d](https://github.com/readmeio/api-explorer/commit/d3dbb0d)), closes [#656](https://github.com/readmeio/api-explorer/issues/656)
* fix(markdown): support iframe magic embeds (#657) ([db1e838](https://github.com/readmeio/api-explorer/commit/db1e838)), closes [#657](https://github.com/readmeio/api-explorer/issues/657)
* chore(deps): upgrading @readme/oas-tooling to 3.3.4 (#658) ([9c52f28](https://github.com/readmeio/api-explorer/commit/9c52f28)), closes [#658](https://github.com/readmeio/api-explorer/issues/658)



## <small>6.6.2 (2020-04-29)</small>

* v6.6.2 ([5d23815](https://github.com/readmeio/api-explorer/commit/5d23815))
* build: updating dist files ([6af83ea](https://github.com/readmeio/api-explorer/commit/6af83ea))
* chore(deps): upgrading @readme/oas-tooling to 3.3.3 (#655) ([93c0ccb](https://github.com/readmeio/api-explorer/commit/93c0ccb)), closes [#655](https://github.com/readmeio/api-explorer/issues/655)



## <small>6.6.1 (2020-04-28)</small>

* Add button to open up viewed spec file (#646) ([b7d6b04](https://github.com/readmeio/api-explorer/commit/b7d6b04)), closes [#646](https://github.com/readmeio/api-explorer/issues/646)
* v6.6.1 ([2a0c1f1](https://github.com/readmeio/api-explorer/commit/2a0c1f1))
* chore: updating dist files ([02d7177](https://github.com/readmeio/api-explorer/commit/02d7177))
* chore: updating dist files ([9ddcf22](https://github.com/readmeio/api-explorer/commit/9ddcf22))
* style(markdown): pull CSS from readme (#650) ([bd3d0d3](https://github.com/readmeio/api-explorer/commit/bd3d0d3)), closes [#650](https://github.com/readmeio/api-explorer/issues/650) [#647](https://github.com/readmeio/api-explorer/issues/647)
* fix: filter out nullish arrays from generated HAR objects (#648) ([53b6d74](https://github.com/readmeio/api-explorer/commit/53b6d74)), closes [#648](https://github.com/readmeio/api-explorer/issues/648)



## 6.6.0 (2020-04-28)

* RDMD Next (#632) ([f5f371c](https://github.com/readmeio/api-explorer/commit/f5f371c)), closes [#632](https://github.com/readmeio/api-explorer/issues/632)
* v6.6.0 ([4f951ee](https://github.com/readmeio/api-explorer/commit/4f951ee))
* chore: updating dist files ([9a7bad0](https://github.com/readmeio/api-explorer/commit/9a7bad0))
* chore: updating dist files ([da90e2f](https://github.com/readmeio/api-explorer/commit/da90e2f))
* style(markdown): adjust lightbox img width (#645) ([a016b88](https://github.com/readmeio/api-explorer/commit/a016b88)), closes [#645](https://github.com/readmeio/api-explorer/issues/645)



## 6.5.0 (2020-04-28)

* Revert "chore(deps-dev): Bump webpack from 4.42.0 to 4.43.0 (#634)" (#644) ([7a7d9a7](https://github.com/readmeio/api-explorer/commit/7a7d9a7)), closes [#634](https://github.com/readmeio/api-explorer/issues/634) [#644](https://github.com/readmeio/api-explorer/issues/644)
* v6.5.0 ([b309721](https://github.com/readmeio/api-explorer/commit/b309721))
* chore: updating dist files ([f77ae04](https://github.com/readmeio/api-explorer/commit/f77ae04))
* chore(deps-dev): Bump terser-webpack-plugin from 2.3.5 to 2.3.6 (#639) ([737a3f2](https://github.com/readmeio/api-explorer/commit/737a3f2)), closes [#639](https://github.com/readmeio/api-explorer/issues/639)
* chore(deps-dev): Bump webpack from 4.42.0 to 4.43.0 (#634) ([2842335](https://github.com/readmeio/api-explorer/commit/2842335)), closes [#634](https://github.com/readmeio/api-explorer/issues/634)
* chore(deps): Bump codemirror from 5.52.2 to 5.53.2 (#635) ([aae6ae2](https://github.com/readmeio/api-explorer/commit/aae6ae2)), closes [#635](https://github.com/readmeio/api-explorer/issues/635)
* chore(deps): downgrading our yaml dependency to 1.8.3 ([f5ff84a](https://github.com/readmeio/api-explorer/commit/f5ff84a))
* feat: adding support for a handful of language highlight aliases (#643) ([7d52154](https://github.com/readmeio/api-explorer/commit/7d52154)), closes [#643](https://github.com/readmeio/api-explorer/issues/643)
* fix: legacy api upgrade issues (#618) ([9efd21e](https://github.com/readmeio/api-explorer/commit/9efd21e)), closes [#618](https://github.com/readmeio/api-explorer/issues/618)



## 6.4.0 (2020-04-21)

* v6.4.0 ([67ebc1d](https://github.com/readmeio/api-explorer/commit/67ebc1d))
* build: updating dist files ([ca2ec1d](https://github.com/readmeio/api-explorer/commit/ca2ec1d))
* fix: anchor processing (#605) ([98b482e](https://github.com/readmeio/api-explorer/commit/98b482e)), closes [#605](https://github.com/readmeio/api-explorer/issues/605)
* chore(deps-dev): Bump @babel/plugin-proposal-object-rest-spread (#609) ([6f98e42](https://github.com/readmeio/api-explorer/commit/6f98e42)), closes [#609](https://github.com/readmeio/api-explorer/issues/609)
* chore(deps-dev): Bump @readme/eslint-config from 2.0.0 to 2.0.4 (#610) ([abe119a](https://github.com/readmeio/api-explorer/commit/abe119a)), closes [#610](https://github.com/readmeio/api-explorer/issues/610)
* chore(deps-dev): Bump babel-jest from 25.2.6 to 25.4.0 (#615) ([532f8ad](https://github.com/readmeio/api-explorer/commit/532f8ad)), closes [#615](https://github.com/readmeio/api-explorer/issues/615)
* chore(deps-dev): Bump jest from 25.3.0 to 25.4.0 (#612) ([3c63767](https://github.com/readmeio/api-explorer/commit/3c63767)), closes [#612](https://github.com/readmeio/api-explorer/issues/612)
* chore(deps-dev): Bump style-loader from 1.1.3 to 1.1.4 (#611) ([8972a23](https://github.com/readmeio/api-explorer/commit/8972a23)), closes [#611](https://github.com/readmeio/api-explorer/issues/611)
* chore(deps): Bump swagger2openapi from 6.0.2 to 6.0.3 (#613) ([38e21fe](https://github.com/readmeio/api-explorer/commit/38e21fe)), closes [#613](https://github.com/readmeio/api-explorer/issues/613)



## <small>6.3.12 (2020-04-17)</small>

* RDMD Feedback Fixes (4) (#607) ([92ad851](https://github.com/readmeio/api-explorer/commit/92ad851)), closes [#607](https://github.com/readmeio/api-explorer/issues/607)
* v6.3.12 ([fd7268e](https://github.com/readmeio/api-explorer/commit/fd7268e))
* chore: updating dist files ([052d87c](https://github.com/readmeio/api-explorer/commit/052d87c))



## <small>6.3.11 (2020-04-17)</small>

* v6.3.11 ([99ee775](https://github.com/readmeio/api-explorer/commit/99ee775))
* chore: updating dist files ([4fc0b85](https://github.com/readmeio/api-explorer/commit/4fc0b85))
* fix: cases where markdown headers dont have content (#606) ([af36f02](https://github.com/readmeio/api-explorer/commit/af36f02)), closes [#606](https://github.com/readmeio/api-explorer/issues/606)



## <small>6.3.10 (2020-04-16)</small>

* v6.3.10 ([5f6a9cb](https://github.com/readmeio/api-explorer/commit/5f6a9cb))
* build: updating dist files ([0a6bd0d](https://github.com/readmeio/api-explorer/commit/0a6bd0d))
* chore(deps): upgrading @readme/oas-tooling to 3.1.10 (#604) ([07bf49a](https://github.com/readmeio/api-explorer/commit/07bf49a)), closes [#604](https://github.com/readmeio/api-explorer/issues/604)



## <small>6.3.9 (2020-04-16)</small>

* RDMD Feedback Fixes (3) (#603) ([06f9cc7](https://github.com/readmeio/api-explorer/commit/06f9cc7)), closes [#603](https://github.com/readmeio/api-explorer/issues/603)
* v6.3.9 ([fc7fdfb](https://github.com/readmeio/api-explorer/commit/fc7fdfb))
* chore: updating dist files ([37d3f55](https://github.com/readmeio/api-explorer/commit/37d3f55))



## <small>6.3.8 (2020-04-15)</small>

* v6.3.8 ([6b964b1](https://github.com/readmeio/api-explorer/commit/6b964b1))
* build: updating dist files ([de7f8f6](https://github.com/readmeio/api-explorer/commit/de7f8f6))
* fix: issues preventing people from upgrading off our legacy explorer (#602) ([4385347](https://github.com/readmeio/api-explorer/commit/4385347)), closes [#602](https://github.com/readmeio/api-explorer/issues/602)



## <small>6.3.7 (2020-04-14)</small>

* RDMD Feedback Fixes (2) (#601) ([de94ab0](https://github.com/readmeio/api-explorer/commit/de94ab0)), closes [#601](https://github.com/readmeio/api-explorer/issues/601)
* v6.3.7 ([2da7a88](https://github.com/readmeio/api-explorer/commit/2da7a88))
* build: updating dist files ([c553c4b](https://github.com/readmeio/api-explorer/commit/c553c4b))



## <small>6.3.6 (2020-04-14)</small>

* v6.3.6 ([42ca29a](https://github.com/readmeio/api-explorer/commit/42ca29a))
* build: updating dist files ([6f50554](https://github.com/readmeio/api-explorer/commit/6f50554))
* fix: if an OAS has an empty examples object, don't parse it (#600) ([b0887ad](https://github.com/readmeio/api-explorer/commit/b0887ad)), closes [#600](https://github.com/readmeio/api-explorer/issues/600)



## <small>6.3.5 (2020-04-13)</small>

* v6.3.5 ([418afe1](https://github.com/readmeio/api-explorer/commit/418afe1))
* build: updating dist files ([6dad552](https://github.com/readmeio/api-explorer/commit/6dad552))
* fix: bug where responses with multiple examples weren't rendered properly (#599) ([ef18f54](https://github.com/readmeio/api-explorer/commit/ef18f54)), closes [#599](https://github.com/readmeio/api-explorer/issues/599)
* chore(deps-dev): Bump @babel/preset-env from 7.9.0 to 7.9.5 (#593) ([c40a910](https://github.com/readmeio/api-explorer/commit/c40a910)), closes [#593](https://github.com/readmeio/api-explorer/issues/593)
* chore(deps-dev): Bump jest from 25.2.4 to 25.3.0 (#594) ([134d5e8](https://github.com/readmeio/api-explorer/commit/134d5e8)), closes [#594](https://github.com/readmeio/api-explorer/issues/594)
* chore(deps): Bump swagger2openapi from 6.0.1 to 6.0.2 (#597) ([97c19fd](https://github.com/readmeio/api-explorer/commit/97c19fd)), closes [#597](https://github.com/readmeio/api-explorer/issues/597)



## <small>6.3.4 (2020-04-12)</small>

* v6.3.4 ([2b4bd2a](https://github.com/readmeio/api-explorer/commit/2b4bd2a))
* build: updating dist files ([1efe51b](https://github.com/readmeio/api-explorer/commit/1efe51b))
* fix: API righthand sidebar styling (again) (#591) ([f870549](https://github.com/readmeio/api-explorer/commit/f870549)), closes [#591](https://github.com/readmeio/api-explorer/issues/591)
* fix: Rdmd Feedback Fixes (#592) ([e7a4a6b](https://github.com/readmeio/api-explorer/commit/e7a4a6b)), closes [#592](https://github.com/readmeio/api-explorer/issues/592)



## <small>6.3.3 (2020-04-09)</small>

* v6.3.3 ([81fbc34](https://github.com/readmeio/api-explorer/commit/81fbc34))
* build: updating dist files ([f0bfc57](https://github.com/readmeio/api-explorer/commit/f0bfc57))
* chore(deps): Bump react-dom from 16.13.0 to 16.13.1 (#585) ([00072fb](https://github.com/readmeio/api-explorer/commit/00072fb)), closes [#585](https://github.com/readmeio/api-explorer/issues/585)
* chore(deps): upgrading @readme/oas-tooling to 3.1.8 (#590) ([11fe9e9](https://github.com/readmeio/api-explorer/commit/11fe9e9)), closes [#590](https://github.com/readmeio/api-explorer/issues/590)
* fix: refactoring when we're converting params to json schema (#588) ([d372a2f](https://github.com/readmeio/api-explorer/commit/d372a2f)), closes [#588](https://github.com/readmeio/api-explorer/issues/588)



## <small>6.3.2 (2020-04-09)</small>

* v6.3.2 ([277af6b](https://github.com/readmeio/api-explorer/commit/277af6b))
* build: updating dist files ([6559755](https://github.com/readmeio/api-explorer/commit/6559755))
* chore(deps): upgrading @readme/react-jsonschema-form" to 1.1.5 (#589) ([77e6d8d](https://github.com/readmeio/api-explorer/commit/77e6d8d)), closes [#589](https://github.com/readmeio/api-explorer/issues/589)



## <small>6.3.1 (2020-04-09)</small>

* v6.3.1 ([7e5eabd](https://github.com/readmeio/api-explorer/commit/7e5eabd))
* build: updating dist files ([ae66a25](https://github.com/readmeio/api-explorer/commit/ae66a25))
* chore(deps): upgrading @readme/oas-tooling to 3.1.7 (#587) ([105b4a6](https://github.com/readmeio/api-explorer/commit/105b4a6)), closes [#587](https://github.com/readmeio/api-explorer/issues/587)
* fix: if we have a value property in an example, return that (#586) ([8465d42](https://github.com/readmeio/api-explorer/commit/8465d42)), closes [#586](https://github.com/readmeio/api-explorer/issues/586)



## 6.3.0 (2020-04-06)

* v6.3.0 ([3aee187](https://github.com/readmeio/api-explorer/commit/3aee187))
* chore: updating dist files ([aaacc5f](https://github.com/readmeio/api-explorer/commit/aaacc5f))
* chore(deps-dev): Bump auto-changelog from 1.16.3 to 1.16.4 (#581) ([464d75b](https://github.com/readmeio/api-explorer/commit/464d75b)), closes [#581](https://github.com/readmeio/api-explorer/issues/581)
* chore(deps-dev): Bump babel-jest from 25.2.4 to 25.2.6 (#582) ([5a4e354](https://github.com/readmeio/api-explorer/commit/5a4e354)), closes [#582](https://github.com/readmeio/api-explorer/issues/582)
* chore(deps): [Security] Bump acorn from 6.4.0 to 6.4.1 (#580) ([11a145b](https://github.com/readmeio/api-explorer/commit/11a145b)), closes [#580](https://github.com/readmeio/api-explorer/issues/580)
* chore(markdown): Extract css build for SSRs (#579) ([738b9bc](https://github.com/readmeio/api-explorer/commit/738b9bc)), closes [#579](https://github.com/readmeio/api-explorer/issues/579)



## 6.2.0 (2020-03-31)

* Server-Side Rendered RDMD (#578) ([af8f49f](https://github.com/readmeio/api-explorer/commit/af8f49f)), closes [#578](https://github.com/readmeio/api-explorer/issues/578)
* v6.2.0 ([5571c03](https://github.com/readmeio/api-explorer/commit/5571c03))
* build: updating dist files ([6611442](https://github.com/readmeio/api-explorer/commit/6611442))
* chore(deps-dev): Bump @babel/preset-react from 7.9.1 to 7.9.4 (#576) ([1f7f16f](https://github.com/readmeio/api-explorer/commit/1f7f16f)), closes [#576](https://github.com/readmeio/api-explorer/issues/576)
* chore(deps-dev): Bump auto-changelog from 1.16.2 to 1.16.3 (#573) ([a1426f9](https://github.com/readmeio/api-explorer/commit/a1426f9)), closes [#573](https://github.com/readmeio/api-explorer/issues/573)
* chore(deps-dev): Bump babel-jest from 25.1.0 to 25.2.4 (#570) ([3edda2d](https://github.com/readmeio/api-explorer/commit/3edda2d)), closes [#570](https://github.com/readmeio/api-explorer/issues/570)
* chore(deps-dev): Bump babel-loader from 8.0.6 to 8.1.0 (#569) ([e006edc](https://github.com/readmeio/api-explorer/commit/e006edc)), closes [#569](https://github.com/readmeio/api-explorer/issues/569)
* chore(deps-dev): Bump jest from 25.1.0 to 25.2.4 (#571) ([67e29a2](https://github.com/readmeio/api-explorer/commit/67e29a2)), closes [#571](https://github.com/readmeio/api-explorer/issues/571)
* chore(deps): Bump swagger2openapi from 5.4.0 to 6.0.1 (#575) ([6784a37](https://github.com/readmeio/api-explorer/commit/6784a37)), closes [#575](https://github.com/readmeio/api-explorer/issues/575)



## 6.1.0 (2020-03-28)

* rdmd detail work (#568) ([79ae0fd](https://github.com/readmeio/api-explorer/commit/79ae0fd)), closes [#568](https://github.com/readmeio/api-explorer/issues/568)
* v6.1.0 ([0444dfd](https://github.com/readmeio/api-explorer/commit/0444dfd))
* build: updating dist files ([ae916ae](https://github.com/readmeio/api-explorer/commit/ae916ae))



## <small>6.0.17 (2020-03-26)</small>

* v6.0.17 ([99f3395](https://github.com/readmeio/api-explorer/commit/99f3395))
* build: updating dist files ([56f585e](https://github.com/readmeio/api-explorer/commit/56f585e))
* fix: rolling back #506 (#566) ([1076db8](https://github.com/readmeio/api-explorer/commit/1076db8)), closes [#506](https://github.com/readmeio/api-explorer/issues/506) [#566](https://github.com/readmeio/api-explorer/issues/566)



## <small>6.0.16 (2020-03-26)</small>

* Fix error when passing an empty array for keys (#564) ([d1a3c0e](https://github.com/readmeio/api-explorer/commit/d1a3c0e)), closes [#564](https://github.com/readmeio/api-explorer/issues/564)
* v6.0.16 ([5546157](https://github.com/readmeio/api-explorer/commit/5546157))
* build: update dist files ([95ee33d](https://github.com/readmeio/api-explorer/commit/95ee33d))



## <small>6.0.15 (2020-03-26)</small>

* fix(@readme/markdown): fix style imports (#565) ([0ad2eec](https://github.com/readmeio/api-explorer/commit/0ad2eec)), closes [#565](https://github.com/readmeio/api-explorer/issues/565) [#537](https://github.com/readmeio/api-explorer/issues/537)
* v6.0.15 ([ecdeba1](https://github.com/readmeio/api-explorer/commit/ecdeba1))
* build: updating dist files ([cd7f408](https://github.com/readmeio/api-explorer/commit/cd7f408))



## <small>6.0.14 (2020-03-25)</small>

* v6.0.14 ([61f2848](https://github.com/readmeio/api-explorer/commit/61f2848))
* build: updating dist files ([8012ee6](https://github.com/readmeio/api-explorer/commit/8012ee6))
* chore(deps): upgrading @readme/oas-tooling to 3.1.5 (#563) ([ebbbaf3](https://github.com/readmeio/api-explorer/commit/ebbbaf3)), closes [#563](https://github.com/readmeio/api-explorer/issues/563)



## <small>6.0.13 (2020-03-25)</small>

* v6.0.13 ([1b43a5c](https://github.com/readmeio/api-explorer/commit/1b43a5c))
* build: updating dist files ([5f97baa](https://github.com/readmeio/api-explorer/commit/5f97baa))
* fix: removing some environmental exclusions of styles (#562) ([7df3086](https://github.com/readmeio/api-explorer/commit/7df3086)), closes [#562](https://github.com/readmeio/api-explorer/issues/562)
* chore(deps): upgrading @readme/react-jsonschema-form to 1.1.4 (#561) ([5fafce2](https://github.com/readmeio/api-explorer/commit/5fafce2)), closes [#561](https://github.com/readmeio/api-explorer/issues/561)



## <small>6.0.12 (2020-03-24)</small>

* v6.0.12 ([ee99feb](https://github.com/readmeio/api-explorer/commit/ee99feb))
* build: updating dist files ([10098a0](https://github.com/readmeio/api-explorer/commit/10098a0))
* fix: support for repairing malformed array schemas (#560) ([25db47e](https://github.com/readmeio/api-explorer/commit/25db47e)), closes [#560](https://github.com/readmeio/api-explorer/issues/560)



## <small>6.0.11 (2020-03-23)</small>

* v6.0.11 ([d1df926](https://github.com/readmeio/api-explorer/commit/d1df926))
* build: updating dist files ([8fe10f7](https://github.com/readmeio/api-explorer/commit/8fe10f7))
* fix: 🐛 create normalize as an option (#559) ([af577ba](https://github.com/readmeio/api-explorer/commit/af577ba)), closes [#559](https://github.com/readmeio/api-explorer/issues/559)



## <small>6.0.10 (2020-03-23)</small>

* v6.0.10 ([f3afe00](https://github.com/readmeio/api-explorer/commit/f3afe00))
* build: updating dist files ([055a58a](https://github.com/readmeio/api-explorer/commit/055a58a))
* fix: using the appropriate markdown contexts when necessary (#558) ([e1ac5d8](https://github.com/readmeio/api-explorer/commit/e1ac5d8)), closes [#558](https://github.com/readmeio/api-explorer/issues/558)
* chore(deps-dev): Bump @babel/core from 7.8.7 to 7.9.0 (#556) ([a4d6f8c](https://github.com/readmeio/api-explorer/commit/a4d6f8c)), closes [#556](https://github.com/readmeio/api-explorer/issues/556)
* chore(deps-dev): Bump @babel/plugin-proposal-object-rest-spread (#553) ([eb21c31](https://github.com/readmeio/api-explorer/commit/eb21c31)), closes [#553](https://github.com/readmeio/api-explorer/issues/553)
* chore(deps-dev): Bump @babel/preset-env from 7.8.7 to 7.9.0 (#555) ([4a742ad](https://github.com/readmeio/api-explorer/commit/4a742ad)), closes [#555](https://github.com/readmeio/api-explorer/issues/555)
* chore(deps-dev): Bump @babel/preset-react from 7.8.3 to 7.9.1 (#552) ([80b44dc](https://github.com/readmeio/api-explorer/commit/80b44dc)), closes [#552](https://github.com/readmeio/api-explorer/issues/552)
* chore(deps-dev): upgrading @readme/eslint-config to 2.0.0 (#547) ([7181f27](https://github.com/readmeio/api-explorer/commit/7181f27)), closes [#547](https://github.com/readmeio/api-explorer/issues/547)
* chore(deps): Bump codemirror from 5.52.0 to 5.52.2 (#549) ([b9d6576](https://github.com/readmeio/api-explorer/commit/b9d6576)), closes [#549](https://github.com/readmeio/api-explorer/issues/549)
* chore(deps): Bump fetch-har from 2.3.0 to 2.3.1 (#550) ([0489556](https://github.com/readmeio/api-explorer/commit/0489556)), closes [#550](https://github.com/readmeio/api-explorer/issues/550)
* chore(deps): Bump react from 16.13.0 to 16.13.1 (#551) ([5599aa3](https://github.com/readmeio/api-explorer/commit/5599aa3)), closes [#551](https://github.com/readmeio/api-explorer/issues/551)
* chore(deps): Bump swagger2openapi from 5.3.4 to 5.4.0 (#557) ([9e5a36a](https://github.com/readmeio/api-explorer/commit/9e5a36a)), closes [#557](https://github.com/readmeio/api-explorer/issues/557)
* docs: adding a pull request template ([5818d33](https://github.com/readmeio/api-explorer/commit/5818d33))
* style: upgrading prettier to 2.0 (#546) ([e3582ec](https://github.com/readmeio/api-explorer/commit/e3582ec)), closes [#546](https://github.com/readmeio/api-explorer/issues/546)



## <small>6.0.9 (2020-03-20)</small>

* v6.0.9 ([f92b638](https://github.com/readmeio/api-explorer/commit/f92b638))
* build: updating dist files ([f1fdeb6](https://github.com/readmeio/api-explorer/commit/f1fdeb6))
* fix: setting a unique idPrefix for all forms to prevent dupe DOM IDs (#544) ([b8a5ee2](https://github.com/readmeio/api-explorer/commit/b8a5ee2)), closes [#544](https://github.com/readmeio/api-explorer/issues/544)
* fix: updating @readme/oas-tooling to 3.1.3 (#545) ([b88a96b](https://github.com/readmeio/api-explorer/commit/b88a96b)), closes [#545](https://github.com/readmeio/api-explorer/issues/545)



## <small>6.0.8 (2020-03-19)</small>

* v6.0.8 ([adf90c9](https://github.com/readmeio/api-explorer/commit/adf90c9))
* build: updating dist files ([88ceddb](https://github.com/readmeio/api-explorer/commit/88ceddb))
* chore(deps): upgrading @readme/oas-tooling to 3.1.2 (#543) ([bdd4c0c](https://github.com/readmeio/api-explorer/commit/bdd4c0c)), closes [#543](https://github.com/readmeio/api-explorer/issues/543)
* feat: error codes are now unique to the error message they're for (#542) ([8e6d4c1](https://github.com/readmeio/api-explorer/commit/8e6d4c1)), closes [#542](https://github.com/readmeio/api-explorer/issues/542)



## <small>6.0.7 (2020-03-18)</small>

* v6.0.7 ([e96db08](https://github.com/readmeio/api-explorer/commit/e96db08))
* test: fixing a broken test and re-building the dist files ([407dd41](https://github.com/readmeio/api-explorer/commit/407dd41))



## <small>6.0.6 (2020-03-18)</small>

* v6.0.6 ([aaa6361](https://github.com/readmeio/api-explorer/commit/aaa6361))
* chore: updating dist files ([435fe23](https://github.com/readmeio/api-explorer/commit/435fe23))
* chore(deps): bump `rehype` plugins in @readme/markdown (#540) ([2f9b998](https://github.com/readmeio/api-explorer/commit/2f9b998)), closes [#540](https://github.com/readmeio/api-explorer/issues/540)
* fix: creating a custom UnsupportedField for RJSF to handle errors (#541) ([e3e54ed](https://github.com/readmeio/api-explorer/commit/e3e54ed)), closes [#541](https://github.com/readmeio/api-explorer/issues/541)



## <small>6.0.5 (2020-03-17)</small>

* v6.0.5 ([b8e5a67](https://github.com/readmeio/api-explorer/commit/b8e5a67))
* chore: updating dist files ([4e2d84e](https://github.com/readmeio/api-explorer/commit/4e2d84e))
* chore(deps-dev): Bump @readme/eslint-config from 1.14.0 to 1.16.0 (#535) ([1abc64c](https://github.com/readmeio/api-explorer/commit/1abc64c)), closes [#535](https://github.com/readmeio/api-explorer/issues/535)
* chore(deps-dev): Bump @readme/oas-examples from 2.1.1 to 3.0.0 (#531) ([b3568a6](https://github.com/readmeio/api-explorer/commit/b3568a6)), closes [#531](https://github.com/readmeio/api-explorer/issues/531)
* chore(deps-dev): Bump sass-loader from 7.3.1 to 8.0.2 (#533) ([4c166b2](https://github.com/readmeio/api-explorer/commit/4c166b2)), closes [#533](https://github.com/readmeio/api-explorer/issues/533)
* chore(deps): Bump react-hot-loader from 3.1.3 to 4.12.16 (#532) ([78d9989](https://github.com/readmeio/api-explorer/commit/78d9989)), closes [#532](https://github.com/readmeio/api-explorer/issues/532)
* chore(deps): Bump unist-util-map from 2.0.0 to 2.0.1 (#534) ([d99dedf](https://github.com/readmeio/api-explorer/commit/d99dedf)), closes [#534](https://github.com/readmeio/api-explorer/issues/534)
* chore(deps): Bump unist-util-visit from 2.0.1 to 2.0.2 (#527) ([65a1c15](https://github.com/readmeio/api-explorer/commit/65a1c15)), closes [#527](https://github.com/readmeio/api-explorer/issues/527)
* chore(deps): upgrading @readme/oas-tooling to 3.1.0 for min/max support (#536) ([9f9bae6](https://github.com/readmeio/api-explorer/commit/9f9bae6)), closes [#536](https://github.com/readmeio/api-explorer/issues/536)
* revert: "chore(deps-dev): Bump sass-loader from 7.3.1 to 8.0.2 (#533)" (#539) ([6dd688c](https://github.com/readmeio/api-explorer/commit/6dd688c)), closes [#533](https://github.com/readmeio/api-explorer/issues/533) [#539](https://github.com/readmeio/api-explorer/issues/539)
* fix: resolving some quirks with the new error handling functionality (#538) ([1e9c7cb](https://github.com/readmeio/api-explorer/commit/1e9c7cb)), closes [#538](https://github.com/readmeio/api-explorer/issues/538)
* feat: ✨ implement isomorphic markdown parser package (#537) ([8fa38e3](https://github.com/readmeio/api-explorer/commit/8fa38e3)), closes [#537](https://github.com/readmeio/api-explorer/issues/537)



## <small>6.0.4 (2020-03-13)</small>

* v6.0.4 ([e41ef3a](https://github.com/readmeio/api-explorer/commit/e41ef3a))
* chore: updating dist files ([3ef6d29](https://github.com/readmeio/api-explorer/commit/3ef6d29))
* fix: passing the onError callback into the Doc component (#525) ([95c43bf](https://github.com/readmeio/api-explorer/commit/95c43bf)), closes [#525](https://github.com/readmeio/api-explorer/issues/525)



## <small>6.0.3 (2020-03-13)</small>

* v6.0.3 ([6fc40b7](https://github.com/readmeio/api-explorer/commit/6fc40b7))
* fix: adding the coverage/ directory into npmignore ([693ce1b](https://github.com/readmeio/api-explorer/commit/693ce1b))



## <small>6.0.2 (2020-03-13)</small>

* v6.0.2 ([7bd638e](https://github.com/readmeio/api-explorer/commit/7bd638e))
* chore: excluding unnecessary files from our published packages (#524) ([2beae79](https://github.com/readmeio/api-explorer/commit/2beae79)), closes [#524](https://github.com/readmeio/api-explorer/issues/524)
* chore: updating dist files ([0c6cec6](https://github.com/readmeio/api-explorer/commit/0c6cec6))
* fix: slightly reworking http-status-codes to be easier to use (#523) ([20733a2](https://github.com/readmeio/api-explorer/commit/20733a2)), closes [#523](https://github.com/readmeio/api-explorer/issues/523)



## <small>6.0.1 (2020-03-13)</small>

* v6.0.1 ([8fd6046](https://github.com/readmeio/api-explorer/commit/8fd6046))
* chore: updating dist files ([7003b80](https://github.com/readmeio/api-explorer/commit/7003b80))
* feat: adding a handful of unofficial http status codes (#522) ([6d94a79](https://github.com/readmeio/api-explorer/commit/6d94a79)), closes [#522](https://github.com/readmeio/api-explorer/issues/522)



## 6.0.0 (2020-03-13)

* v6.0.0 ([b720c45](https://github.com/readmeio/api-explorer/commit/b720c45))
* chore: updating dist files ([2b23001](https://github.com/readmeio/api-explorer/commit/2b23001))
* chore(deps): upgrading react-waypoint to v9.0.2 (#518) ([cb8fb6f](https://github.com/readmeio/api-explorer/commit/cb8fb6f)), closes [#518](https://github.com/readmeio/api-explorer/issues/518)
* feat: adding a handful of new status codes (#520) ([35db543](https://github.com/readmeio/api-explorer/commit/35db543)), closes [#520](https://github.com/readmeio/api-explorer/issues/520)
* feat: creating a new http-status-codes package (#519) ([4f29c2b](https://github.com/readmeio/api-explorer/commit/4f29c2b)), closes [#519](https://github.com/readmeio/api-explorer/issues/519)
* feat: implementing @readme/http-status-codes in the API Explorer (#521) ([b04c980](https://github.com/readmeio/api-explorer/commit/b04c980)), closes [#521](https://github.com/readmeio/api-explorer/issues/521)
* feat: support for allOf and a host of small improvements and bug fixes (#436) ([f1381d1](https://github.com/readmeio/api-explorer/commit/f1381d1)), closes [#436](https://github.com/readmeio/api-explorer/issues/436) [#517](https://github.com/readmeio/api-explorer/issues/517)
* docs: updating the http-status-codes readme ([7675fce](https://github.com/readmeio/api-explorer/commit/7675fce))
* fix: adding .jsinspectrc to the http-status-codes npmignore file ([9d3f91e](https://github.com/readmeio/api-explorer/commit/9d3f91e))



## 5.0.0 (2020-03-12)

* Configure Heroku review apps pipeline. (#513) ([5907499](https://github.com/readmeio/api-explorer/commit/5907499)), closes [#513](https://github.com/readmeio/api-explorer/issues/513)
* v5.0.0 ([c2befbb](https://github.com/readmeio/api-explorer/commit/c2befbb))
* chore: adding __tests__ and coverage/ into the ignore for markdown-magic ([72ad2a6](https://github.com/readmeio/api-explorer/commit/72ad2a6))
* chore: updating dist files ([fedda4b](https://github.com/readmeio/api-explorer/commit/fedda4b))
* chore(deps-dev): Bump @babel/core from 7.8.4 to 7.8.6 (#501) ([e7aa3f3](https://github.com/readmeio/api-explorer/commit/e7aa3f3)), closes [#501](https://github.com/readmeio/api-explorer/issues/501)
* chore(deps-dev): Bump @babel/core from 7.8.6 to 7.8.7 (#509) ([86192fd](https://github.com/readmeio/api-explorer/commit/86192fd)), closes [#509](https://github.com/readmeio/api-explorer/issues/509)
* chore(deps-dev): Bump @babel/preset-env from 7.8.4 to 7.8.6 (#504) ([54f23d2](https://github.com/readmeio/api-explorer/commit/54f23d2)), closes [#504](https://github.com/readmeio/api-explorer/issues/504)
* chore(deps-dev): Bump @babel/preset-env from 7.8.6 to 7.8.7 (#511) ([d2c4a8e](https://github.com/readmeio/api-explorer/commit/d2c4a8e)), closes [#511](https://github.com/readmeio/api-explorer/issues/511)
* chore(deps-dev): Bump @readme/eslint-config from 1.13.0 to 1.14.0 (#505) ([3060973](https://github.com/readmeio/api-explorer/commit/3060973)), closes [#505](https://github.com/readmeio/api-explorer/issues/505)
* chore(deps-dev): Bump babel-eslint from 10.0.3 to 10.1.0 (#502) ([3292167](https://github.com/readmeio/api-explorer/commit/3292167)), closes [#502](https://github.com/readmeio/api-explorer/issues/502)
* chore(deps-dev): Bump nock from 12.0.1 to 12.0.2 (#497) ([75e5488](https://github.com/readmeio/api-explorer/commit/75e5488)), closes [#497](https://github.com/readmeio/api-explorer/issues/497)
* chore(deps-dev): Bump webpack from 4.41.6 to 4.42.0 (#499) ([a2529e0](https://github.com/readmeio/api-explorer/commit/a2529e0)), closes [#499](https://github.com/readmeio/api-explorer/issues/499)
* chore(deps): Bump react from 16.12.0 to 16.13.0 (#500) ([32c25f9](https://github.com/readmeio/api-explorer/commit/32c25f9)), closes [#500](https://github.com/readmeio/api-explorer/issues/500)
* chore(deps): Bump react-dom from 16.12.0 to 16.13.0 (#498) ([017df7c](https://github.com/readmeio/api-explorer/commit/017df7c)), closes [#498](https://github.com/readmeio/api-explorer/issues/498)
* chore(deps): Bump swagger2openapi from 5.3.3 to 5.3.4 (#512) ([3f2a244](https://github.com/readmeio/api-explorer/commit/3f2a244)), closes [#512](https://github.com/readmeio/api-explorer/issues/512)
* fix: exposing the useNewMarkdownEngine prop to the main explorer component ([2573560](https://github.com/readmeio/api-explorer/commit/2573560))
* fix: h1 anchor rendering (#506) ([10824e1](https://github.com/readmeio/api-explorer/commit/10824e1)), closes [#506](https://github.com/readmeio/api-explorer/issues/506)
* feat: new markdown engine (#458) ([864b64b](https://github.com/readmeio/api-explorer/commit/864b64b)), closes [#458](https://github.com/readmeio/api-explorer/issues/458) [#306](https://github.com/readmeio/api-explorer/issues/306) [#398](https://github.com/readmeio/api-explorer/issues/398) [#435](https://github.com/readmeio/api-explorer/issues/435) [#404](https://github.com/readmeio/api-explorer/issues/404) [#405](https://github.com/readmeio/api-explorer/issues/405) [#406](https://github.com/readmeio/api-explorer/issues/406) [#407](https://github.com/readmeio/api-explorer/issues/407) [#413](https://github.com/readmeio/api-explorer/issues/413) [#416](https://github.com/readmeio/api-explorer/issues/416) [#410](https://github.com/readmeio/api-explorer/issues/410) [#415](https://github.com/readmeio/api-explorer/issues/415) [#408](https://github.com/readmeio/api-explorer/issues/408) [#409](https://github.com/readmeio/api-explorer/issues/409) [#417](https://github.com/readmeio/api-explorer/issues/417) [#411](https://github.com/readmeio/api-explorer/issues/411) [#412](https://github.com/readmeio/api-explorer/issues/412) [#414](https://github.com/readmeio/api-explorer/issues/414) [#424](https://github.com/readmeio/api-explorer/issues/424) [#428](https://github.com/readmeio/api-explorer/issues/428) [#425](https://github.com/readmeio/api-explorer/issues/425) [#418](https://github.com/readmeio/api-explorer/issues/418) [#419](https://github.com/readmeio/api-explorer/issues/419) [#421](https://github.com/readmeio/api-explorer/issues/421) [#422](https://github.com/readmeio/api-explorer/issues/422) [#423](https://github.com/readmeio/api-explorer/issues/423) [#426](https://github.com/readmeio/api-explorer/issues/426) [#427](https://github.com/readmeio/api-explorer/issues/427) [#429](https://github.com/readmeio/api-explorer/issues/429) [#430](https://github.com/readmeio/api-explorer/issues/430) [#432](https://github.com/readmeio/api-explorer/issues/432) [#431](https://github.com/readmeio/api-explorer/issues/431) [#434](https://github.com/readmeio/api-explorer/issues/434) [/github.com/facebook/jest/issues/9396#issuecomment-573328488](https://github.com//github.com/facebook/jest/issues/9396/issues/issuecomment-573328488) [#508](https://github.com/readmeio/api-explorer/issues/508) [#515](https://github.com/readmeio/api-explorer/issues/515) [#516](https://github.com/readmeio/api-explorer/issues/516)
* feat: splitting out our current markdown engine to a new package (#514) ([087374d](https://github.com/readmeio/api-explorer/commit/087374d)), closes [#514](https://github.com/readmeio/api-explorer/issues/514)
* docs: updating the markdown-magic readme ([3dbfaa0](https://github.com/readmeio/api-explorer/commit/3dbfaa0))



## <small>4.19.2 (2020-02-27)</small>

* v4.19.2 ([81d1816](https://github.com/readmeio/api-explorer/commit/81d1816))
* chore: excluding test coverage directories from npm ([9b88cf5](https://github.com/readmeio/api-explorer/commit/9b88cf5))
* chore: updating dist files ([448ff1e](https://github.com/readmeio/api-explorer/commit/448ff1e))



## <small>4.19.1 (2020-02-27)</small>

* v4.19.1 ([f3194df](https://github.com/readmeio/api-explorer/commit/f3194df))
* chore(deps): upgrading @readme/oas-tooling to 2.1.1 (#496) ([3d59a0b](https://github.com/readmeio/api-explorer/commit/3d59a0b)), closes [#496](https://github.com/readmeio/api-explorer/issues/496)
* docs: adding a new oneOf example for a nested oneOf ([31c2902](https://github.com/readmeio/api-explorer/commit/31c2902))



## 4.19.0 (2020-02-26)

* v4.19.0 ([2209a33](https://github.com/readmeio/api-explorer/commit/2209a33))
* build: updating dist files ([94cb122](https://github.com/readmeio/api-explorer/commit/94cb122))
* chore(deps): upgrading @readme/oas-tooling to 2.1.0 (#494) ([b9528d5](https://github.com/readmeio/api-explorer/commit/b9528d5)), closes [#494](https://github.com/readmeio/api-explorer/issues/494)



## <small>4.18.2 (2020-02-25)</small>

* v4.18.2 ([4a6dfdc](https://github.com/readmeio/api-explorer/commit/4a6dfdc))
* build: updating dist files ([7e8fcc9](https://github.com/readmeio/api-explorer/commit/7e8fcc9))
* fix: downgrading datetime inputs to simple text inputs (#493) ([b802969](https://github.com/readmeio/api-explorer/commit/b802969)), closes [#493](https://github.com/readmeio/api-explorer/issues/493)
* chore(deps-dev): Bump @readme/eslint-config from 1.12.0 to 1.13.0 (#489) ([85be6bd](https://github.com/readmeio/api-explorer/commit/85be6bd)), closes [#489](https://github.com/readmeio/api-explorer/issues/489)
* chore(deps-dev): Bump nock from 12.0.0 to 12.0.1 (#488) ([f49c5ee](https://github.com/readmeio/api-explorer/commit/f49c5ee)), closes [#488](https://github.com/readmeio/api-explorer/issues/488)
* chore(deps-dev): Bump terser-webpack-plugin from 2.3.4 to 2.3.5 (#491) ([068f85f](https://github.com/readmeio/api-explorer/commit/068f85f)), closes [#491](https://github.com/readmeio/api-explorer/issues/491)
* chore(deps-dev): Bump webpack from 4.41.5 to 4.41.6 (#490) ([32da645](https://github.com/readmeio/api-explorer/commit/32da645)), closes [#490](https://github.com/readmeio/api-explorer/issues/490)
* chore(deps-dev): Bump webpack-cli from 3.3.10 to 3.3.11 (#486) ([9306e27](https://github.com/readmeio/api-explorer/commit/9306e27)), closes [#486](https://github.com/readmeio/api-explorer/issues/486)
* chore(deps): Bump codemirror from 5.51.0 to 5.52.0 (#492) ([2459950](https://github.com/readmeio/api-explorer/commit/2459950)), closes [#492](https://github.com/readmeio/api-explorer/issues/492)
* chore(deps): Bump fetch-har from 2.2.1 to 2.3.0 (#487) ([191782e](https://github.com/readmeio/api-explorer/commit/191782e)), closes [#487](https://github.com/readmeio/api-explorer/issues/487)
* chore(deps): swapping oas for @readme/oas-tooling (#485) ([7c2499e](https://github.com/readmeio/api-explorer/commit/7c2499e)), closes [#485](https://github.com/readmeio/api-explorer/issues/485)



## <small>4.18.1 (2020-02-20)</small>

* v4.18.1 ([2ecdf61](https://github.com/readmeio/api-explorer/commit/2ecdf61))
* chore: setting the root package.json to private to prevent accidental publishes ([f0e2653](https://github.com/readmeio/api-explorer/commit/f0e2653))
* build: updating dist files ([1c341f5](https://github.com/readmeio/api-explorer/commit/1c341f5))
* fix: edge case where Content-Type could sometimes be doubled up (#484) ([bea9a00](https://github.com/readmeio/api-explorer/commit/bea9a00)), closes [#484](https://github.com/readmeio/api-explorer/issues/484)
* fix: Params before logs (#483) ([a6a8a43](https://github.com/readmeio/api-explorer/commit/a6a8a43)), closes [#483](https://github.com/readmeio/api-explorer/issues/483)



## 4.18.0 (2020-02-18)

* v4.18.0 ([234e101](https://github.com/readmeio/api-explorer/commit/234e101))
* build: updating dist files ([dedcfca](https://github.com/readmeio/api-explorer/commit/dedcfca))
* chore(deps-dev): Bump @babel/core from 7.8.3 to 7.8.4 (#467) ([00e49d0](https://github.com/readmeio/api-explorer/commit/00e49d0)), closes [#467](https://github.com/readmeio/api-explorer/issues/467)
* chore(deps-dev): Bump @babel/preset-env from 7.8.3 to 7.8.4 (#465) ([b29a26d](https://github.com/readmeio/api-explorer/commit/b29a26d)), closes [#465](https://github.com/readmeio/api-explorer/issues/465)
* chore(deps-dev): Bump @readme/eslint-config from 1.10.0 to 1.12.0 (#478) ([f5a0244](https://github.com/readmeio/api-explorer/commit/f5a0244)), closes [#478](https://github.com/readmeio/api-explorer/issues/478)
* chore(deps-dev): Bump nock from 11.7.2 to 11.8.2 (#475) ([86b1f1f](https://github.com/readmeio/api-explorer/commit/86b1f1f)), closes [#475](https://github.com/readmeio/api-explorer/issues/475)
* chore(deps-dev): Bump nock from 11.8.2 to 12.0.0 (#480) ([26a4c1f](https://github.com/readmeio/api-explorer/commit/26a4c1f)), closes [#480](https://github.com/readmeio/api-explorer/issues/480)
* chore(deps-dev): Bump terser-webpack-plugin from 2.3.2 to 2.3.4 (#468) ([559db72](https://github.com/readmeio/api-explorer/commit/559db72)), closes [#468](https://github.com/readmeio/api-explorer/issues/468)
* chore(deps-dev): Bump webpack-dev-server from 3.10.1 to 3.10.2 (#470) ([6830ee5](https://github.com/readmeio/api-explorer/commit/6830ee5)), closes [#470](https://github.com/readmeio/api-explorer/issues/470)
* chore(deps-dev): Bump webpack-dev-server from 3.10.2 to 3.10.3 (#476) ([b60510f](https://github.com/readmeio/api-explorer/commit/b60510f)), closes [#476](https://github.com/readmeio/api-explorer/issues/476)
* chore(deps): Bump oas from 1.5.0 to 1.5.2 (#474) ([bb66a94](https://github.com/readmeio/api-explorer/commit/bb66a94)), closes [#474](https://github.com/readmeio/api-explorer/issues/474)
* chore(deps): Bump react-hot-loader from 4.12.16 to 4.12.19 (#482) ([b3bc688](https://github.com/readmeio/api-explorer/commit/b3bc688)), closes [#482](https://github.com/readmeio/api-explorer/issues/482)
* chore(deps): Bump react-jsonschema-form from `e5ad900` to `3a3a478` (#481) ([f97e370](https://github.com/readmeio/api-explorer/commit/f97e370)), closes [#481](https://github.com/readmeio/api-explorer/issues/481)
* chore(deps): Bump swagger2openapi from 5.3.2 to 5.3.3 (#477) ([c0f67aa](https://github.com/readmeio/api-explorer/commit/c0f67aa)), closes [#477](https://github.com/readmeio/api-explorer/issues/477)
* fix: adding in support for handling legacy manual api multi-examples (#479) ([3701f6c](https://github.com/readmeio/api-explorer/commit/3701f6c)), closes [#479](https://github.com/readmeio/api-explorer/issues/479)
* feat: importing @readme/emojis in the markdown processor (#473) ([ae1652e](https://github.com/readmeio/api-explorer/commit/ae1652e)), closes [#473](https://github.com/readmeio/api-explorer/issues/473)



## <small>4.17.1 (2020-02-09)</small>

* v4.17.1 ([ce3c474](https://github.com/readmeio/api-explorer/commit/ce3c474))
* chore: updating dist files ([f8e1c48](https://github.com/readmeio/api-explorer/commit/f8e1c48))
* fix: setting `x-readme-api-explorer` instead of a custom UA (#472) ([4100911](https://github.com/readmeio/api-explorer/commit/4100911)), closes [#472](https://github.com/readmeio/api-explorer/issues/472)



## 4.17.0 (2020-02-09)

* v4.17.0 ([fa67fdc](https://github.com/readmeio/api-explorer/commit/fa67fdc))
* chore: updating dist files ([57a9499](https://github.com/readmeio/api-explorer/commit/57a9499))
* feat: setting a custom header for all "Try It" requests (#471) ([663d82f](https://github.com/readmeio/api-explorer/commit/663d82f)), closes [#471](https://github.com/readmeio/api-explorer/issues/471)



## <small>4.16.4 (2020-01-31)</small>

* v4.16.4 ([01574da](https://github.com/readmeio/api-explorer/commit/01574da))
* build: updating dist files ([3c5baf7](https://github.com/readmeio/api-explorer/commit/3c5baf7))
* fix: don't run toLowerCase on a property that might not exist ([10f7a04](https://github.com/readmeio/api-explorer/commit/10f7a04))



## <small>4.16.3 (2020-01-31)</small>

* v4.16.3 ([6bb9751](https://github.com/readmeio/api-explorer/commit/6bb9751))
* build: updating dist files ([1655644](https://github.com/readmeio/api-explorer/commit/1655644))
* fix: stop mutating the supplied pathOperation object in oas-to-har (#463) ([75f131a](https://github.com/readmeio/api-explorer/commit/75f131a)), closes [#463](https://github.com/readmeio/api-explorer/issues/463)



## <small>4.16.2 (2020-01-29)</small>

* v4.16.2 ([0e56ef9](https://github.com/readmeio/api-explorer/commit/0e56ef9))
* chore: updating dist files ([8722df6](https://github.com/readmeio/api-explorer/commit/8722df6))
* fix: oas-to-har now supports common parameters (#462) ([dafd181](https://github.com/readmeio/api-explorer/commit/dafd181)), closes [#462](https://github.com/readmeio/api-explorer/issues/462)



## <small>4.16.1 (2020-01-28)</small>

* v4.16.1 ([3e177ed](https://github.com/readmeio/api-explorer/commit/3e177ed))
* chore: updating dist files ([4b60dc2](https://github.com/readmeio/api-explorer/commit/4b60dc2))
* fix: updating the oas package to pull in some fixes for handling response schemas (#461) ([63539b9](https://github.com/readmeio/api-explorer/commit/63539b9)), closes [#461](https://github.com/readmeio/api-explorer/issues/461)



## 4.16.0 (2020-01-27)

* v4.16.0 ([d65dc97](https://github.com/readmeio/api-explorer/commit/d65dc97))
* chore: updating dist files ([96df943](https://github.com/readmeio/api-explorer/commit/96df943))
* chore(deps-dev): Bump @babel/core from 7.7.7 to 7.8.0 (#437) ([986189d](https://github.com/readmeio/api-explorer/commit/986189d)), closes [#437](https://github.com/readmeio/api-explorer/issues/437)
* chore(deps-dev): Bump @babel/core from 7.8.0 to 7.8.3 (#454) ([0cd1d23](https://github.com/readmeio/api-explorer/commit/0cd1d23)), closes [#454](https://github.com/readmeio/api-explorer/issues/454)
* chore(deps-dev): Bump @babel/preset-env from 7.7.7 to 7.8.3 (#449) ([c105f56](https://github.com/readmeio/api-explorer/commit/c105f56)), closes [#449](https://github.com/readmeio/api-explorer/issues/449)
* chore(deps-dev): Bump @babel/preset-react from 7.7.4 to 7.8.0 (#443) ([f288246](https://github.com/readmeio/api-explorer/commit/f288246)), closes [#443](https://github.com/readmeio/api-explorer/issues/443)
* chore(deps-dev): Bump @babel/preset-react from 7.8.0 to 7.8.3 (#450) ([dc9cb32](https://github.com/readmeio/api-explorer/commit/dc9cb32)), closes [#450](https://github.com/readmeio/api-explorer/issues/450)
* chore(deps-dev): Bump @readme/eslint-config from 1.9.0 to 1.9.1 (#445) ([906ff84](https://github.com/readmeio/api-explorer/commit/906ff84)), closes [#445](https://github.com/readmeio/api-explorer/issues/445)
* chore(deps-dev): Bump @readme/eslint-config from 1.9.1 to 1.10.0 (#448) ([2f1781b](https://github.com/readmeio/api-explorer/commit/2f1781b)), closes [#448](https://github.com/readmeio/api-explorer/issues/448)
* chore(deps-dev): Bump babel-jest from 24.9.0 to 25.1.0 (#455) ([083ca1c](https://github.com/readmeio/api-explorer/commit/083ca1c)), closes [#455](https://github.com/readmeio/api-explorer/issues/455)
* chore(deps-dev): Bump css-loader from 3.4.1 to 3.4.2 (#440) ([fbfcf51](https://github.com/readmeio/api-explorer/commit/fbfcf51)), closes [#440](https://github.com/readmeio/api-explorer/issues/440)
* chore(deps-dev): Bump gh-pages from 2.1.1 to 2.2.0 (#442) ([80907f1](https://github.com/readmeio/api-explorer/commit/80907f1)), closes [#442](https://github.com/readmeio/api-explorer/issues/442)
* chore(deps-dev): Bump jest from 24.9.0 to 25.1.0 (#457) ([817de29](https://github.com/readmeio/api-explorer/commit/817de29)), closes [#457](https://github.com/readmeio/api-explorer/issues/457)
* chore(deps-dev): Bump nock from 11.7.1 to 11.7.2 (#441) ([06d8b76](https://github.com/readmeio/api-explorer/commit/06d8b76)), closes [#441](https://github.com/readmeio/api-explorer/issues/441)
* chore(deps-dev): Bump node-sass from 4.13.0 to 4.13.1 (#452) ([7f160b0](https://github.com/readmeio/api-explorer/commit/7f160b0)), closes [#452](https://github.com/readmeio/api-explorer/issues/452)
* chore(deps-dev): Bump sass-loader from 8.0.0 to 8.0.2 (#451) ([0d9ebc9](https://github.com/readmeio/api-explorer/commit/0d9ebc9)), closes [#451](https://github.com/readmeio/api-explorer/issues/451)
* chore(deps-dev): Bump style-loader from 1.1.2 to 1.1.3 (#453) ([a274317](https://github.com/readmeio/api-explorer/commit/a274317)), closes [#453](https://github.com/readmeio/api-explorer/issues/453)
* chore(deps-dev): Bump terser-webpack-plugin from 2.3.1 to 2.3.2 (#444) ([d24c48d](https://github.com/readmeio/api-explorer/commit/d24c48d)), closes [#444](https://github.com/readmeio/api-explorer/issues/444)
* chore(deps): Bump async-retry from 1.2.3 to 1.3.1 (#438) ([575117a](https://github.com/readmeio/api-explorer/commit/575117a)), closes [#438](https://github.com/readmeio/api-explorer/issues/438)
* chore(deps): Bump codemirror from 5.50.2 to 5.51.0 (#456) ([46d2719](https://github.com/readmeio/api-explorer/commit/46d2719)), closes [#456](https://github.com/readmeio/api-explorer/issues/456)
* chore(deps): Bump oas from 1.1.0 to 1.2.0 (#446) ([461ba20](https://github.com/readmeio/api-explorer/commit/461ba20)), closes [#446](https://github.com/readmeio/api-explorer/issues/446)
* chore(deps): Bump oas from 1.1.0 to 1.3.0 (#447) ([7865869](https://github.com/readmeio/api-explorer/commit/7865869)), closes [#447](https://github.com/readmeio/api-explorer/issues/447)
* chore(deps): Bump oas from 1.3.0 to 1.4.0 (#459) ([3f2a96d](https://github.com/readmeio/api-explorer/commit/3f2a96d)), closes [#459](https://github.com/readmeio/api-explorer/issues/459)
* chore(deps): Bump swagger2openapi from 5.3.1 to 5.3.2 (#439) ([f7d5374](https://github.com/readmeio/api-explorer/commit/f7d5374)), closes [#439](https://github.com/readmeio/api-explorer/issues/439)
* fix: broken api log url (#460) ([503154d](https://github.com/readmeio/api-explorer/commit/503154d)), closes [#460](https://github.com/readmeio/api-explorer/issues/460)
* deps: removing our circleci build config ([b7f2e8c](https://github.com/readmeio/api-explorer/commit/b7f2e8c))
* test: setting up a github workflow for running unit tests (#434) ([5d87302](https://github.com/readmeio/api-explorer/commit/5d87302)), closes [#434](https://github.com/readmeio/api-explorer/issues/434)



## 4.15.0 (2020-01-09)

* v4.15.0 ([fc61a65](https://github.com/readmeio/api-explorer/commit/fc61a65))
* chore: Bump @babel/preset-env from 7.7.6 to 7.7.7 (#413) ([82ca75c](https://github.com/readmeio/api-explorer/commit/82ca75c)), closes [#413](https://github.com/readmeio/api-explorer/issues/413)
* chore: dist updates ([84713e8](https://github.com/readmeio/api-explorer/commit/84713e8))
* chore(deps-dev): Bump @babel/core from 7.7.5 to 7.7.7 (#422) ([2cbe0ab](https://github.com/readmeio/api-explorer/commit/2cbe0ab)), closes [#422](https://github.com/readmeio/api-explorer/issues/422)
* chore(deps-dev): Bump @readme/eslint-config from 1.8.0 to 1.8.1 (#416) ([2564103](https://github.com/readmeio/api-explorer/commit/2564103)), closes [#416](https://github.com/readmeio/api-explorer/issues/416)
* chore(deps-dev): Bump @readme/eslint-config from 1.8.1 to 1.9.0 (#424) ([ef98735](https://github.com/readmeio/api-explorer/commit/ef98735)), closes [#424](https://github.com/readmeio/api-explorer/issues/424)
* chore(deps-dev): Bump css-loader from 3.4.0 to 3.4.1 (#426) ([710dd4a](https://github.com/readmeio/api-explorer/commit/710dd4a)), closes [#426](https://github.com/readmeio/api-explorer/issues/426)
* chore(deps-dev): Bump enzyme from 3.10.0 to 3.11.0 (#408) ([9fa958c](https://github.com/readmeio/api-explorer/commit/9fa958c)), closes [#408](https://github.com/readmeio/api-explorer/issues/408)
* chore(deps-dev): Bump enzyme-adapter-react-16 from 1.15.1 to 1.15.2 (#417) ([ea4f5cc](https://github.com/readmeio/api-explorer/commit/ea4f5cc)), closes [#417](https://github.com/readmeio/api-explorer/issues/417)
* chore(deps-dev): Bump eslint from 6.7.2 to 6.8.0 (#410) ([7595b99](https://github.com/readmeio/api-explorer/commit/7595b99)), closes [#410](https://github.com/readmeio/api-explorer/issues/410)
* chore(deps-dev): Bump lerna from 3.19.0 to 3.20.2 (#428) ([5ad2aaf](https://github.com/readmeio/api-explorer/commit/5ad2aaf)), closes [#428](https://github.com/readmeio/api-explorer/issues/428)
* chore(deps-dev): Bump nock from 11.7.0 to 11.7.1 (#425) ([a2eeba8](https://github.com/readmeio/api-explorer/commit/a2eeba8)), closes [#425](https://github.com/readmeio/api-explorer/issues/425)
* chore(deps-dev): Bump style-loader from 1.0.1 to 1.1.1 (#414) ([5dc1bc8](https://github.com/readmeio/api-explorer/commit/5dc1bc8)), closes [#414](https://github.com/readmeio/api-explorer/issues/414)
* chore(deps-dev): Bump style-loader from 1.1.1 to 1.1.2 (#419) ([434cce7](https://github.com/readmeio/api-explorer/commit/434cce7)), closes [#419](https://github.com/readmeio/api-explorer/issues/419)
* chore(deps-dev): Bump webpack from 4.41.2 to 4.41.4 (#409) ([e4f4d55](https://github.com/readmeio/api-explorer/commit/e4f4d55)), closes [#409](https://github.com/readmeio/api-explorer/issues/409)
* chore(deps-dev): Bump webpack from 4.41.4 to 4.41.5 (#423) ([ed1c56e](https://github.com/readmeio/api-explorer/commit/ed1c56e)), closes [#423](https://github.com/readmeio/api-explorer/issues/423)
* chore(deps-dev): Bump webpack-dev-server from 3.9.0 to 3.10.1 (#421) ([e3e5abb](https://github.com/readmeio/api-explorer/commit/e3e5abb)), closes [#421](https://github.com/readmeio/api-explorer/issues/421)
* chore(deps): [Security] Bump handlebars from 4.1.2 to 4.5.3 (#418) ([f06bfb2](https://github.com/readmeio/api-explorer/commit/f06bfb2)), closes [#418](https://github.com/readmeio/api-explorer/issues/418)
* chore(deps): Bump codemirror from 5.49.2 to 5.50.0 (#412) ([d7b1d61](https://github.com/readmeio/api-explorer/commit/d7b1d61)), closes [#412](https://github.com/readmeio/api-explorer/issues/412)
* chore(deps): Bump codemirror from 5.50.0 to 5.50.2 (#427) ([1722353](https://github.com/readmeio/api-explorer/commit/1722353)), closes [#427](https://github.com/readmeio/api-explorer/issues/427)
* chore(deps): Bump css-loader from 3.3.2 to 3.4.0 (#411) ([3502e5c](https://github.com/readmeio/api-explorer/commit/3502e5c)), closes [#411](https://github.com/readmeio/api-explorer/issues/411)
* chore(deps): Bump oas from 1.0.2 to 1.1.0 (#415) ([fa9a1a2](https://github.com/readmeio/api-explorer/commit/fa9a1a2)), closes [#415](https://github.com/readmeio/api-explorer/issues/415)
* chore(dev-deps): replacing uglifyjs-webpack-plugin with terser-webpack-plugin (#430) ([b75c2b3](https://github.com/readmeio/api-explorer/commit/b75c2b3)), closes [#430](https://github.com/readmeio/api-explorer/issues/430)
* fix: align params to top (#431) ([8bcd03c](https://github.com/readmeio/api-explorer/commit/8bcd03c)), closes [#431](https://github.com/readmeio/api-explorer/issues/431)
* test: removing codeclimate from our builds (#432) ([fcb78eb](https://github.com/readmeio/api-explorer/commit/fcb78eb)), closes [#432](https://github.com/readmeio/api-explorer/issues/432)
* test: updating an out of date fixture that was breaking the local demo (#429) ([34a2ef7](https://github.com/readmeio/api-explorer/commit/34a2ef7)), closes [#429](https://github.com/readmeio/api-explorer/issues/429)



## 4.14.0 (2019-12-20)

* v4.14.0 ([55f8bac](https://github.com/readmeio/api-explorer/commit/55f8bac))
* chore: Bump @readme/eslint-config from 1.7.0 to 1.8.0 (#406) ([dd34213](https://github.com/readmeio/api-explorer/commit/dd34213)), closes [#406](https://github.com/readmeio/api-explorer/issues/406)
* chore: Bump css-loader from 3.2.1 to 3.3.2 (#405) ([f772c49](https://github.com/readmeio/api-explorer/commit/f772c49)), closes [#405](https://github.com/readmeio/api-explorer/issues/405)
* chore: dist updates ([a42fc0f](https://github.com/readmeio/api-explorer/commit/a42fc0f))
* refactor: refer to new pointers for log (#407) ([193b38b](https://github.com/readmeio/api-explorer/commit/193b38b)), closes [#407](https://github.com/readmeio/api-explorer/issues/407)



## <small>4.13.3 (2019-12-13)</small>

* v4.13.3 ([df3401e](https://github.com/readmeio/api-explorer/commit/df3401e))
* chore: updating dist files ([b52cec4](https://github.com/readmeio/api-explorer/commit/b52cec4))
* fix: Fixing a regression of additionalProperties keys not being editable (#404) ([56c7668](https://github.com/readmeio/api-explorer/commit/56c7668)), closes [#404](https://github.com/readmeio/api-explorer/issues/404)



## <small>4.13.2 (2019-12-09)</small>

* Fix AuthBox Dropdown (#403) ([9dc6a94](https://github.com/readmeio/api-explorer/commit/9dc6a94)), closes [#403](https://github.com/readmeio/api-explorer/issues/403)
* v4.13.2 ([4db7fd2](https://github.com/readmeio/api-explorer/commit/4db7fd2))
* chore: Bump @babel/core from 7.7.4 to 7.7.5 (#399) ([a460110](https://github.com/readmeio/api-explorer/commit/a460110)), closes [#399](https://github.com/readmeio/api-explorer/issues/399)
* chore: Bump @babel/preset-env from 7.7.4 to 7.7.6 (#400) ([3261792](https://github.com/readmeio/api-explorer/commit/3261792)), closes [#400](https://github.com/readmeio/api-explorer/issues/400)
* chore: Bump css-loader from 3.2.0 to 3.2.1 (#401) ([4a135ed](https://github.com/readmeio/api-explorer/commit/4a135ed)), closes [#401](https://github.com/readmeio/api-explorer/issues/401)
* chore: updating dist files ([3dca26d](https://github.com/readmeio/api-explorer/commit/3dca26d))



## <small>4.13.1 (2019-12-09)</small>

* v4.13.1 ([2adf02d](https://github.com/readmeio/api-explorer/commit/2adf02d))
* chore: updating dist files ([d4bee3a](https://github.com/readmeio/api-explorer/commit/d4bee3a))
* fix: updating the oas dependency to resolve a bug in json schema sorting (#402) ([3ceb0fe](https://github.com/readmeio/api-explorer/commit/3ceb0fe)), closes [#402](https://github.com/readmeio/api-explorer/issues/402)



## 4.13.0 (2019-12-06)

* v4.13.0 ([fd865c4](https://github.com/readmeio/api-explorer/commit/fd865c4))
* chore: adding an object in query param example ([8059798](https://github.com/readmeio/api-explorer/commit/8059798))
* chore: Bump @babel/core from 7.7.2 to 7.7.4 (#384) ([580f77e](https://github.com/readmeio/api-explorer/commit/580f77e)), closes [#384](https://github.com/readmeio/api-explorer/issues/384)
* chore: Bump @babel/preset-env from 7.7.1 to 7.7.4 (#383) ([400a917](https://github.com/readmeio/api-explorer/commit/400a917)), closes [#383](https://github.com/readmeio/api-explorer/issues/383)
* chore: Bump @babel/preset-react from 7.7.0 to 7.7.4 (#389) ([c0c4988](https://github.com/readmeio/api-explorer/commit/c0c4988)), closes [#389](https://github.com/readmeio/api-explorer/issues/389)
* chore: Bump @readme/eslint-config from 1.4.2 to 1.5.0 (#385) ([deae3ad](https://github.com/readmeio/api-explorer/commit/deae3ad)), closes [#385](https://github.com/readmeio/api-explorer/issues/385)
* chore: Bump eslint from 6.6.0 to 6.7.1 (#386) ([5340dde](https://github.com/readmeio/api-explorer/commit/5340dde)), closes [#386](https://github.com/readmeio/api-explorer/issues/386)
* chore: Bump eslint from 6.7.1 to 6.7.2 (#395) ([6179015](https://github.com/readmeio/api-explorer/commit/6179015)), closes [#395](https://github.com/readmeio/api-explorer/issues/395)
* chore: Bump eslint-plugin-jest from 23.0.3 to 23.0.4 (#391) ([d49a802](https://github.com/readmeio/api-explorer/commit/d49a802)), closes [#391](https://github.com/readmeio/api-explorer/issues/391)
* chore: Bump eslint-plugin-jest from 23.0.4 to 23.1.1 (#394) ([5565e38](https://github.com/readmeio/api-explorer/commit/5565e38)), closes [#394](https://github.com/readmeio/api-explorer/issues/394)
* chore: Bump eslint-plugin-react from 7.16.0 to 7.17.0 (#392) ([da75860](https://github.com/readmeio/api-explorer/commit/da75860)), closes [#392](https://github.com/readmeio/api-explorer/issues/392)
* chore: Bump fetch-har from 2.0.0 to 2.1.0 (#382) ([69b2e89](https://github.com/readmeio/api-explorer/commit/69b2e89)), closes [#382](https://github.com/readmeio/api-explorer/issues/382)
* chore: Bump lerna from 3.18.4 to 3.19.0 (#390) ([894d372](https://github.com/readmeio/api-explorer/commit/894d372)), closes [#390](https://github.com/readmeio/api-explorer/issues/390)
* chore: Bump oas from 1.0.0 to 1.0.1 (#387) ([571501a](https://github.com/readmeio/api-explorer/commit/571501a)), closes [#387](https://github.com/readmeio/api-explorer/issues/387)
* chore: Bump react-dom from 16.11.0 to 16.12.0 (#388) ([80aefc8](https://github.com/readmeio/api-explorer/commit/80aefc8)), closes [#388](https://github.com/readmeio/api-explorer/issues/388)
* chore: Bump style-loader from 1.0.0 to 1.0.1 (#396) ([67c2a11](https://github.com/readmeio/api-explorer/commit/67c2a11)), closes [#396](https://github.com/readmeio/api-explorer/issues/396)
* chore: updating dist files ([812fe2c](https://github.com/readmeio/api-explorer/commit/812fe2c))
* chore: upgrading @readme/eslint-config to 1.7.0 (#397) ([e39a7ef](https://github.com/readmeio/api-explorer/commit/e39a7ef)), closes [#397](https://github.com/readmeio/api-explorer/issues/397)
* docs: updating the readme ([8092dfb](https://github.com/readmeio/api-explorer/commit/8092dfb))
* feat: App selections should update current auth states (#220) ([c97ff83](https://github.com/readmeio/api-explorer/commit/c97ff83)), closes [#220](https://github.com/readmeio/api-explorer/issues/220)



## <small>4.12.2 (2019-11-22)</small>

* v4.12.2 ([fa7ada6](https://github.com/readmeio/api-explorer/commit/fa7ada6))
* chore: Bump node-fetch from 2.0.0-alpha.9 to 2.6.0 (#280) ([d7e826f](https://github.com/readmeio/api-explorer/commit/d7e826f)), closes [#280](https://github.com/readmeio/api-explorer/issues/280)
* chore: update dist files ([a1ed700](https://github.com/readmeio/api-explorer/commit/a1ed700))
* feat: adding support for more string formats (#381) ([da9c5a2](https://github.com/readmeio/api-explorer/commit/da9c5a2)), closes [#381](https://github.com/readmeio/api-explorer/issues/381)



## <small>4.12.1 (2019-11-21)</small>

* Fix API Righthand Sidebar Showing on Guides Pages (#380) ([ad23fa3](https://github.com/readmeio/api-explorer/commit/ad23fa3)), closes [#380](https://github.com/readmeio/api-explorer/issues/380)
* v4.12.1 ([dc19a58](https://github.com/readmeio/api-explorer/commit/dc19a58))
* chore: Adopting @readme/eslint-config across every package (#379) ([f2d9027](https://github.com/readmeio/api-explorer/commit/f2d9027)), closes [#379](https://github.com/readmeio/api-explorer/issues/379)
* chore: updating dist files ([9616b1e](https://github.com/readmeio/api-explorer/commit/9616b1e))



## 4.12.0 (2019-11-19)

* Add css change from https://github.com/readmeio/api-explorer/pull/207 (#377) ([7a15594](https://github.com/readmeio/api-explorer/commit/7a15594)), closes [#377](https://github.com/readmeio/api-explorer/issues/377)
* v4.12.0 ([e38caa4](https://github.com/readmeio/api-explorer/commit/e38caa4))
* chore: updating dist files ([b5c2832](https://github.com/readmeio/api-explorer/commit/b5c2832))
* chore(deps-dev): bump @babel/core from 7.6.4 to 7.7.2 (#373) ([fa528cb](https://github.com/readmeio/api-explorer/commit/fa528cb)), closes [#373](https://github.com/readmeio/api-explorer/issues/373)
* chore(deps-dev): bump @babel/preset-env from 7.6.3 to 7.7.1 (#369) ([f04a680](https://github.com/readmeio/api-explorer/commit/f04a680)), closes [#369](https://github.com/readmeio/api-explorer/issues/369)
* chore(deps-dev): bump @babel/preset-react from 7.6.3 to 7.7.0 (#370) ([fc7fff7](https://github.com/readmeio/api-explorer/commit/fc7fff7)), closes [#370](https://github.com/readmeio/api-explorer/issues/370)
* chore(deps-dev): bump lerna from 3.18.3 to 3.18.4 (#375) ([706429a](https://github.com/readmeio/api-explorer/commit/706429a)), closes [#375](https://github.com/readmeio/api-explorer/issues/375)
* chore(deps-dev): bump prettier from 1.18.2 to 1.19.1 (#368) ([ac5a385](https://github.com/readmeio/api-explorer/commit/ac5a385)), closes [#368](https://github.com/readmeio/api-explorer/issues/368)
* chore(deps): bump react from 16.11.0 to 16.12.0 (#378) ([d85374f](https://github.com/readmeio/api-explorer/commit/d85374f)), closes [#378](https://github.com/readmeio/api-explorer/issues/378)
* chore(deps): bump react-copy-to-clipboard from 5.0.1 to 5.0.2 (#367) ([d0e614a](https://github.com/readmeio/api-explorer/commit/d0e614a)), closes [#367](https://github.com/readmeio/api-explorer/issues/367)
* chore(deps): bump react-hot-loader from 4.12.15 to 4.12.16 (#372) ([761ef72](https://github.com/readmeio/api-explorer/commit/761ef72)), closes [#372](https://github.com/readmeio/api-explorer/issues/372)
* chore(deps): bump remark-parse from 6.0.2 to 7.0.2 (#374) ([56cb496](https://github.com/readmeio/api-explorer/commit/56cb496)), closes [#374](https://github.com/readmeio/api-explorer/issues/374)
* chore(deps): bump unified from 8.4.1 to 8.4.2 (#371) ([716080c](https://github.com/readmeio/api-explorer/commit/716080c)), closes [#371](https://github.com/readmeio/api-explorer/issues/371)
* feat: Extracting oas-to-har into @readme/oas-to-har (#376) ([cd7dba3](https://github.com/readmeio/api-explorer/commit/cd7dba3)), closes [#376](https://github.com/readmeio/api-explorer/issues/376)



## <small>4.11.1 (2019-11-06)</small>

* v4.11.1 ([0703097](https://github.com/readmeio/api-explorer/commit/0703097))
* chore: instituting new code standards on prop ordering (#366) ([f3aa37f](https://github.com/readmeio/api-explorer/commit/f3aa37f)), closes [#366](https://github.com/readmeio/api-explorer/issues/366)
* chore: updating dist files ([e5b5ec4](https://github.com/readmeio/api-explorer/commit/e5b5ec4))
* chore: we're no longer using codeclimate ([b32ac6e](https://github.com/readmeio/api-explorer/commit/b32ac6e))
* fix: responses stored as a $ref wouldn't be fully loaded (#364) ([341b6b5](https://github.com/readmeio/api-explorer/commit/341b6b5)), closes [#364](https://github.com/readmeio/api-explorer/issues/364)



## 4.11.0 (2019-11-04)

* v4.11.0 ([41f9652](https://github.com/readmeio/api-explorer/commit/41f9652))
* chore: updating dist files ([91cc74d](https://github.com/readmeio/api-explorer/commit/91cc74d))
* feat: Update Schema Form UI (#228) ([162086c](https://github.com/readmeio/api-explorer/commit/162086c)), closes [#228](https://github.com/readmeio/api-explorer/issues/228)
* deps: Bump auto-changelog from 1.16.1 to 1.16.2 (#359) ([45d2b27](https://github.com/readmeio/api-explorer/commit/45d2b27)), closes [#359](https://github.com/readmeio/api-explorer/issues/359)
* deps: Bump eslint-config-prettier from 6.4.0 to 6.5.0 (#358) ([1812492](https://github.com/readmeio/api-explorer/commit/1812492)), closes [#358](https://github.com/readmeio/api-explorer/issues/358)
* deps: Bump lerna from 3.18.1 to 3.18.3 (#360) ([01c2f62](https://github.com/readmeio/api-explorer/commit/01c2f62)), closes [#360](https://github.com/readmeio/api-explorer/issues/360)
* deps: Bump nock from 11.3.6 to 11.7.0 (#362) ([f5085fe](https://github.com/readmeio/api-explorer/commit/f5085fe)), closes [#362](https://github.com/readmeio/api-explorer/issues/362)
* deps: Bump webpack-cli from 3.3.9 to 3.3.10 (#363) ([d2d3049](https://github.com/readmeio/api-explorer/commit/d2d3049)), closes [#363](https://github.com/readmeio/api-explorer/issues/363)
* deps: Bump webpack-dev-server from 3.8.2 to 3.9.0 (#361) ([c3fc259](https://github.com/readmeio/api-explorer/commit/c3fc259)), closes [#361](https://github.com/readmeio/api-explorer/issues/361)



## <small>4.10.6 (2019-11-01)</small>

* v4.10.6 ([603cbf3](https://github.com/readmeio/api-explorer/commit/603cbf3))
* chore: updating dist files ([92f4469](https://github.com/readmeio/api-explorer/commit/92f4469))
* fix: Fix Multi-Example Display Logic (#357) ([9cd6081](https://github.com/readmeio/api-explorer/commit/9cd6081)), closes [#357](https://github.com/readmeio/api-explorer/issues/357)



## <small>4.10.5 (2019-10-29)</small>

* v4.10.5 ([069a413](https://github.com/readmeio/api-explorer/commit/069a413))
* chore: Adding a `format: password` string example to our types def ([8c592d7](https://github.com/readmeio/api-explorer/commit/8c592d7))
* chore: Updating dist files ([00bd43c](https://github.com/readmeio/api-explorer/commit/00bd43c))
* deps: Bump @babel/preset-env from 7.6.2 to 7.6.3 (#343) ([b1e24d5](https://github.com/readmeio/api-explorer/commit/b1e24d5)), closes [#343](https://github.com/readmeio/api-explorer/issues/343)
* deps: Bump classnames from 2.2.5 to 2.2.6 (#352) ([5eaf601](https://github.com/readmeio/api-explorer/commit/5eaf601)), closes [#352](https://github.com/readmeio/api-explorer/issues/352)
* deps: Bump codemirror from 5.49.0 to 5.49.2 (#342) ([1432059](https://github.com/readmeio/api-explorer/commit/1432059)), closes [#342](https://github.com/readmeio/api-explorer/issues/342)
* deps: Bump eslint from 6.5.1 to 6.6.0 (#355) ([ef3a1d9](https://github.com/readmeio/api-explorer/commit/ef3a1d9)), closes [#355](https://github.com/readmeio/api-explorer/issues/355)
* deps: Bump lerna from 3.16.4 to 3.18.1 (#341) ([54a048d](https://github.com/readmeio/api-explorer/commit/54a048d)), closes [#341](https://github.com/readmeio/api-explorer/issues/341)
* deps: Bump react from 16.9.0 to 16.11.0 (#349) ([08157c7](https://github.com/readmeio/api-explorer/commit/08157c7)), closes [#349](https://github.com/readmeio/api-explorer/issues/349)
* deps: Bump react-debounce-input from 3.2.0 to 3.2.2 (#344) ([be65dac](https://github.com/readmeio/api-explorer/commit/be65dac)), closes [#344](https://github.com/readmeio/api-explorer/issues/344)
* deps: Bump react-dom from 16.10.2 to 16.11.0 (#354) ([2116be2](https://github.com/readmeio/api-explorer/commit/2116be2)), closes [#354](https://github.com/readmeio/api-explorer/issues/354)
* deps: Bump webpack from 4.41.1 to 4.41.2 (#353) ([bbc707a](https://github.com/readmeio/api-explorer/commit/bbc707a)), closes [#353](https://github.com/readmeio/api-explorer/issues/353)
* fix: Simplifying state handoffs between Response and ResponseExample (#350) ([fdca892](https://github.com/readmeio/api-explorer/commit/fdca892)), closes [#350](https://github.com/readmeio/api-explorer/issues/350)
* tests: Moving tests against Node 10.16.0 to match prod (#351) ([7270322](https://github.com/readmeio/api-explorer/commit/7270322)), closes [#351](https://github.com/readmeio/api-explorer/issues/351)



## <small>4.10.4 (2019-10-24)</small>

* 📦 build dist ([984810d](https://github.com/readmeio/api-explorer/commit/984810d))
* v4.10.4 ([cab6213](https://github.com/readmeio/api-explorer/commit/cab6213))



## <small>4.10.3 (2019-10-24)</small>

* ♻️ check for typeof instead of falsy value ([de75ab7](https://github.com/readmeio/api-explorer/commit/de75ab7))
* ♻️ let the syntaxHandler handle the passed in value ([1291715](https://github.com/readmeio/api-explorer/commit/1291715))
* ✅ add test ([64881c7](https://github.com/readmeio/api-explorer/commit/64881c7))
* 🐛 codemirror should never consume a parameter of false ([01c0c98](https://github.com/readmeio/api-explorer/commit/01c0c98))
* 📦 build dist ([a08c589](https://github.com/readmeio/api-explorer/commit/a08c589))
* 📦 build dist again ([b44c2cc](https://github.com/readmeio/api-explorer/commit/b44c2cc))
* 📦 bump api-explorer version ([88cdc51](https://github.com/readmeio/api-explorer/commit/88cdc51))
* 📦 bump packages ([f253c63](https://github.com/readmeio/api-explorer/commit/f253c63))
* v4.10.3 ([b18ed86](https://github.com/readmeio/api-explorer/commit/b18ed86))



## <small>4.10.2 (2019-10-23)</small>

* v4.10.2 ([b8290c0](https://github.com/readmeio/api-explorer/commit/b8290c0))
* chore: Updating dist files ([a0ed94e](https://github.com/readmeio/api-explorer/commit/a0ed94e))
* fix: If we encounter "mixed type" as a type, convert it to "string" (#347) ([071f0e0](https://github.com/readmeio/api-explorer/commit/071f0e0)), closes [#347](https://github.com/readmeio/api-explorer/issues/347)



## <small>4.10.1 (2019-10-23)</small>

* v4.10.1 ([bd178ef](https://github.com/readmeio/api-explorer/commit/bd178ef))
* chore: Updating dist files ([e56eff3](https://github.com/readmeio/api-explorer/commit/e56eff3))
* fix: Backport support for multi media types to legacy Manual APIs (#346) ([45f728e](https://github.com/readmeio/api-explorer/commit/45f728e)), closes [#346](https://github.com/readmeio/api-explorer/issues/346)



## 4.10.0 (2019-10-15)

* v4.10.0 ([14c9868](https://github.com/readmeio/api-explorer/commit/14c9868))
* chore: Update dist files ([26ad3dd](https://github.com/readmeio/api-explorer/commit/26ad3dd))
* feat: Adding support for multiple media types (#312) ([6ac7b67](https://github.com/readmeio/api-explorer/commit/6ac7b67)), closes [#312](https://github.com/readmeio/api-explorer/issues/312)
* deps: [Security] Bump lodash from 4.17.11 to 4.17.15 (#326) ([3de4250](https://github.com/readmeio/api-explorer/commit/3de4250)), closes [#326](https://github.com/readmeio/api-explorer/issues/326)
* deps: Bump @babel/core from 7.6.2 to 7.6.4 (#338) ([c4fc4fb](https://github.com/readmeio/api-explorer/commit/c4fc4fb)), closes [#338](https://github.com/readmeio/api-explorer/issues/338)
* deps: Bump @babel/preset-react from 7.0.0 to 7.6.3 (#337) ([e193665](https://github.com/readmeio/api-explorer/commit/e193665)), closes [#337](https://github.com/readmeio/api-explorer/issues/337)
* deps: Bump babel-jest from 24.8.0 to 24.9.0 (#329) ([8b8e1a9](https://github.com/readmeio/api-explorer/commit/8b8e1a9)), closes [#329](https://github.com/readmeio/api-explorer/issues/329)
* deps: Bump enzyme-adapter-react-16 from 1.14.0 to 1.15.1 (#340) ([2f856d8](https://github.com/readmeio/api-explorer/commit/2f856d8)), closes [#340](https://github.com/readmeio/api-explorer/issues/340)
* deps: Bump eslint from 6.5.0 to 6.5.1 (#334) ([f632eb7](https://github.com/readmeio/api-explorer/commit/f632eb7)), closes [#334](https://github.com/readmeio/api-explorer/issues/334)
* deps: Bump eslint-config-prettier from 6.3.0 to 6.4.0 (#333) ([36b5d34](https://github.com/readmeio/api-explorer/commit/36b5d34)), closes [#333](https://github.com/readmeio/api-explorer/issues/333)
* deps: Bump eslint-plugin-react from 7.14.3 to 7.16.0 (#328) ([9a82009](https://github.com/readmeio/api-explorer/commit/9a82009)), closes [#328](https://github.com/readmeio/api-explorer/issues/328)
* deps: Bump nock from 11.3.5 to 11.3.6 (#332) ([7560b04](https://github.com/readmeio/api-explorer/commit/7560b04)), closes [#332](https://github.com/readmeio/api-explorer/issues/332)
* deps: Bump react-dom from 16.8.6 to 16.10.2 (#335) ([c8abc1a](https://github.com/readmeio/api-explorer/commit/c8abc1a)), closes [#335](https://github.com/readmeio/api-explorer/issues/335)
* deps: Bump react-hot-loader from 3.1.3 to 4.12.14 (#327) ([cd9ba47](https://github.com/readmeio/api-explorer/commit/cd9ba47)), closes [#327](https://github.com/readmeio/api-explorer/issues/327)
* deps: Bump react-hot-loader from 4.12.14 to 4.12.15 (#339) ([56263df](https://github.com/readmeio/api-explorer/commit/56263df)), closes [#339](https://github.com/readmeio/api-explorer/issues/339)
* deps: Bump remark-breaks from 1.0.0 to 1.0.3 (#331) ([3c689cd](https://github.com/readmeio/api-explorer/commit/3c689cd)), closes [#331](https://github.com/readmeio/api-explorer/issues/331)
* deps: Bump unified from 8.4.0 to 8.4.1 (#330) ([34c9a83](https://github.com/readmeio/api-explorer/commit/34c9a83)), closes [#330](https://github.com/readmeio/api-explorer/issues/330)
* deps: Bump webpack from 4.41.0 to 4.41.1 (#336) ([eda0843](https://github.com/readmeio/api-explorer/commit/eda0843)), closes [#336](https://github.com/readmeio/api-explorer/issues/336)



## 4.9.0 (2019-10-02)

* v4.9.0 ([a9ae648](https://github.com/readmeio/api-explorer/commit/a9ae648))
* chore: Updating dist files ([a0fa3cb](https://github.com/readmeio/api-explorer/commit/a0fa3cb))
* feat: Upgrade to Webpack 4 (#270) ([27efa37](https://github.com/readmeio/api-explorer/commit/27efa37)), closes [#270](https://github.com/readmeio/api-explorer/issues/270)
* deps: Bump @babel/preset-env from 7.4.4 to 7.6.2 (#323) ([4fb934d](https://github.com/readmeio/api-explorer/commit/4fb934d)), closes [#323](https://github.com/readmeio/api-explorer/issues/323)
* deps: Upgrade ESLint to 6.5.0 (#325) ([81ea246](https://github.com/readmeio/api-explorer/commit/81ea246)), closes [#325](https://github.com/readmeio/api-explorer/issues/325)



## <small>4.8.7 (2019-10-02)</small>

* Added retry logic and test coverage ([2bd1c27](https://github.com/readmeio/api-explorer/commit/2bd1c27))
* added retry package for log reqs ([51b0c14](https://github.com/readmeio/api-explorer/commit/51b0c14))
* adding dist back in ([3751e69](https://github.com/readmeio/api-explorer/commit/3751e69))
* Allows logs to individually refresh on clicking 'try it now' ([0866d0d](https://github.com/readmeio/api-explorer/commit/0866d0d))
* Bump @babel/core from 7.6.0 to 7.6.2 ([ed57abe](https://github.com/readmeio/api-explorer/commit/ed57abe))
* Bump rehype-raw from 3.0.0 to 4.0.1 ([92cb774](https://github.com/readmeio/api-explorer/commit/92cb774))
* Covered edge case where new logs were not populated ([a0fe322](https://github.com/readmeio/api-explorer/commit/a0fe322))
* Modified state updates for cleaner ux, error handling for async-retry edge case ([de09ee4](https://github.com/readmeio/api-explorer/commit/de09ee4))
* module removal + test fixes ([00c339d](https://github.com/readmeio/api-explorer/commit/00c339d))
* prettier ([1190d55](https://github.com/readmeio/api-explorer/commit/1190d55))
* removed invokation ([d157f3b](https://github.com/readmeio/api-explorer/commit/d157f3b))
* removing dist from commit ([b222487](https://github.com/readmeio/api-explorer/commit/b222487))
* Removing react-visibility-sensor as it's no longer used. ([a8e056b](https://github.com/readmeio/api-explorer/commit/a8e056b))
* Reworked function calls for getting logs and updated conditional for retry throws ([86795e0](https://github.com/readmeio/api-explorer/commit/86795e0))
* set state manually to not trigger lifecycle methods ([108b186](https://github.com/readmeio/api-explorer/commit/108b186))
* Simplified the prop passing for the api-logs component ([50c6252](https://github.com/readmeio/api-explorer/commit/50c6252))
* v4.8.7 ([fde4352](https://github.com/readmeio/api-explorer/commit/fde4352))
* chore: Updating dist files ([870eae4](https://github.com/readmeio/api-explorer/commit/870eae4))



## <small>4.8.6 (2019-09-30)</small>

* Add tests for target=_blank in Anchor ([ff37c2c](https://github.com/readmeio/api-explorer/commit/ff37c2c))
* Bump @babel/core from 7.4.4 to 7.6.0 ([62d3e67](https://github.com/readmeio/api-explorer/commit/62d3e67))
* Bump auto-changelog from 1.10.2 to 1.16.1 (#322) ([ed197de](https://github.com/readmeio/api-explorer/commit/ed197de)), closes [#322](https://github.com/readmeio/api-explorer/issues/322)
* Bump codemirror from 5.48.4 to 5.49.0 (#324) ([35a137c](https://github.com/readmeio/api-explorer/commit/35a137c)), closes [#324](https://github.com/readmeio/api-explorer/issues/324)
* Bump enzyme-adapter-react-16 from 1.3.0 to 1.14.0 ([78e087b](https://github.com/readmeio/api-explorer/commit/78e087b))
* Bump eslint-config-prettier from 6.2.0 to 6.3.0 ([b0b3a8e](https://github.com/readmeio/api-explorer/commit/b0b3a8e))
* Bump nock from 10.0.6 to 11.3.5 (#321) ([a40d584](https://github.com/readmeio/api-explorer/commit/a40d584)), closes [#321](https://github.com/readmeio/api-explorer/issues/321)
* Bump react from 16.4.2 to 16.9.0 (#307) ([7af110a](https://github.com/readmeio/api-explorer/commit/7af110a)), closes [#307](https://github.com/readmeio/api-explorer/issues/307)
* Bump unified from 7.0.2 to 8.4.0 ([1758e38](https://github.com/readmeio/api-explorer/commit/1758e38))
* fix anchor args to match tests ([cd5dd11](https://github.com/readmeio/api-explorer/commit/cd5dd11))
* let user set target from a tags ([944c447](https://github.com/readmeio/api-explorer/commit/944c447))
* omg rafe r u 4 real ([bdbda8f](https://github.com/readmeio/api-explorer/commit/bdbda8f))
* Prettier ([ccd1b82](https://github.com/readmeio/api-explorer/commit/ccd1b82))
* Updating dist files. ([525ac2d](https://github.com/readmeio/api-explorer/commit/525ac2d))
* v4.8.6 ([bd6a5fe](https://github.com/readmeio/api-explorer/commit/bd6a5fe))



## <small>4.8.5 (2019-09-17)</small>

* Bump codemirror from 5.48.2 to 5.48.4 (#286) ([ba7b0c1](https://github.com/readmeio/api-explorer/commit/ba7b0c1)), closes [#286](https://github.com/readmeio/api-explorer/issues/286)
* Bump enzyme from 3.9.0 to 3.10.0 (#294) ([de5662f](https://github.com/readmeio/api-explorer/commit/de5662f)), closes [#294](https://github.com/readmeio/api-explorer/issues/294)
* Bump eslint-config-prettier from 4.3.0 to 6.2.0 (#300) ([d8da27f](https://github.com/readmeio/api-explorer/commit/d8da27f)), closes [#300](https://github.com/readmeio/api-explorer/issues/300)
* Bump eslint-plugin-react from 7.13.0 to 7.14.3 (#293) ([2dbd795](https://github.com/readmeio/api-explorer/commit/2dbd795)), closes [#293](https://github.com/readmeio/api-explorer/issues/293)
* Bump gh-pages from 1.1.0 to 2.1.1 (#295) ([5151c9c](https://github.com/readmeio/api-explorer/commit/5151c9c)), closes [#295](https://github.com/readmeio/api-explorer/issues/295)
* Bump js-cookie from 2.1.4 to 2.2.1 (#305) ([5bb56d4](https://github.com/readmeio/api-explorer/commit/5bb56d4)), closes [#305](https://github.com/readmeio/api-explorer/issues/305)
* Bump webpack-merge from 4.1.1 to 4.2.2 (#303) ([2b5042d](https://github.com/readmeio/api-explorer/commit/2b5042d)), closes [#303](https://github.com/readmeio/api-explorer/issues/303)
* Removing some unused dependencies from the API Explorer. (#308) ([a34e37d](https://github.com/readmeio/api-explorer/commit/a34e37d)), closes [#308](https://github.com/readmeio/api-explorer/issues/308)
* Removing the legacy-stuff directory. (#309) ([9395ba1](https://github.com/readmeio/api-explorer/commit/9395ba1)), closes [#309](https://github.com/readmeio/api-explorer/issues/309)
* Stop nesting Markdown response descriptions in a `p` tag. (#311) ([cd30742](https://github.com/readmeio/api-explorer/commit/cd30742)), closes [#311](https://github.com/readmeio/api-explorer/issues/311)
* Updating the dist. ([1956c45](https://github.com/readmeio/api-explorer/commit/1956c45))
* v4.8.5 ([91fd4eb](https://github.com/readmeio/api-explorer/commit/91fd4eb))



## <small>4.8.4 (2019-09-05)</small>

* Updating dist files ([411b374](https://github.com/readmeio/api-explorer/commit/411b374))
* Use icons for the copy button (#299) ([b18514f](https://github.com/readmeio/api-explorer/commit/b18514f)), closes [#299](https://github.com/readmeio/api-explorer/issues/299)
* v4.8.4 ([409c856](https://github.com/readmeio/api-explorer/commit/409c856))



## <small>4.8.3 (2019-09-04)</small>

* Fix logs in the hubs with split reference ([380008d](https://github.com/readmeio/api-explorer/commit/380008d))
* Updating the dist files. ([9ccbd4f](https://github.com/readmeio/api-explorer/commit/9ccbd4f))
* v4.8.3 ([85a6a35](https://github.com/readmeio/api-explorer/commit/85a6a35))



## <small>4.8.2 (2019-08-30)</small>

* [Security] Bump mixin-deep from 1.3.1 to 1.3.2 ([6b6cb65](https://github.com/readmeio/api-explorer/commit/6b6cb65))
* Add href attribute to <a> tags used for switching code tabs (#292) ([49bec3c](https://github.com/readmeio/api-explorer/commit/49bec3c)), closes [#292](https://github.com/readmeio/api-explorer/issues/292)
* Updating dist files. ([b03890b](https://github.com/readmeio/api-explorer/commit/b03890b))
* v4.8.2 ([992468b](https://github.com/readmeio/api-explorer/commit/992468b))



## <small>4.8.1 (2019-08-27)</small>

* [Security] Bump eslint-utils from 1.3.1 to 1.4.2 (#290) ([b8e52be](https://github.com/readmeio/api-explorer/commit/b8e52be)), closes [#290](https://github.com/readmeio/api-explorer/issues/290)
* Adding a circular example that'll fail due to a bug in RJSF. ([f7812f7](https://github.com/readmeio/api-explorer/commit/f7812f7))
* Adding a oneOf example with $refs. Does not currently work in action. ([7469d86](https://github.com/readmeio/api-explorer/commit/7469d86))
* Bump jest from 24.8.0 to 24.9.0 (#289) ([32972a0](https://github.com/readmeio/api-explorer/commit/32972a0)), closes [#289](https://github.com/readmeio/api-explorer/issues/289)
* Bump lerna from 3.14.1 to 3.16.4 (#282) ([8d9cdac](https://github.com/readmeio/api-explorer/commit/8d9cdac)), closes [#282](https://github.com/readmeio/api-explorer/issues/282)
* Bump swagger2openapi from 3.2.13 to 5.3.1 (#272) ([580cdd4](https://github.com/readmeio/api-explorer/commit/580cdd4)), closes [#272](https://github.com/readmeio/api-explorer/issues/272)
* Resolves issues where we're filtering out non-endpoint documents (#279) ([09b10c7](https://github.com/readmeio/api-explorer/commit/09b10c7)), closes [#279](https://github.com/readmeio/api-explorer/issues/279)
* Updating dist files. ([7341a08](https://github.com/readmeio/api-explorer/commit/7341a08))
* v4.8.1 ([e29d35e](https://github.com/readmeio/api-explorer/commit/e29d35e))



## 4.8.0 (2019-08-13)

* Add support for common parameters (#211) ([953e566](https://github.com/readmeio/api-explorer/commit/953e566)), closes [#211](https://github.com/readmeio/api-explorer/issues/211)
* Updating the dist files. ([9bb12c6](https://github.com/readmeio/api-explorer/commit/9bb12c6))
* v4.8.0 ([c876224](https://github.com/readmeio/api-explorer/commit/c876224))



## <small>4.7.2 (2019-08-12)</small>

* [Security] Bump stringstream from 0.0.5 to 0.0.6 (#263) ([802cabd](https://github.com/readmeio/api-explorer/commit/802cabd)), closes [#263](https://github.com/readmeio/api-explorer/issues/263)
* Adding an object without a type example to the `types` example file. ([70909b5](https://github.com/readmeio/api-explorer/commit/70909b5))
* Bump prettier from 1.6.1 to 1.18.2 (#271) ([124e5ac](https://github.com/readmeio/api-explorer/commit/124e5ac)), closes [#271](https://github.com/readmeio/api-explorer/issues/271)
* Bump react-visibility-sensor from 4.1.3 to 5.1.1 (#264) ([fe32493](https://github.com/readmeio/api-explorer/commit/fe32493)), closes [#264](https://github.com/readmeio/api-explorer/issues/264)
* If the explorer is disabled, ArrayField components should be addable but uneditable (#259) ([8e95e2a](https://github.com/readmeio/api-explorer/commit/8e95e2a)), closes [#259](https://github.com/readmeio/api-explorer/issues/259)
* Revert "Bump react-visibility-sensor from 4.1.3 to 5.1.1 (#264)" (#273) ([4accf63](https://github.com/readmeio/api-explorer/commit/4accf63)), closes [#264](https://github.com/readmeio/api-explorer/issues/264) [#273](https://github.com/readmeio/api-explorer/issues/273)
* Updating the dist files. ([b9addfd](https://github.com/readmeio/api-explorer/commit/b9addfd))
* v4.7.2 ([033b602](https://github.com/readmeio/api-explorer/commit/033b602))



## <small>4.7.1 (2019-08-08)</small>

* Updating the api-explorer package-lock ([d4682cf](https://github.com/readmeio/api-explorer/commit/d4682cf))
* Updating the dist files. ([6ad3df7](https://github.com/readmeio/api-explorer/commit/6ad3df7))
* v4.7.1 ([05e6f65](https://github.com/readmeio/api-explorer/commit/05e6f65))



## 4.7.0 (2019-08-08)

* Updating CodeMirror and adding support for a few new languages. (#269) ([d93cbea](https://github.com/readmeio/api-explorer/commit/d93cbea)), closes [#269](https://github.com/readmeio/api-explorer/issues/269)
* Updating the dist files. ([a36e007](https://github.com/readmeio/api-explorer/commit/a36e007))
* v4.7.0 ([ce1dece](https://github.com/readmeio/api-explorer/commit/ce1dece))



## <small>4.6.1 (2019-08-08)</small>

* Added css to allow element remaining inside view ([9f6e5a7](https://github.com/readmeio/api-explorer/commit/9f6e5a7))
* Removing customer API description from example dir ([dfc563a](https://github.com/readmeio/api-explorer/commit/dfc563a))
* Updating the dist files. ([90af8a3](https://github.com/readmeio/api-explorer/commit/90af8a3))
* v4.6.1 ([9e52693](https://github.com/readmeio/api-explorer/commit/9e52693))



## 4.6.0 (2019-08-07)

* [Security] Bump extend from 3.0.1 to 3.0.2 (#254) ([e64fd9e](https://github.com/readmeio/api-explorer/commit/e64fd9e)), closes [#254](https://github.com/readmeio/api-explorer/issues/254)
* [Security] Bump tough-cookie from 2.3.2 to 2.3.4 (#255) ([7ac9e72](https://github.com/readmeio/api-explorer/commit/7ac9e72)), closes [#255](https://github.com/readmeio/api-explorer/issues/255)
* Bump babel-loader from 8.0.0-beta.4 to 8.0.6 (#235) ([4350f92](https://github.com/readmeio/api-explorer/commit/4350f92)), closes [#235](https://github.com/readmeio/api-explorer/issues/235)
* Bump jsinspect from 0.12.6 to 0.12.7 (#256) ([2d37b42](https://github.com/readmeio/api-explorer/commit/2d37b42)), closes [#256](https://github.com/readmeio/api-explorer/issues/256)
* Bump react-dom from 16.4.2 to 16.8.6 (#260) ([a7d47e2](https://github.com/readmeio/api-explorer/commit/a7d47e2)), closes [#260](https://github.com/readmeio/api-explorer/issues/260)
* Bump react-test-renderer from 16.0.0 to 16.8.6 (#261) ([ddb2b3d](https://github.com/readmeio/api-explorer/commit/ddb2b3d)), closes [#261](https://github.com/readmeio/api-explorer/issues/261)
* Bump style-loader from 0.22.0 to 0.23.1 (#257) ([999a13e](https://github.com/readmeio/api-explorer/commit/999a13e)), closes [#257](https://github.com/readmeio/api-explorer/issues/257)
* If we fail to render JSON, fallback to string rendering. (#258) ([0d4dcd5](https://github.com/readmeio/api-explorer/commit/0d4dcd5)), closes [#258](https://github.com/readmeio/api-explorer/issues/258)
* Updating our react-jsonschema-form fork to the latest HEAD. (#252) ([d7bd501](https://github.com/readmeio/api-explorer/commit/d7bd501)), closes [#252](https://github.com/readmeio/api-explorer/issues/252)
* Updating the dist files. ([0b9fd8b](https://github.com/readmeio/api-explorer/commit/0b9fd8b))
* v4.6.0 ([5d8d7af](https://github.com/readmeio/api-explorer/commit/5d8d7af))



## <small>4.5.2 (2019-08-05)</small>

* [Security] Bump debug from 2.6.8 to 2.6.9 (#247) ([5b4b297](https://github.com/readmeio/api-explorer/commit/5b4b297)), closes [#247](https://github.com/readmeio/api-explorer/issues/247)
* [Security] Bump fstream from 1.0.11 to 1.0.12 (#248) ([653f704](https://github.com/readmeio/api-explorer/commit/653f704)), closes [#248](https://github.com/readmeio/api-explorer/issues/248)
* [Security] Bump lodash.template from 4.4.0 to 4.5.0 (#236) ([d4bd4c1](https://github.com/readmeio/api-explorer/commit/d4bd4c1)), closes [#236](https://github.com/readmeio/api-explorer/issues/236)
* [Security] Bump sshpk from 1.13.0 to 1.16.1 (#250) ([d1ca86a](https://github.com/readmeio/api-explorer/commit/d1ca86a)), closes [#250](https://github.com/readmeio/api-explorer/issues/250)
* [Security] Bump tar from 2.2.1 to 2.2.2 (#249) ([d8214ea](https://github.com/readmeio/api-explorer/commit/d8214ea)), closes [#249](https://github.com/readmeio/api-explorer/issues/249)
* Bug fix, test update (#251) ([b248b04](https://github.com/readmeio/api-explorer/commit/b248b04)), closes [#251](https://github.com/readmeio/api-explorer/issues/251)
* Bump acorn from 6.1.1 to 6.2.1 (#240) ([29bba54](https://github.com/readmeio/api-explorer/commit/29bba54)), closes [#240](https://github.com/readmeio/api-explorer/issues/240)
* Bump nock from 10.0.3 to 10.0.6 (#243) ([db7c3eb](https://github.com/readmeio/api-explorer/commit/db7c3eb)), closes [#243](https://github.com/readmeio/api-explorer/issues/243)
* Bump raf from 3.4.0 to 3.4.1 (#244) ([c57ae30](https://github.com/readmeio/api-explorer/commit/c57ae30)), closes [#244](https://github.com/readmeio/api-explorer/issues/244)
* Bump remark-rehype from 3.0.1 to 5.0.0 (#238) ([8242e03](https://github.com/readmeio/api-explorer/commit/8242e03)), closes [#238](https://github.com/readmeio/api-explorer/issues/238)
* Bump whatwg-fetch from 2.0.3 to 3.0.0 (#239) ([0ff227f](https://github.com/readmeio/api-explorer/commit/0ff227f)), closes [#239](https://github.com/readmeio/api-explorer/issues/239)
* Updating dist files. ([d5543ae](https://github.com/readmeio/api-explorer/commit/d5543ae))
* v4.5.2 ([1f6a8ce](https://github.com/readmeio/api-explorer/commit/1f6a8ce))



## <small>4.5.1 (2019-08-05)</small>

* Expanding our support for integer formats to a wider variety. (#245) ([bf9c2ae](https://github.com/readmeio/api-explorer/commit/bf9c2ae)), closes [#245](https://github.com/readmeio/api-explorer/issues/245)
* Running response schema descriptions through the markdown parser. (#246) ([be2442d](https://github.com/readmeio/api-explorer/commit/be2442d)), closes [#246](https://github.com/readmeio/api-explorer/issues/246)
* Updating the dist files. ([bd96b9a](https://github.com/readmeio/api-explorer/commit/bd96b9a))
* v4.5.1 ([e3a70a0](https://github.com/readmeio/api-explorer/commit/e3a70a0))



## 4.5.0 (2019-08-01)

* 🐛 we need to check if swagger.paths exists (#234) ([5926a80](https://github.com/readmeio/api-explorer/commit/5926a80)), closes [#234](https://github.com/readmeio/api-explorer/issues/234)
* Adding support for $ref pointers to additionalProperties (#232) ([3ee2fcc](https://github.com/readmeio/api-explorer/commit/3ee2fcc)), closes [#232](https://github.com/readmeio/api-explorer/issues/232)
* Updating the api-explorer package-lock ([fc0a078](https://github.com/readmeio/api-explorer/commit/fc0a078))
* Updating the dist files. ([f7827b9](https://github.com/readmeio/api-explorer/commit/f7827b9))
* v4.5.0 ([af6ab78](https://github.com/readmeio/api-explorer/commit/af6ab78))



## <small>4.4.4 (2019-07-31)</small>

* 🐛 manual endpoints may not have a URL specified in the OAS spec (#233) ([fb80743](https://github.com/readmeio/api-explorer/commit/fb80743)), closes [#233](https://github.com/readmeio/api-explorer/issues/233)
* Updating the dist files. ([52b5525](https://github.com/readmeio/api-explorer/commit/52b5525))
* v4.4.4 ([eed011f](https://github.com/readmeio/api-explorer/commit/eed011f))



## <small>4.4.3 (2019-07-26)</small>

* Fix style issue when "array of objects" contains another object (#212) ([b744663](https://github.com/readmeio/api-explorer/commit/b744663)), closes [#212](https://github.com/readmeio/api-explorer/issues/212)
* Re-running Prettier on api-explorer. ([3740e8e](https://github.com/readmeio/api-explorer/commit/3740e8e))
* Redesigning the error and loading states in the reference demo (#226) ([fa557e1](https://github.com/readmeio/api-explorer/commit/fa557e1)), closes [#226](https://github.com/readmeio/api-explorer/issues/226)
* Updating the dist files. ([f5c8329](https://github.com/readmeio/api-explorer/commit/f5c8329))
* v4.4.3 ([3f8b8eb](https://github.com/readmeio/api-explorer/commit/3f8b8eb))



## <small>4.4.2 (2019-07-23)</small>

* Add a CSS selector to errors ([00ee07e](https://github.com/readmeio/api-explorer/commit/00ee07e))
* v4.4.2 ([dafcc72](https://github.com/readmeio/api-explorer/commit/dafcc72))



## <small>4.4.1 (2019-07-23)</small>

* Add an option to skip lazy loading completely ([0cb167b](https://github.com/readmeio/api-explorer/commit/0cb167b))
* ESLint, you fickle mistress ([478a6e7](https://github.com/readmeio/api-explorer/commit/478a6e7))
* Updating dist ([34e829f](https://github.com/readmeio/api-explorer/commit/34e829f))
* Updating the changelog. ([a89dd0a](https://github.com/readmeio/api-explorer/commit/a89dd0a))
* v4.4.1 ([9fd15f9](https://github.com/readmeio/api-explorer/commit/9fd15f9))



## 4.4.0 (2019-07-17)

* Cleaning up the changelog a touch. ([64bb99f](https://github.com/readmeio/api-explorer/commit/64bb99f))
* Create cognigytest ([2440d9a](https://github.com/readmeio/api-explorer/commit/2440d9a))
* Rename cognigytest to cognigytest.json ([1a16d69](https://github.com/readmeio/api-explorer/commit/1a16d69))
* Updating styles for multi-responses to match production. (#229) ([e4aa5d8](https://github.com/readmeio/api-explorer/commit/e4aa5d8)), closes [#229](https://github.com/readmeio/api-explorer/issues/229)
* Updating the changelog. ([82c3de4](https://github.com/readmeio/api-explorer/commit/82c3de4))
* Updating the dist files for api-explorer and api-logs. ([9e8fbdc](https://github.com/readmeio/api-explorer/commit/9e8fbdc))
* v4.4.0 ([5f05983](https://github.com/readmeio/api-explorer/commit/5f05983))
* feat: support multiple response types (#208) ([d87cc3d](https://github.com/readmeio/api-explorer/commit/d87cc3d)), closes [#208](https://github.com/readmeio/api-explorer/issues/208)



## <small>4.3.3 (2019-07-08)</small>

* 🐛 we want to run babel through all of the js files to check for IE compatibility (#221) ([eebb71d](https://github.com/readmeio/api-explorer/commit/eebb71d)), closes [#221](https://github.com/readmeio/api-explorer/issues/221)
* Adding support for 426 and 451 HTTP codes. (#227) ([80528e3](https://github.com/readmeio/api-explorer/commit/80528e3)), closes [#227](https://github.com/readmeio/api-explorer/issues/227)
* Updating the changelog. ([b1f8135](https://github.com/readmeio/api-explorer/commit/b1f8135))
* Updating the dist files for api-explorer and api-logs. ([c51de2a](https://github.com/readmeio/api-explorer/commit/c51de2a))
* v4.3.3 ([505e502](https://github.com/readmeio/api-explorer/commit/505e502))



## <small>4.3.2 (2019-06-26)</small>

* ♻️ be more selective about which docs to lazy render ([a04fc03](https://github.com/readmeio/api-explorer/commit/a04fc03))
* ♻️ slugs should be a bit closer to how it looks in production ([017a590](https://github.com/readmeio/api-explorer/commit/017a590))
* ✅ write test scenarios ([e26d64e](https://github.com/readmeio/api-explorer/commit/e26d64e))
* 📦 package-json ([455b7fd](https://github.com/readmeio/api-explorer/commit/455b7fd))
* Add additionalProperties $ref example (doesn't work) ([bdb3a1e](https://github.com/readmeio/api-explorer/commit/bdb3a1e))
* Add test for case when `splitReferenceDocs` is set ([3321675](https://github.com/readmeio/api-explorer/commit/3321675))
* Added some boundary tests to the lazy rendering hash ([2694d04](https://github.com/readmeio/api-explorer/commit/2694d04))
* Adding support for parameters that may have child `$ref` pointers. ([9a6e431](https://github.com/readmeio/api-explorer/commit/9a6e431))
* Prettier ([b138213](https://github.com/readmeio/api-explorer/commit/b138213))
* Update CHANGELOG.md ([4328fcc](https://github.com/readmeio/api-explorer/commit/4328fcc))
* Update markdown hrefs for ReadMe blog > changelog (#223) ([1325d17](https://github.com/readmeio/api-explorer/commit/1325d17)), closes [#223](https://github.com/readmeio/api-explorer/issues/223)
* Updating the dist files for api-explorer and api-logs. ([7d594f7](https://github.com/readmeio/api-explorer/commit/7d594f7))
* v4.3.2 ([17154c4](https://github.com/readmeio/api-explorer/commit/17154c4))



## <small>4.3.1 (2019-06-19)</small>

* ✅ add a test case for this scenario ([0ea9918](https://github.com/readmeio/api-explorer/commit/0ea9918))
* 🐛 removeUndefinedObjects before parsing JSON properties ([2ba0a8d](https://github.com/readmeio/api-explorer/commit/2ba0a8d))
* 📦 package-lock edits ([61116b0](https://github.com/readmeio/api-explorer/commit/61116b0))
* Revert "📦 package-lock edits" ([1fc0c42](https://github.com/readmeio/api-explorer/commit/1fc0c42))
* Update CHANGELOG.md ([d98df6f](https://github.com/readmeio/api-explorer/commit/d98df6f))
* Update dists ([60153b5](https://github.com/readmeio/api-explorer/commit/60153b5))
* v4.3.1 ([2a1449e](https://github.com/readmeio/api-explorer/commit/2a1449e))



## 4.3.0 (2019-05-23)

* Add latest dists ([3e0f121](https://github.com/readmeio/api-explorer/commit/3e0f121))
* Add support for anyOf and oneOf (#217) ([8b0166c](https://github.com/readmeio/api-explorer/commit/8b0166c)), closes [#217](https://github.com/readmeio/api-explorer/issues/217)
* Add support for bearer auth (#216) ([ad75127](https://github.com/readmeio/api-explorer/commit/ad75127)), closes [#216](https://github.com/readmeio/api-explorer/issues/216)
* Do not strip trailing slashes and instead create unique key for path URL (#214) ([5d7d1da](https://github.com/readmeio/api-explorer/commit/5d7d1da)), closes [#214](https://github.com/readmeio/api-explorer/issues/214) [#196](https://github.com/readmeio/api-explorer/issues/196)
* Fix `npm link` (#218) ([8a5b0e1](https://github.com/readmeio/api-explorer/commit/8a5b0e1)), closes [#218](https://github.com/readmeio/api-explorer/issues/218)
* Fix regression introduced in #202 (#219) ([8245a9b](https://github.com/readmeio/api-explorer/commit/8245a9b)), closes [#202](https://github.com/readmeio/api-explorer/issues/202) [#219](https://github.com/readmeio/api-explorer/issues/219)
* Update CHANGELOG.md ([b32a214](https://github.com/readmeio/api-explorer/commit/b32a214))
* Update CHANGELOG.md ([b115042](https://github.com/readmeio/api-explorer/commit/b115042))
* v4.3.0 ([0436764](https://github.com/readmeio/api-explorer/commit/0436764))



## 4.2.0 (2019-04-24)

* add empty `property` key to type 'object' ([5b08541](https://github.com/readmeio/api-explorer/commit/5b08541))
* Add latest dist ([bbaa68c](https://github.com/readmeio/api-explorer/commit/bbaa68c))
* Add missing fixture ([159163f](https://github.com/readmeio/api-explorer/commit/159163f))
* Add object without properties example to types.json ([bfa8135](https://github.com/readmeio/api-explorer/commit/bfa8135))
* Add support for string format: url ([a6ccde0](https://github.com/readmeio/api-explorer/commit/a6ccde0))
* Add test for `EXPLORER_ENABLED` with `type: string, format: url` ([17a51ca](https://github.com/readmeio/api-explorer/commit/17a51ca))
* Add the latest *latest* dist ([0c500f7](https://github.com/readmeio/api-explorer/commit/0c500f7))
* Bump react-jsonschema-form to v1.4.0 ([d5ae5b5](https://github.com/readmeio/api-explorer/commit/d5ae5b5))
* Create baseUrl context and revert prop passing in #176 ([097a5e8](https://github.com/readmeio/api-explorer/commit/097a5e8)), closes [#176](https://github.com/readmeio/api-explorer/issues/176)
* fix current bugs - code location, add test ([befee1b](https://github.com/readmeio/api-explorer/commit/befee1b))
* fix current bugs - code location, add test ([2d35bae](https://github.com/readmeio/api-explorer/commit/2d35bae))
* Fix failing test and add another for the empty <option> state ([9d2e001](https://github.com/readmeio/api-explorer/commit/9d2e001))
* prettier ([0ffa854](https://github.com/readmeio/api-explorer/commit/0ffa854))
* Prettier ([df10ba0](https://github.com/readmeio/api-explorer/commit/df10ba0))
* Prettier ([e53a1eb](https://github.com/readmeio/api-explorer/commit/e53a1eb))
* Remove code that's no longer needed ([61c7377](https://github.com/readmeio/api-explorer/commit/61c7377))
* strip out the string format that we do not support. ([fd8aba3](https://github.com/readmeio/api-explorer/commit/fd8aba3))
* Update CHANGELOG.md ([cf83d74](https://github.com/readmeio/api-explorer/commit/cf83d74))
* Update LICENSE ([825f82d](https://github.com/readmeio/api-explorer/commit/825f82d))
* Update test ([66a0025](https://github.com/readmeio/api-explorer/commit/66a0025))
* v4.2.0 ([2c17755](https://github.com/readmeio/api-explorer/commit/2c17755))



## <small>4.1.1 (2019-04-04)</small>

* Add $ref lookup for params ([f7ac49c](https://github.com/readmeio/api-explorer/commit/f7ac49c))
* Add codemirror swift module ([3283ed3](https://github.com/readmeio/api-explorer/commit/3283ed3))
* Add test (non-working) ([6d7c0f3](https://github.com/readmeio/api-explorer/commit/6d7c0f3))
* Add test for trailing slash handler in Operation constructor ([090750c](https://github.com/readmeio/api-explorer/commit/090750c))
* Fix issue in remove-undefined-objects with `null` that would cause it to throw ([9ef5a20](https://github.com/readmeio/api-explorer/commit/9ef5a20))
* If Accept header is specified in values, it trumps whatever is in the responses ([ea54673](https://github.com/readmeio/api-explorer/commit/ea54673))
* remove only ([01e7227](https://github.com/readmeio/api-explorer/commit/01e7227))
* Strip trailing slash from path ([70345bf](https://github.com/readmeio/api-explorer/commit/70345bf))
* Update changelog ([7963c65](https://github.com/readmeio/api-explorer/commit/7963c65))
* Update index.js ([aa957ad](https://github.com/readmeio/api-explorer/commit/aa957ad))
* v4.1.1 ([bdf893d](https://github.com/readmeio/api-explorer/commit/bdf893d))
* Working test ([ecfd3fa](https://github.com/readmeio/api-explorer/commit/ecfd3fa))



## 4.1.0 (2019-03-04)

* Add latest dist and prettier ([f3782cc](https://github.com/readmeio/api-explorer/commit/f3782cc))
* support json-api content type ([4778161](https://github.com/readmeio/api-explorer/commit/4778161))
* Update changelog ([a6491d4](https://github.com/readmeio/api-explorer/commit/a6491d4))
* v4.1.0 ([a3b9e4d](https://github.com/readmeio/api-explorer/commit/a3b9e4d))



## <small>4.0.1 (2019-03-01)</small>

* Add missing lodash.debounce dependency ([92eb809](https://github.com/readmeio/api-explorer/commit/92eb809))
* Update changelog manually. Urgh we should fix this to be better. ([8fd9b01](https://github.com/readmeio/api-explorer/commit/8fd9b01))
* v4.0.1 ([df8fb5a](https://github.com/readmeio/api-explorer/commit/df8fb5a))



## 4.0.0 (2019-03-01)

* 💄 don't crop text and don't specify arbitrary max-height ([f7cf9a3](https://github.com/readmeio/api-explorer/commit/f7cf9a3))
* Add another comment in Basic about workaround ([aee838a](https://github.com/readmeio/api-explorer/commit/aee838a))
* Add basic auth credentials to Demo app ([b187b1a](https://github.com/readmeio/api-explorer/commit/b187b1a))
* Add dist file ([3552ea7](https://github.com/readmeio/api-explorer/commit/3552ea7))
* Add example swagger file showing different auth types ([335b963](https://github.com/readmeio/api-explorer/commit/335b963))
* Add first pass at setting all required auth in the top level Doc ([ddffc6a](https://github.com/readmeio/api-explorer/commit/ddffc6a))
* Add get-auth helper to uniformly fetch auth based on scheme from the user ([2423725](https://github.com/readmeio/api-explorer/commit/2423725))
* Add input debouncing to improve responsiveness of UI with lots of endpoints ([1ae5a51](https://github.com/readmeio/api-explorer/commit/1ae5a51))
* Add latest built js ([01e035e](https://github.com/readmeio/api-explorer/commit/01e035e))
* Add latest built js ([8f7b2d2](https://github.com/readmeio/api-explorer/commit/8f7b2d2))
* Add latest dist ([ee64070](https://github.com/readmeio/api-explorer/commit/ee64070))
* Add Oas.url() function in preparation for server variables ([c586c45](https://github.com/readmeio/api-explorer/commit/c586c45))
* Add server variables example file ([e1fe1d6](https://github.com/readmeio/api-explorer/commit/e1fe1d6))
* Add some more of the same scheme to auth-types test so you can see the mirroring ([ceb721f](https://github.com/readmeio/api-explorer/commit/ceb721f))
* Add some safety checks in get-auth incase there's no auth ([aea2002](https://github.com/readmeio/api-explorer/commit/aea2002))
* Add support for basic auth from user object ([3744e03](https://github.com/readmeio/api-explorer/commit/3744e03))
* Add support for keys array in server variables ([c1064d5](https://github.com/readmeio/api-explorer/commit/c1064d5))
* Add support for server variables from defaults ([97057bd](https://github.com/readmeio/api-explorer/commit/97057bd))
* Add support for user values in server variables ([ab9c4f5](https://github.com/readmeio/api-explorer/commit/ab9c4f5))
* Add test for case where securitySchemes is empty ([0284c5d](https://github.com/readmeio/api-explorer/commit/0284c5d))
* Codeclimate ([747e0da](https://github.com/readmeio/api-explorer/commit/747e0da))
* Default missing auth schemes from user to empty string ([7937b2a](https://github.com/readmeio/api-explorer/commit/7937b2a))
* Finish off getAuth refactor into SecurityInput ([ee299fd](https://github.com/readmeio/api-explorer/commit/ee299fd))
* Fix authbox and tests ([40f9df8](https://github.com/readmeio/api-explorer/commit/40f9df8))
* Fix doc tests ([fc73c85](https://github.com/readmeio/api-explorer/commit/fc73c85))
* Fix generate-code-snippet tests to use Oas class ([d5a4e55](https://github.com/readmeio/api-explorer/commit/d5a4e55))
* Fix more tests that I broke ([8521284](https://github.com/readmeio/api-explorer/commit/8521284))
* Fix tests and add proptypes ([dcfa354](https://github.com/readmeio/api-explorer/commit/dcfa354))
* Lint ([590897e](https://github.com/readmeio/api-explorer/commit/590897e))
* Lint and fix issue with length of debounced input ([94a2f30](https://github.com/readmeio/api-explorer/commit/94a2f30))
* Linting/prettier/tidy up ([a81dae0](https://github.com/readmeio/api-explorer/commit/a81dae0))
* Make /reference-edit use the baseUrl prop ([7c5b144](https://github.com/readmeio/api-explorer/commit/7c5b144))
* Move last slash removal piece into try..catch ([226c525](https://github.com/readmeio/api-explorer/commit/226c525))
* Move some url modification logic from oas-to-har to Oas.url() ([ae75b22](https://github.com/readmeio/api-explorer/commit/ae75b22))
* Moving some code around for codeclimate ([4d28ff7](https://github.com/readmeio/api-explorer/commit/4d28ff7))
* Prettier ([a159e02](https://github.com/readmeio/api-explorer/commit/a159e02))
* Prettier ([37442fa](https://github.com/readmeio/api-explorer/commit/37442fa))
* Prettier ([a3cee9b](https://github.com/readmeio/api-explorer/commit/a3cee9b))
* Prettier ([6f921ad](https://github.com/readmeio/api-explorer/commit/6f921ad))
* Refactor getAuth to fetch all of the auth values from a given operation ([305bfab](https://github.com/readmeio/api-explorer/commit/305bfab))
* Refactor oas-to-har to use oas.url() function ([885c40d](https://github.com/readmeio/api-explorer/commit/885c40d))
* Refactor oauth2 component to use get-auth ([b4891d9](https://github.com/readmeio/api-explorer/commit/b4891d9))
* Refactor to use a shared auth state at the very top level ([351303a](https://github.com/readmeio/api-explorer/commit/351303a))
* Remove hacky fix and tests for Basic auth change ([8e6ddbd](https://github.com/readmeio/api-explorer/commit/8e6ddbd))
* Rename getAuth to getSingle ([9d83774](https://github.com/readmeio/api-explorer/commit/9d83774))
* Switch usage to remove direct access to oas servers url ([e91c4bb](https://github.com/readmeio/api-explorer/commit/e91c4bb))
* Switch user to go into Oas constructor ([bbf16f0](https://github.com/readmeio/api-explorer/commit/bbf16f0))
* Temp fix tests in AuthBox ([5c4229a](https://github.com/readmeio/api-explorer/commit/5c4229a))
* Update ApiKey auth type to come from jwt user instead of cookie ([9936df8](https://github.com/readmeio/api-explorer/commit/9936df8))
* Update server variables example to put project name into url ([0b09029](https://github.com/readmeio/api-explorer/commit/0b09029))
* v4.0.0 ([49173d6](https://github.com/readmeio/api-explorer/commit/49173d6))
* Wiring up new auth object ([bb52222](https://github.com/readmeio/api-explorer/commit/bb52222))



## 3.1.0 (2019-02-05)

* Add a test for the default selection ([6e57e1a](https://github.com/readmeio/api-explorer/commit/6e57e1a))
* Add latest built js ([d2087f6](https://github.com/readmeio/api-explorer/commit/d2087f6))
* Add support for http/bearer auth ([ae0418f](https://github.com/readmeio/api-explorer/commit/ae0418f))
* Add typescript to syntax highlighter ([0bf0a73](https://github.com/readmeio/api-explorer/commit/0bf0a73))
* Added a test for typescript ([d43b131](https://github.com/readmeio/api-explorer/commit/d43b131))
* Export modes ([255377d](https://github.com/readmeio/api-explorer/commit/255377d))
* Feed baseUrl down into anchor components ([0e44f4c](https://github.com/readmeio/api-explorer/commit/0e44f4c))
* Feed baseUrl to all loop components ([caf4d79](https://github.com/readmeio/api-explorer/commit/caf4d79))
* Fix changelog ([1f3561f](https://github.com/readmeio/api-explorer/commit/1f3561f))
* Fix demo baseUrl ([73aa268](https://github.com/readmeio/api-explorer/commit/73aa268))
* Fix test ([97d4ddb](https://github.com/readmeio/api-explorer/commit/97d4ddb))
* Fix test ([fb94fbd](https://github.com/readmeio/api-explorer/commit/fb94fbd))
* Format using node_module/prettier ([e41b4cb](https://github.com/readmeio/api-explorer/commit/e41b4cb))
* Move modes to seperate file ([4b6ef12](https://github.com/readmeio/api-explorer/commit/4b6ef12))
* Only pass down baseUrl to Anchor ([3d34865](https://github.com/readmeio/api-explorer/commit/3d34865))
* Package lock updates ([82189c2](https://github.com/readmeio/api-explorer/commit/82189c2))
* Pass in flags ([088a036](https://github.com/readmeio/api-explorer/commit/088a036))
* Prettier ([4ffc0e1](https://github.com/readmeio/api-explorer/commit/4ffc0e1))
* Prettier ([b05e07e](https://github.com/readmeio/api-explorer/commit/b05e07e))
* Remove unneeded node_modules/.bin from npm script ([4067992](https://github.com/readmeio/api-explorer/commit/4067992))
* Select the first if it cannot find a selected example ([77a2d91](https://github.com/readmeio/api-explorer/commit/77a2d91))
* Strip out trailing slash in baseUrl ([a337b62](https://github.com/readmeio/api-explorer/commit/a337b62))
* Switch codemirror to only export 1 function ([ad18549](https://github.com/readmeio/api-explorer/commit/ad18549))
* Tidy up Anchor component ([7581624](https://github.com/readmeio/api-explorer/commit/7581624))
* Update test ([968f179](https://github.com/readmeio/api-explorer/commit/968f179))
* v3.1.0 ([65d8e7b](https://github.com/readmeio/api-explorer/commit/65d8e7b))



## 3.0.0 (2018-12-21)

* Add latest built files ([35f3dd7](https://github.com/readmeio/api-explorer/commit/35f3dd7))
* Add some more tests for the API urls that get called during ApiLogs mount ([eafbc2a](https://github.com/readmeio/api-explorer/commit/eafbc2a))
* Fix key error on <option> ([18eeb41](https://github.com/readmeio/api-explorer/commit/18eeb41))
* Prettier ([824bcc1](https://github.com/readmeio/api-explorer/commit/824bcc1))
* Prettier ([6ad5040](https://github.com/readmeio/api-explorer/commit/6ad5040))
* Remove TODOs ([786a244](https://github.com/readmeio/api-explorer/commit/786a244))
* Remove unneeded props into <ApiLogs> component ([e071f3d](https://github.com/readmeio/api-explorer/commit/e071f3d))
* Replace url construction with passing in a query object into <ApiLogs> component ([fede8ad](https://github.com/readmeio/api-explorer/commit/fede8ad))
* Update editorconfig to catch jsx files ([4d8ab96](https://github.com/readmeio/api-explorer/commit/4d8ab96))
* Update usage of <ApiLogs> component in Doc ([2d860a0](https://github.com/readmeio/api-explorer/commit/2d860a0))
* v3.0.0 ([379d14b](https://github.com/readmeio/api-explorer/commit/379d14b))



## <small>2.7.3 (2018-12-20)</small>

* Add latest dist file ([417727a](https://github.com/readmeio/api-explorer/commit/417727a))
* v2.7.3 ([28c41dc](https://github.com/readmeio/api-explorer/commit/28c41dc))



## <small>2.7.2 (2018-12-20)</small>

* Add some tests and fix regression in code to remove undefined objects ([863d763](https://github.com/readmeio/api-explorer/commit/863d763))
* Adding auto-changelog generation ([8d40227](https://github.com/readmeio/api-explorer/commit/8d40227))
* Move remove-undefined-objects to a new function ([61c0af0](https://github.com/readmeio/api-explorer/commit/61c0af0))
* Removing changelogs. Still working it out ([75cc899](https://github.com/readmeio/api-explorer/commit/75cc899))
* v2.7.2 ([5c1a811](https://github.com/readmeio/api-explorer/commit/5c1a811))



## <small>2.7.1 (2018-12-19)</small>

* Add "string" as parameter format ([b1b5c34](https://github.com/readmeio/api-explorer/commit/b1b5c34))
* Add additionalProperties example to types and a standalone example showing different values ([e70caba](https://github.com/readmeio/api-explorer/commit/e70caba))
* Add latest dist ([655591a](https://github.com/readmeio/api-explorer/commit/655591a))
* Add support for $ref lookups in parameters array ([3d4a79e](https://github.com/readmeio/api-explorer/commit/3d4a79e)), closes [/github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.0.md#fixed-fields-6](https://github.com//github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.0.md/issues/fixed-fields-6)
* Add support for $ref lookups in ResponseSchema ([c150cca](https://github.com/readmeio/api-explorer/commit/c150cca))
* v2.7.1 ([943ac10](https://github.com/readmeio/api-explorer/commit/943ac10))



## 2.7.0 (2018-12-13)

* Add default value example to types swagger file ([70a2ac0](https://github.com/readmeio/api-explorer/commit/70a2ac0))
* Add latest dist file ([1d66e3c](https://github.com/readmeio/api-explorer/commit/1d66e3c))
* Fix issue where default values wouldn't be saved into the formData until edited ([7487581](https://github.com/readmeio/api-explorer/commit/7487581))
* Fix problem where nested objects would appear empty ([0b760c3](https://github.com/readmeio/api-explorer/commit/0b760c3)), closes [#179](https://github.com/readmeio/api-explorer/issues/179)
* Prettier ([c6b952f](https://github.com/readmeio/api-explorer/commit/c6b952f))
* v2.7.0 ([d4a4d97](https://github.com/readmeio/api-explorer/commit/d4a4d97))



## 2.6.0 (2018-12-10)

* Add sample responses to stripe style layout ([a06db4a](https://github.com/readmeio/api-explorer/commit/a06db4a))
* Cleanup classsNames ([8b30ab2](https://github.com/readmeio/api-explorer/commit/8b30ab2))
* Fix test and prettier ([52042e7](https://github.com/readmeio/api-explorer/commit/52042e7))
* Update dist ([af81432](https://github.com/readmeio/api-explorer/commit/af81432))
* v2.6.0 ([470c84d](https://github.com/readmeio/api-explorer/commit/470c84d))



## 2.5.0 (2018-12-05)

* Add latest dsit ([ae31787](https://github.com/readmeio/api-explorer/commit/ae31787))
* fix test ([203f6ec](https://github.com/readmeio/api-explorer/commit/203f6ec))
* Link to /reference-links ([dbaf602](https://github.com/readmeio/api-explorer/commit/dbaf602))
* v2.5.0 ([b25a6fb](https://github.com/readmeio/api-explorer/commit/b25a6fb))



## 2.4.0 (2018-11-30)

* Add dedicated example swagger file to show markdown in excerpts ([b39336f](https://github.com/readmeio/api-explorer/commit/b39336f))
* Add latest dist file ([da52e20](https://github.com/readmeio/api-explorer/commit/da52e20))
* Add tests and tidy up ([3989376](https://github.com/readmeio/api-explorer/commit/3989376))
* fix current bugs for markdown in excerpt ([bc53cd0](https://github.com/readmeio/api-explorer/commit/bc53cd0))
* fix response-schema description ([ff9f2d8](https://github.com/readmeio/api-explorer/commit/ff9f2d8))
* Only do waypoint if rendering all reference pages ([6249385](https://github.com/readmeio/api-explorer/commit/6249385))
* Refactor to simplify markdown parsing and use unified directly ([c053ee6](https://github.com/readmeio/api-explorer/commit/c053ee6))
* splitPages -> splitReferenceDocs ([870dc56](https://github.com/readmeio/api-explorer/commit/870dc56))
* update rehype-react to fix bug with styles inside table tag ([5ce5e40](https://github.com/readmeio/api-explorer/commit/5ce5e40))
* v2.4.0 ([f1d239b](https://github.com/readmeio/api-explorer/commit/f1d239b))
* feat: implement markdown/html in excerpt(#161) ([aee9d82](https://github.com/readmeio/api-explorer/commit/aee9d82)), closes [#161](https://github.com/readmeio/api-explorer/issues/161)



## 2.3.0 (2018-11-07)

* add an example schema to swagger-files/response-schemas.json ([2b65637](https://github.com/readmeio/api-explorer/commit/2b65637))
* Add latest dist file ([7270dc6](https://github.com/readmeio/api-explorer/commit/7270dc6))
* Add latest dist file and package-lock updates ([b3b9a42](https://github.com/readmeio/api-explorer/commit/b3b9a42))
* Add response schemas example file which encapsulates the requirements documented in: #156 ([6571350](https://github.com/readmeio/api-explorer/commit/6571350)), closes [#156](https://github.com/readmeio/api-explorer/issues/156)
* Add test for markdown in description ([88b2f2f](https://github.com/readmeio/api-explorer/commit/88b2f2f))
* add tests, response type title ([a861e1e](https://github.com/readmeio/api-explorer/commit/a861e1e))
* add top level arrays for $ref, arrays of primitive values ([fb17e61](https://github.com/readmeio/api-explorer/commit/fb17e61))
* Added a recursive ref lookup example to show response schemas ([ebb7461](https://github.com/readmeio/api-explorer/commit/ebb7461))
* Bump version of swagger2openapi ([bdf5378](https://github.com/readmeio/api-explorer/commit/bdf5378))
* Fix "string is undefined" error when there's a missing type ([21cb77e](https://github.com/readmeio/api-explorer/commit/21cb77e))
* Fix issue with page refreshing on auth box open ([24d003d](https://github.com/readmeio/api-explorer/commit/24d003d))
* fix linting errors, add component for better testing, fix current bugs, implement $ref lookups for s ([b02c845](https://github.com/readmeio/api-explorer/commit/b02c845))
* fix top level array of objects bug, refactoring ([162d8bf](https://github.com/readmeio/api-explorer/commit/162d8bf))
* implement new design, move schema title to schemaBody component, add tests ([7258a8a](https://github.com/readmeio/api-explorer/commit/7258a8a))
* Make sure json files use editorconfig ([7637a41](https://github.com/readmeio/api-explorer/commit/7637a41))
* Prettier fix ([cca300c](https://github.com/readmeio/api-explorer/commit/cca300c))
* Simplify how we fetch the schema. Just use the first content type ([0a01462](https://github.com/readmeio/api-explorer/commit/0a01462))
* Simplify some tests ([392b681](https://github.com/readmeio/api-explorer/commit/392b681))
* tentative fix for text cutoff ([47409f8](https://github.com/readmeio/api-explorer/commit/47409f8))
* Use the markdown module from npm ([d7c1ad5](https://github.com/readmeio/api-explorer/commit/d7c1ad5))
* v2.3.0 ([f87fb13](https://github.com/readmeio/api-explorer/commit/f87fb13))
* Whitespace in css ([7f8812c](https://github.com/readmeio/api-explorer/commit/7f8812c))
* feat: initial implementation ([bbb5a12](https://github.com/readmeio/api-explorer/commit/bbb5a12))



## <small>2.2.11 (2018-10-23)</small>

* Add better support for when the oas file is missing servers ([912f9c5](https://github.com/readmeio/api-explorer/commit/912f9c5))
* Add example oas file to demonstrate issue ([fdcbd7b](https://github.com/readmeio/api-explorer/commit/fdcbd7b))
* Add latest dist file ([f8a652c](https://github.com/readmeio/api-explorer/commit/f8a652c))
* Add markdown to code climate coverage calls ([3bacabe](https://github.com/readmeio/api-explorer/commit/3bacabe))
* Attempt to fix build using https://github.com/lerna/lerna/blob/2d2ab8d32c6916ae3f02e46832145de8514ee ([42e2ccb](https://github.com/readmeio/api-explorer/commit/42e2ccb))
* Attempt to fix CI timeouts ([0da2e08](https://github.com/readmeio/api-explorer/commit/0da2e08))
* Attempting to fix test timeouts on CI ([42ad54b](https://github.com/readmeio/api-explorer/commit/42ad54b))
* Build on top of #163 to add support for falsy query and header values as well ([afbf934](https://github.com/readmeio/api-explorer/commit/afbf934)), closes [#163](https://github.com/readmeio/api-explorer/issues/163)
* Fix https://github.com/readmeio/api-explorer/issues/157 ([16d404f](https://github.com/readmeio/api-explorer/commit/16d404f))
* Prettier ([fde50b3](https://github.com/readmeio/api-explorer/commit/fde50b3))
* Update package-lock after version bump ([0dd486a](https://github.com/readmeio/api-explorer/commit/0dd486a))
* v2.2.11 ([f071e0f](https://github.com/readmeio/api-explorer/commit/f071e0f))
* fix: allow to pass non-undefined values(#149) ([b70fb90](https://github.com/readmeio/api-explorer/commit/b70fb90)), closes [#149](https://github.com/readmeio/api-explorer/issues/149)



## <small>2.2.10 (2018-10-22)</small>

* Should be `id` instead of `group` ([57b1194](https://github.com/readmeio/api-explorer/commit/57b1194))
* update dist for api-logs ([b0d1a39](https://github.com/readmeio/api-explorer/commit/b0d1a39))
* v2.2.10 ([9848d05](https://github.com/readmeio/api-explorer/commit/9848d05))



## <small>2.2.9 (2018-10-19)</small>

* group -> project ([7743023](https://github.com/readmeio/api-explorer/commit/7743023))
* Some css tweaks to fit maddie's designs ([af8fd4e](https://github.com/readmeio/api-explorer/commit/af8fd4e))
* Try fixing circle memory issues ([7162c45](https://github.com/readmeio/api-explorer/commit/7162c45))
* Update dist ([0ceade8](https://github.com/readmeio/api-explorer/commit/0ceade8))
* v2.2.9 ([0bb7ba4](https://github.com/readmeio/api-explorer/commit/0bb7ba4))
* fix: TypeError: e.children[0].toLowerCase in Heading.jsx (#159) ([45c36be](https://github.com/readmeio/api-explorer/commit/45c36be)), closes [#159](https://github.com/readmeio/api-explorer/issues/159)



## <small>2.2.8 (2018-10-04)</small>

* Change from 'Language' to 'User Agent' ([c74fd5f](https://github.com/readmeio/api-explorer/commit/c74fd5f))
* v2.2.8 ([d2df77e](https://github.com/readmeio/api-explorer/commit/d2df77e))



## <small>2.2.7 (2018-10-04)</small>

* Bug fixes, add group in "View More', add class emitter for Logs ([44ca0f1](https://github.com/readmeio/api-explorer/commit/44ca0f1))
* v2.2.7 ([5d046a6](https://github.com/readmeio/api-explorer/commit/5d046a6))



## <small>2.2.6 (2018-10-04)</small>

* Update dist ([6b469ec](https://github.com/readmeio/api-explorer/commit/6b469ec))
* Use target blank for opening View More button ([19eef01](https://github.com/readmeio/api-explorer/commit/19eef01))
* v2.2.6 ([13948a0](https://github.com/readmeio/api-explorer/commit/13948a0))



## <small>2.2.5 (2018-10-03)</small>

* Contain api-logs css and move it to another package ([2a8c617](https://github.com/readmeio/api-explorer/commit/2a8c617))
* v2.2.5 ([eb53d8e](https://github.com/readmeio/api-explorer/commit/eb53d8e))



## <small>2.2.4 (2018-10-02)</small>

* Add Api Logs to column view ([e369ffc](https://github.com/readmeio/api-explorer/commit/e369ffc))
* Rebuild dist/index.js ([86acd0b](https://github.com/readmeio/api-explorer/commit/86acd0b))
* v2.2.4 ([3ad36f9](https://github.com/readmeio/api-explorer/commit/3ad36f9))



## <small>2.2.3 (2018-10-02)</small>

* Add webpack builder for api-logs ([955089f](https://github.com/readmeio/api-explorer/commit/955089f))
* Update build rules and configuration ([bdc885a](https://github.com/readmeio/api-explorer/commit/bdc885a))
* v2.2.3 ([2958a6b](https://github.com/readmeio/api-explorer/commit/2958a6b))



## <small>2.2.2 (2018-10-01)</small>

* Add main in package.json ([2a28c67](https://github.com/readmeio/api-explorer/commit/2a28c67))
* v2.2.2 ([612f802](https://github.com/readmeio/api-explorer/commit/612f802))



## <small>2.2.1 (2018-10-01)</small>

* Add CNAME to example folder ([e960208](https://github.com/readmeio/api-explorer/commit/e960208))
* Add test for open logs ([67a5384](https://github.com/readmeio/api-explorer/commit/67a5384))
* CSS for no-data state ([a520294](https://github.com/readmeio/api-explorer/commit/a520294))
* Do not show logs by default on Demo app ([5782442](https://github.com/readmeio/api-explorer/commit/5782442))
* Implement `modules.logs` as `enableLogs` prop ([ea7cd5b](https://github.com/readmeio/api-explorer/commit/ea7cd5b))
* Implement going to individual log items ([db8cc6a](https://github.com/readmeio/api-explorer/commit/db8cc6a))
* Implement no-data state ([7b1de2a](https://github.com/readmeio/api-explorer/commit/7b1de2a))
* Make sure we're using original src files in Demo app ([8442a06](https://github.com/readmeio/api-explorer/commit/8442a06))
* Reverse `enableLogs` ([a0bbb7e](https://github.com/readmeio/api-explorer/commit/a0bbb7e))
* Update version of test openapi files ([204e784](https://github.com/readmeio/api-explorer/commit/204e784))
* Use the dist/ version of the api-explorer ([8e731c4](https://github.com/readmeio/api-explorer/commit/8e731c4))
* v2.2.1 ([becb987](https://github.com/readmeio/api-explorer/commit/becb987))



## 2.2.0 (2018-09-27)

* 4 spaces to 2 spaces ([de7b3ac](https://github.com/readmeio/api-explorer/commit/de7b3ac))
* Add a way to test the Demo app without logs ([7bfdfb8](https://github.com/readmeio/api-explorer/commit/7bfdfb8))
* Add Api-logs into package.json ([f43fcb8](https://github.com/readmeio/api-explorer/commit/f43fcb8))
* Add baseUrl to test ([c83460d](https://github.com/readmeio/api-explorer/commit/c83460d))
* Add error handling to specification fetcher ([26c3d3a](https://github.com/readmeio/api-explorer/commit/26c3d3a))
* Add first pass at preview site ([7f248f5](https://github.com/readmeio/api-explorer/commit/7f248f5))
* Add latest built js ([cf3b73c](https://github.com/readmeio/api-explorer/commit/cf3b73c))
* Add latest built js ([c0a6155](https://github.com/readmeio/api-explorer/commit/c0a6155))
* Add new bundles to gitignore ([918e32a](https://github.com/readmeio/api-explorer/commit/918e32a))
* Add prettier ([fdd95f5](https://github.com/readmeio/api-explorer/commit/fdd95f5))
* Add prettierignore to api-logs ([def51ba](https://github.com/readmeio/api-explorer/commit/def51ba))
* Add random _id to each log to remove duplicate key error ([95d64d9](https://github.com/readmeio/api-explorer/commit/95d64d9))
* Add requestmodel fixture for example ([d9706c6](https://github.com/readmeio/api-explorer/commit/d9706c6))
* Add very basic sidebar implementation ([3bc0684](https://github.com/readmeio/api-explorer/commit/3bc0684))
* Adding position:sticky to sidebar ([1771363](https://github.com/readmeio/api-explorer/commit/1771363))
* Bump lerna to 3.4.0 ([88e359a](https://github.com/readmeio/api-explorer/commit/88e359a))
* First pass at API logs ([028d651](https://github.com/readmeio/api-explorer/commit/028d651))
* Fix build.sh for preview ([6aa8e4a](https://github.com/readmeio/api-explorer/commit/6aa8e4a))
* Implement Api Logs in demo ([b696cc3](https://github.com/readmeio/api-explorer/commit/b696cc3))
* Implement baseUrl ([6df73c7](https://github.com/readmeio/api-explorer/commit/6df73c7))
* Lint ([a25d9d5](https://github.com/readmeio/api-explorer/commit/a25d9d5))
* Lint ([c67849f](https://github.com/readmeio/api-explorer/commit/c67849f))
* Lint/prettier ([75012bf](https://github.com/readmeio/api-explorer/commit/75012bf))
* Output version from swagger file ([ec0f513](https://github.com/readmeio/api-explorer/commit/ec0f513))
* Pass Logs class instead of apilogs flag ([50300ee](https://github.com/readmeio/api-explorer/commit/50300ee))
* Prettier all files, just incase we add more ([5463e60](https://github.com/readmeio/api-explorer/commit/5463e60))
* Refactor similar parts of Preview/Demo into HoC ([b1dce52](https://github.com/readmeio/api-explorer/commit/b1dce52))
* Remove .travis.yml and update circleci/config.yml ([e23cdc9](https://github.com/readmeio/api-explorer/commit/e23cdc9))
* Remove api-logs from api-explorer dependencies ([b3db944](https://github.com/readmeio/api-explorer/commit/b3db944))
* Remove js-cookie and delegate cookie work to the root of api-explorer ([16964a0](https://github.com/readmeio/api-explorer/commit/16964a0))
* Remove Oas from api-logs ([6af0346](https://github.com/readmeio/api-explorer/commit/6af0346))
* Remove package-lock.json residue ([2a4353d](https://github.com/readmeio/api-explorer/commit/2a4353d))
* Remove text alignment in tables ([8450d28](https://github.com/readmeio/api-explorer/commit/8450d28))
* Remove useragent and add isomorphic-fetch in package.json ([384c7ce](https://github.com/readmeio/api-explorer/commit/384c7ce))
* Removing cookie dependency from Demo app and using `variables.user` instead ([38c574f](https://github.com/readmeio/api-explorer/commit/38c574f))
* Removing some more angularisms ([af5e511](https://github.com/readmeio/api-explorer/commit/af5e511))
* Removing webpack `node` option now that we've removed useragent ([61d6ab0](https://github.com/readmeio/api-explorer/commit/61d6ab0))
* Rename /preview -> /reference ([b9c16c6](https://github.com/readmeio/api-explorer/commit/b9c16c6))
* Simulate some loading time to show loading status ([24d4f42](https://github.com/readmeio/api-explorer/commit/24d4f42))
* Suggested edits ([4cf36d3](https://github.com/readmeio/api-explorer/commit/4cf36d3))
* Tidy up and remove unneeded stuff ([d647486](https://github.com/readmeio/api-explorer/commit/d647486))
* Update coverage parts count ([8651761](https://github.com/readmeio/api-explorer/commit/8651761))
* Update table styling ([cdb34ff](https://github.com/readmeio/api-explorer/commit/cdb34ff))
* Use path for doc title instead of tag ([ff71839](https://github.com/readmeio/api-explorer/commit/ff71839))
* v2.2.0 ([8912391](https://github.com/readmeio/api-explorer/commit/8912391))



## 2.1.0 (2018-09-13)

* Add latest built file ([978fcde](https://github.com/readmeio/api-explorer/commit/978fcde))
* Add support for x-headers extension ([128599d](https://github.com/readmeio/api-explorer/commit/128599d))
* Make `readOnly` properties hidden in the form ([9a6c725](https://github.com/readmeio/api-explorer/commit/9a6c725)), closes [/github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.0.md#fixed-fields-20](https://github.com//github.com/OAI/OpenAPI-Specification/blob/master/versions/3.0.0.md/issues/fixed-fields-20)
* Prettier ([97beda5](https://github.com/readmeio/api-explorer/commit/97beda5))
* Prettier ([9ea564a](https://github.com/readmeio/api-explorer/commit/9ea564a))
* v2.1.0 ([94c3984](https://github.com/readmeio/api-explorer/commit/94c3984))



## <small>2.0.1 (2018-09-11)</small>

* Fix issue with invalid json responses breaking react-json-viewer ([ff8d563](https://github.com/readmeio/api-explorer/commit/ff8d563))
* v2.0.1 ([09bee48](https://github.com/readmeio/api-explorer/commit/09bee48))



## 2.0.0 (2018-09-10)

* Add latest built js ([59f6b26](https://github.com/readmeio/api-explorer/commit/59f6b26))
* Change flags.stripe to appearance.referenceLayout ([bb86818](https://github.com/readmeio/api-explorer/commit/bb86818))
* Change namespacing for flags.stripe ([79746d6](https://github.com/readmeio/api-explorer/commit/79746d6))
* Collapsible JSON viewer for example code ([c890d8b](https://github.com/readmeio/api-explorer/commit/c890d8b))
* Few little tidy ups before merging in ([a816be5](https://github.com/readmeio/api-explorer/commit/a816be5))
* Fix copy code with jwt variables ([a36ecd7](https://github.com/readmeio/api-explorer/commit/a36ecd7))
* Fix the demo ([b078a00](https://github.com/readmeio/api-explorer/commit/b078a00))
* Increasing `collapsed` prop to 2 ([8c8bb22](https://github.com/readmeio/api-explorer/commit/8c8bb22))
* Initial implementation for fixing selected code samples ([21ea699](https://github.com/readmeio/api-explorer/commit/21ea699))
* Make row layout the default ([5ea9cf4](https://github.com/readmeio/api-explorer/commit/5ea9cf4))
* v2.0.0 ([7a1d429](https://github.com/readmeio/api-explorer/commit/7a1d429))



## 1.0.0 (2018-09-07)

* Prettier ([e56872d](https://github.com/readmeio/api-explorer/commit/e56872d))
* v1.0.0 ([b514947](https://github.com/readmeio/api-explorer/commit/b514947))



## 1.0.0-1 (2018-09-06)

* Try fetching the apiKey from both `props.variables.user` OR user_data cookie ([eaec463](https://github.com/readmeio/api-explorer/commit/eaec463))
* v1.0.0-1 ([e626f87](https://github.com/readmeio/api-explorer/commit/e626f87))



## 1.0.0-0 (2018-09-05)

* Add an error boundary around Endpoint rendering ([ef8373b](https://github.com/readmeio/api-explorer/commit/ef8373b))
* Add an error boundary around the top level as well ([f6a00cc](https://github.com/readmeio/api-explorer/commit/f6a00cc))
* Add app selection when the variable changes ([79337d5](https://github.com/readmeio/api-explorer/commit/79337d5))
* Add auth dropdown and default value rendering ([f1fc370](https://github.com/readmeio/api-explorer/commit/f1fc370))
* Add basically empty @react/variable package ([0f85b3d](https://github.com/readmeio/api-explorer/commit/0f85b3d))
* Add date and date-time string formats to types.json ([319ae85](https://github.com/readmeio/api-explorer/commit/319ae85))
* Add dedicated swagger file to test endpoint error boundary ([5c46a0e](https://github.com/readmeio/api-explorer/commit/5c46a0e))
* Add empty @readme/markdown package ([010f10d](https://github.com/readmeio/api-explorer/commit/010f10d))
* Add fix for URLs that do not contain a protocol ([188338a](https://github.com/readmeio/api-explorer/commit/188338a))
* Add glossaryitem tests and update snapshots ([76dc904](https://github.com/readmeio/api-explorer/commit/76dc904))
* Add latest built js ([47605a0](https://github.com/readmeio/api-explorer/commit/47605a0))
* Add latest built js ([3147975](https://github.com/readmeio/api-explorer/commit/3147975))
* Add latest built js ([8d98ce0](https://github.com/readmeio/api-explorer/commit/8d98ce0))
* Add latest readme css and added docs for how to do this to the readme ([1d91de0](https://github.com/readmeio/api-explorer/commit/1d91de0))
* Add readme-glossary-item to be rendered by react ([e4ecf84](https://github.com/readmeio/api-explorer/commit/e4ecf84))
* Add slightly better styling to dropdown ([3264da2](https://github.com/readmeio/api-explorer/commit/3264da2))
* Add some example jwt variables to create-docs ([9876b84](https://github.com/readmeio/api-explorer/commit/9876b84))
* Add some more comments ([26f0fff](https://github.com/readmeio/api-explorer/commit/26f0fff))
* Add sourcemaps to demo app ([aa5f450](https://github.com/readmeio/api-explorer/commit/aa5f450))
* Add support for code blocks ([43c5482](https://github.com/readmeio/api-explorer/commit/43c5482))
* Add support for gemojis ([1f65b03](https://github.com/readmeio/api-explorer/commit/1f65b03))
* Add support for glossary and escaped variables to the variable parser ([9d6b95e](https://github.com/readmeio/api-explorer/commit/9d6b95e))
* Add very basic implementation of Variable component ([625a7bf](https://github.com/readmeio/api-explorer/commit/625a7bf))
* Break up markdown tests into separate assertions ([c281cb6](https://github.com/readmeio/api-explorer/commit/c281cb6))
* Bump react to latest ([ca99517](https://github.com/readmeio/api-explorer/commit/ca99517))
* Commit built file ([4b1fec9](https://github.com/readmeio/api-explorer/commit/4b1fec9))
* Exclude all test files from codeclimate ([23176d8](https://github.com/readmeio/api-explorer/commit/23176d8))
* Fix auto generated code samples ([d5df1db](https://github.com/readmeio/api-explorer/commit/d5df1db))
* Fix checklist snapshot ([6a9a042](https://github.com/readmeio/api-explorer/commit/6a9a042))
* Fix copy code for jwt variables in code blocks ([82c2071](https://github.com/readmeio/api-explorer/commit/82c2071))
* Fix https://github.com/readmeio/api-explorer/issues/135 ([59cb085](https://github.com/readmeio/api-explorer/commit/59cb085))
* Fix images ([bb8fc4a](https://github.com/readmeio/api-explorer/commit/bb8fc4a))
* Fix textarea test ([edb69d4](https://github.com/readmeio/api-explorer/commit/edb69d4))
* Fix up styling of error boundaries for use within ReadMe ([4657431](https://github.com/readmeio/api-explorer/commit/4657431))
* Fix up variable not hiding when rendered in code block ([acf255f](https://github.com/readmeio/api-explorer/commit/acf255f))
* Fix variable name ([8dd4f6e](https://github.com/readmeio/api-explorer/commit/8dd4f6e))
* Get markdown tests passing ([5219d9d](https://github.com/readmeio/api-explorer/commit/5219d9d))
* Get npm test working on markdown ([edd3b41](https://github.com/readmeio/api-explorer/commit/edd3b41))
* Get syntax-highlighter tests passing ([cf0dd94](https://github.com/readmeio/api-explorer/commit/cf0dd94))
* Get tests passing in @readme/variable ([5c9a56f](https://github.com/readmeio/api-explorer/commit/5c9a56f))
* Get tests working ([b3434f3](https://github.com/readmeio/api-explorer/commit/b3434f3))
* Get the tests running, but still one failure ([de4b4f6](https://github.com/readmeio/api-explorer/commit/de4b4f6))
* I could not find an amazing popover library, so i went with a simpler solution ([8f1307c](https://github.com/readmeio/api-explorer/commit/8f1307c))
* Lint ([4b5c0f8](https://github.com/readmeio/api-explorer/commit/4b5c0f8))
* Lint ([ea24960](https://github.com/readmeio/api-explorer/commit/ea24960))
* Lint, tidy up and added some propTypes ([137a569](https://github.com/readmeio/api-explorer/commit/137a569))
* Linting and updating tests ([04f1e63](https://github.com/readmeio/api-explorer/commit/04f1e63))
* Make `correctnewlines` flag work ([75e0444](https://github.com/readmeio/api-explorer/commit/75e0444))
* Make <a> tags work ([1cb8506](https://github.com/readmeio/api-explorer/commit/1cb8506))
* Make headings work ([6c42610](https://github.com/readmeio/api-explorer/commit/6c42610))
* Make markdown tables work as before ([ba238bb](https://github.com/readmeio/api-explorer/commit/ba238bb))
* Make sure images are working ([76d58b6](https://github.com/readmeio/api-explorer/commit/76d58b6))
* Make sure jest is run with coverage ([429b146](https://github.com/readmeio/api-explorer/commit/429b146))
* Make sure regular lists and check list items are working ([a6d7db0](https://github.com/readmeio/api-explorer/commit/a6d7db0))
* Make tests work in api-explorer ([41f40da](https://github.com/readmeio/api-explorer/commit/41f40da))
* Make webpack work again ([ea26ef3](https://github.com/readmeio/api-explorer/commit/ea26ef3))
* Mount instead of shallow render ([d7625d8](https://github.com/readmeio/api-explorer/commit/d7625d8))
* Move all markdown related stuff from api-explorer to @readme/markdown ([552a71e](https://github.com/readmeio/api-explorer/commit/552a71e))
* Move babel-jest-test to lib ([63eac06](https://github.com/readmeio/api-explorer/commit/63eac06))
* Pass down glossary terms via context ([c24b67d](https://github.com/readmeio/api-explorer/commit/c24b67d))
* Pass down variables from top-level via React Contexts https://reactjs.org/docs/context.html ([fee1a89](https://github.com/readmeio/api-explorer/commit/fee1a89))
* Pass oauth value down to Variable component ([8201c2d](https://github.com/readmeio/api-explorer/commit/8201c2d))
* Prettier ([862a3df](https://github.com/readmeio/api-explorer/commit/862a3df))
* Prettier ([ef2d395](https://github.com/readmeio/api-explorer/commit/ef2d395))
* Prettier ([a587ff0](https://github.com/readmeio/api-explorer/commit/a587ff0))
* Prettier ([85ca38d](https://github.com/readmeio/api-explorer/commit/85ca38d))
* Refactor api-explorer to use new syntax-highlighter ([0b1dbbb](https://github.com/readmeio/api-explorer/commit/0b1dbbb))
* Refactor out error boundary stack trace into a separate file ([e94144c](https://github.com/readmeio/api-explorer/commit/e94144c))
* Refactor so that the variable regexp is shared across markdown and highlighter ([2ad1708](https://github.com/readmeio/api-explorer/commit/2ad1708))
* Refactor syntax-highlighter to output react components instead of html string ([c3f2d51](https://github.com/readmeio/api-explorer/commit/c3f2d51))
* Remove circular-json ([998b434](https://github.com/readmeio/api-explorer/commit/998b434))
* Remove enclosing <div> from markdown content ([31d63d8](https://github.com/readmeio/api-explorer/commit/31d63d8))
* Remove marked dependency and update components to use new markdown ([72872f7](https://github.com/readmeio/api-explorer/commit/72872f7))
* Rename codemirror to jsx file ([56f2cab](https://github.com/readmeio/api-explorer/commit/56f2cab))
* Shorten test ([5034d97](https://github.com/readmeio/api-explorer/commit/5034d97))
* Split stuff out into separate files ([b99df5c](https://github.com/readmeio/api-explorer/commit/b99df5c))
* Switch back to using the official enzyme distro ([22a6f52](https://github.com/readmeio/api-explorer/commit/22a6f52))
* Switch sourcemaps for better errors in React ([d412bc2](https://github.com/readmeio/api-explorer/commit/d412bc2))
* Tidy up ([ff5e2ca](https://github.com/readmeio/api-explorer/commit/ff5e2ca))
* Tidy up code and use just one regex for escaped and non-escaped ([d7f8f6d](https://github.com/readmeio/api-explorer/commit/d7f8f6d))
* Tidy up syntax highlighter and get tests passing ([af9b56c](https://github.com/readmeio/api-explorer/commit/af9b56c))
* Toggle dropdown on reclick of variable ([2f4c687](https://github.com/readmeio/api-explorer/commit/2f4c687))
* Update create docs ([59174db](https://github.com/readmeio/api-explorer/commit/59174db))
* Update react throughout to 16.4.2 ([51b4d2f](https://github.com/readmeio/api-explorer/commit/51b4d2f))
* Update skipped unwritten tests to deal with jest regression ([84deae8](https://github.com/readmeio/api-explorer/commit/84deae8))
* Update variable component to have cleaner and better named props ([926cc76](https://github.com/readmeio/api-explorer/commit/926cc76))
* Update version of syntax-highlighter in @readme/markdown ([31fc30b](https://github.com/readmeio/api-explorer/commit/31fc30b))
* Use local version of jest in each package ([ee10eae](https://github.com/readmeio/api-explorer/commit/ee10eae))
* v1.0.0-0 ([ff11e84](https://github.com/readmeio/api-explorer/commit/ff11e84))
* Very rough PoC using remark-react with a custom plugin to pickup <<variables>> ([e2743fa](https://github.com/readmeio/api-explorer/commit/e2743fa))
* Whitespace in legacy ([a138a8c](https://github.com/readmeio/api-explorer/commit/a138a8c))



## <small>0.9.5 (2018-08-28)</small>

* Add latest built js ([02ccc20](https://github.com/readmeio/api-explorer/commit/02ccc20))
* Fix regression introduced in 0.9.4 which caused the reference guides to fail ([2dc341e](https://github.com/readmeio/api-explorer/commit/2dc341e))
* Prettier ([768c8dd](https://github.com/readmeio/api-explorer/commit/768c8dd))
* v0.9.5 ([6708338](https://github.com/readmeio/api-explorer/commit/6708338))



## <small>0.9.4 (2018-08-27)</small>

* Add latest built js ([40df7ca](https://github.com/readmeio/api-explorer/commit/40df7ca))
* Allow apiSetting to come in as a string ([25647b0](https://github.com/readmeio/api-explorer/commit/25647b0))
* Fix issue which caused the app to throw if there was a missing `format` for `integer|number` types ([25e6b28](https://github.com/readmeio/api-explorer/commit/25e6b28))
* v0.9.4 ([9b44ac7](https://github.com/readmeio/api-explorer/commit/9b44ac7))



## <small>0.9.3 (2018-08-21)</small>

* Scope more styles to `form.rjsf` otherwise it messes with styling of `.form-group`s on readme ([24183e8](https://github.com/readmeio/api-explorer/commit/24183e8))
* v0.9.3 ([c534b0a](https://github.com/readmeio/api-explorer/commit/c534b0a))



## <small>0.9.2 (2018-08-21)</small>

* Lint ([7eda42f](https://github.com/readmeio/api-explorer/commit/7eda42f))
* Scope all styles for HTML elements inside `form.rjsf` ([0e99394](https://github.com/readmeio/api-explorer/commit/0e99394))
* v0.9.2 ([fc26c86](https://github.com/readmeio/api-explorer/commit/fc26c86))



## <small>0.9.1 (2018-08-20)</small>

* Fix issue with a JS object attempting to be rendered by codemirror ([2aa6c0b](https://github.com/readmeio/api-explorer/commit/2aa6c0b))
* v0.9.1 ([98cb477](https://github.com/readmeio/api-explorer/commit/98cb477))



## 0.9.0 (2018-08-20)

* Add better `type: 'json'` implementation ([d27998b](https://github.com/readmeio/api-explorer/commit/d27998b))
* Add latest built js ([220892b](https://github.com/readmeio/api-explorer/commit/220892b))
* Add some comments to the json parsing stuff in oas-to-har ([884af07](https://github.com/readmeio/api-explorer/commit/884af07))
* Add some tests for RAW_BODY ([d387a97](https://github.com/readmeio/api-explorer/commit/d387a97))
* Add styling for file, though this currently doesn't send the actual file ([d9ce2d1](https://github.com/readmeio/api-explorer/commit/d9ce2d1))
* Add support for displaying integer/number formats ([48f83d2](https://github.com/readmeio/api-explorer/commit/48f83d2))
* Add support for go to the syntax highlighter ([d9dab65](https://github.com/readmeio/api-explorer/commit/d9dab65))
* Add types.json to Demo app so it restarts on change ([54aea9a](https://github.com/readmeio/api-explorer/commit/54aea9a))
* Added a `type` to parseResponse that we can use for syntax highlighting in the ResponseBody ([5b4ca6c](https://github.com/readmeio/api-explorer/commit/5b4ca6c))
* Attempt to please codeclimate ([752695c](https://github.com/readmeio/api-explorer/commit/752695c))
* Codeclimate ([2e2515d](https://github.com/readmeio/api-explorer/commit/2e2515d))
* Collapsable json viewer for json responses ([f81c955](https://github.com/readmeio/api-explorer/commit/f81c955))
* Fix backgroundColor on react-json-view ([92cad48](https://github.com/readmeio/api-explorer/commit/92cad48))
* Fix build ([4dd9db0](https://github.com/readmeio/api-explorer/commit/4dd9db0))
* Fix styling of <textarea> ([a5ff0f7](https://github.com/readmeio/api-explorer/commit/a5ff0f7))
* Fix the way react-json-view is required ([10cd688](https://github.com/readmeio/api-explorer/commit/10cd688))
* Make sure input[type=file] is hidden with explorer turned off ([8199d91](https://github.com/readmeio/api-explorer/commit/8199d91))
* Make sure manual examples are shown even if `x-samples-enabled: false` ([dbca3a5](https://github.com/readmeio/api-explorer/commit/dbca3a5))
* Make sure other types of response are syntax highlighted correctly ([9ea5c9a](https://github.com/readmeio/api-explorer/commit/9ea5c9a))
* Make the font size of the json viewer the same as the code sample ([84af849](https://github.com/readmeio/api-explorer/commit/84af849))
* Prettier ([d915db9](https://github.com/readmeio/api-explorer/commit/d915db9))
* Prettier ([8699d43](https://github.com/readmeio/api-explorer/commit/8699d43))
* Provide a first pass at a `json` data type ([ed42e99](https://github.com/readmeio/api-explorer/commit/ed42e99))
* Simplify custom type SchemaField stuff ([ea5edb2](https://github.com/readmeio/api-explorer/commit/ea5edb2))
* Turn explorer back on ([a4c56ed](https://github.com/readmeio/api-explorer/commit/a4c56ed))
* Update package-lock ([0beff8d](https://github.com/readmeio/api-explorer/commit/0beff8d))
* v0.9.0 ([0f4cbd3](https://github.com/readmeio/api-explorer/commit/0f4cbd3))



## <small>0.8.3 (2018-08-13)</small>

* Add missing styling for boolean types ([3e0fb2e](https://github.com/readmeio/api-explorer/commit/3e0fb2e))
* v0.8.3 ([013e469](https://github.com/readmeio/api-explorer/commit/013e469))



## <small>0.8.2 (2018-08-13)</small>

* Make sure to use custom Description component so we have markdown ([9d2af0b](https://github.com/readmeio/api-explorer/commit/9d2af0b))
* v0.8.2 ([9a37b8f](https://github.com/readmeio/api-explorer/commit/9a37b8f))



## <small>0.8.1 (2018-08-13)</small>

* Add latest built js ([0117cbf](https://github.com/readmeio/api-explorer/commit/0117cbf))
* Add support for kotlin ([6808f36](https://github.com/readmeio/api-explorer/commit/6808f36))
* Add support for php without opening tag ([9a2b25a](https://github.com/readmeio/api-explorer/commit/9a2b25a))
* v0.8.1 ([858ec8e](https://github.com/readmeio/api-explorer/commit/858ec8e))



## 0.8.0 (2018-08-10)

* Add an idPrefix to fix weird scrolling with `for` attributes ([373980a](https://github.com/readmeio/api-explorer/commit/373980a))
* Add back in coverage information for form-components ([0e38da0](https://github.com/readmeio/api-explorer/commit/0e38da0))
* Add fix for top level integers and booleans ([b8d77c9](https://github.com/readmeio/api-explorer/commit/b8d77c9))
* Add latest built js ([f6b7f9b](https://github.com/readmeio/api-explorer/commit/f6b7f9b))
* Add OAS file showcasing different types ([059f2ca](https://github.com/readmeio/api-explorer/commit/059f2ca))
* add param type to description if it exists ([f535e39](https://github.com/readmeio/api-explorer/commit/f535e39))
* Add some styling changes for Achal to pick up ([86c3f07](https://github.com/readmeio/api-explorer/commit/86c3f07))
* Add some tests for BaseInput with explorer disabled ([64bc219](https://github.com/readmeio/api-explorer/commit/64bc219))
* Add stripe flag to demo app so people know where to toggle it for testing ([d28c8cc](https://github.com/readmeio/api-explorer/commit/d28c8cc))
* Add styling for "arrays of booleans" ([c30c71c](https://github.com/readmeio/api-explorer/commit/c30c71c))
* Add tests for <select> with explorer disabled ([3c227db](https://github.com/readmeio/api-explorer/commit/3c227db))
* Add tests for ArrayField with explorer disabled ([f970e58](https://github.com/readmeio/api-explorer/commit/f970e58))
* Add tests for boolean as <select> ([e6cc55d](https://github.com/readmeio/api-explorer/commit/e6cc55d))
* Added boolean type information ([4df75f5](https://github.com/readmeio/api-explorer/commit/4df75f5))
* Added left margin on inputs. For arrays of primitives ([c14530c](https://github.com/readmeio/api-explorer/commit/c14530c))
* Allow `operation.responses` to be an empty object ([d8fb4ab](https://github.com/readmeio/api-explorer/commit/d8fb4ab))
* Bringing in css from separate file in packages/api-explorer ([7e9c9d3](https://github.com/readmeio/api-explorer/commit/7e9c9d3))
* Consolidate input[type='file'] styles ([0b2c35a](https://github.com/readmeio/api-explorer/commit/0b2c35a))
* fix checkboxes ([ec6ebf4](https://github.com/readmeio/api-explorer/commit/ec6ebf4))
* Fix issue where cursor lost focus on typing ([2313073](https://github.com/readmeio/api-explorer/commit/2313073))
* fix latest ([1689f44](https://github.com/readmeio/api-explorer/commit/1689f44))
* Fix test ([71038da](https://github.com/readmeio/api-explorer/commit/71038da))
* initial styling ([3444219](https://github.com/readmeio/api-explorer/commit/3444219))
* Make `x-explorer-enabled: false` work ([8c39550](https://github.com/readmeio/api-explorer/commit/8c39550))
* Make booleans appear as a dropdown ([cc7eafb](https://github.com/readmeio/api-explorer/commit/cc7eafb))
* Make it so that webpack-dev-server reloads the page on changes to index.html ([531e87c](https://github.com/readmeio/api-explorer/commit/531e87c))
* Make required asterisks red ([5fe29e3](https://github.com/readmeio/api-explorer/commit/5fe29e3))
* more styling with @dok @dom ([0bc916e](https://github.com/readmeio/api-explorer/commit/0bc916e))
* Prettier ([4e345f6](https://github.com/readmeio/api-explorer/commit/4e345f6))
* Prettier ([cb64bb6](https://github.com/readmeio/api-explorer/commit/cb64bb6))
* progress on styling explorer ([97f1a8f](https://github.com/readmeio/api-explorer/commit/97f1a8f))
* Remove all customizations from styling ([a24f470](https://github.com/readmeio/api-explorer/commit/a24f470))
* Remove change for type. Gunna do it via css now instead ([676534e](https://github.com/readmeio/api-explorer/commit/676534e))
* Remove margin under descriptions. This broke vertical alignment for regular forms ([739d8ab](https://github.com/readmeio/api-explorer/commit/739d8ab))
* Remove old tests ([ff1acef](https://github.com/readmeio/api-explorer/commit/ff1acef))
* Remove some legacy stuff ([7bb8257](https://github.com/readmeio/api-explorer/commit/7bb8257))
* tidying up around edge cases ([affbc3d](https://github.com/readmeio/api-explorer/commit/affbc3d))
* update checkboxes ([115901f](https://github.com/readmeio/api-explorer/commit/115901f))
* v0.8.0 ([c86aa51](https://github.com/readmeio/api-explorer/commit/c86aa51))
* Whoops syntax error ([50f7653](https://github.com/readmeio/api-explorer/commit/50f7653))
* Whoops, forgot to add css file ([06118d4](https://github.com/readmeio/api-explorer/commit/06118d4))



## <small>0.7.1 (2018-08-10)</small>

* Add latest built js ([60fe1ea](https://github.com/readmeio/api-explorer/commit/60fe1ea))
* Fix issue with multiple copy buttons being present with multiple code block tabs ([eb11640](https://github.com/readmeio/api-explorer/commit/eb11640))
* Lint ([97636f5](https://github.com/readmeio/api-explorer/commit/97636f5))
* v0.7.1 ([a166c58](https://github.com/readmeio/api-explorer/commit/a166c58))



## 0.7.0 (2018-08-10)

* Add a button to copy code samples ([38e5b81](https://github.com/readmeio/api-explorer/commit/38e5b81))
* Add error handling around `await response.json()` call ([4cbb84e](https://github.com/readmeio/api-explorer/commit/4cbb84e))
* Add latest built js ([7778c79](https://github.com/readmeio/api-explorer/commit/7778c79))
* Break some stuff out into separate functions to try and appease codeclimate ([fab1e3e](https://github.com/readmeio/api-explorer/commit/fab1e3e))
* Default url in har format to https://example.com if not set ([978b427](https://github.com/readmeio/api-explorer/commit/978b427))
* Fix button for custom code samples ([bc72524](https://github.com/readmeio/api-explorer/commit/bc72524))
* Fix prettier ([e59eb58](https://github.com/readmeio/api-explorer/commit/e59eb58))
* Fix react error missing key ([3fac3d7](https://github.com/readmeio/api-explorer/commit/3fac3d7))
* Remove .travis.yml files ([8a6aa08](https://github.com/readmeio/api-explorer/commit/8a6aa08))
* v0.7.0 ([7a9e182](https://github.com/readmeio/api-explorer/commit/7a9e182))



## <small>0.6.3 (2018-07-20)</small>

* Add latest built js ([d2d4714](https://github.com/readmeio/api-explorer/commit/d2d4714))
* v0.6.3 ([d5d890a](https://github.com/readmeio/api-explorer/commit/d5d890a))



## <small>0.6.2 (2018-07-20)</small>

* v0.6.2 ([63d1987](https://github.com/readmeio/api-explorer/commit/63d1987))



## <small>0.6.1 (2018-07-20)</small>

* Fix bug where querystring wasn't shown in response metadata ([49caaf5](https://github.com/readmeio/api-explorer/commit/49caaf5))
* v0.6.1 ([25ef80f](https://github.com/readmeio/api-explorer/commit/25ef80f))



## 0.6.0 (2018-07-02)

* Add circular json test file ([0d535fd](https://github.com/readmeio/api-explorer/commit/0d535fd))
* Add latest built files ([6781d05](https://github.com/readmeio/api-explorer/commit/6781d05))
* Add latest built js ([b2f47a5](https://github.com/readmeio/api-explorer/commit/b2f47a5))
* Add latest built js ([2a5aadc](https://github.com/readmeio/api-explorer/commit/2a5aadc))
* Add latest built js ([69f0e10](https://github.com/readmeio/api-explorer/commit/69f0e10))
* Add some tests for the error cases in find-schema-definitions ([ce7defd](https://github.com/readmeio/api-explorer/commit/ce7defd))
* Adding source maps to demo app ([6444b05](https://github.com/readmeio/api-explorer/commit/6444b05))
* Fix bug in oas-to-har when $ref lookup is required ([3d914af](https://github.com/readmeio/api-explorer/commit/3d914af))
* Fix issue where it was impossible to update apiKey ([c73eb56](https://github.com/readmeio/api-explorer/commit/c73eb56))
* Lint ([d50088b](https://github.com/readmeio/api-explorer/commit/d50088b))
* Make it so that dereferencing isn't necessary. Always use react-jsonschema-form's dereferencing inst ([7eef5f0](https://github.com/readmeio/api-explorer/commit/7eef5f0))
* Make sure oas-to-har always adds a protocol if one happens to be missing ([72bf64d](https://github.com/readmeio/api-explorer/commit/72bf64d))
* Prettier ([3f9dbce](https://github.com/readmeio/api-explorer/commit/3f9dbce))
* Prettier ([ddec5e9](https://github.com/readmeio/api-explorer/commit/ddec5e9))
* Prettier ([9c6b00b](https://github.com/readmeio/api-explorer/commit/9c6b00b))
* Prettier ([8531063](https://github.com/readmeio/api-explorer/commit/8531063))
* Prettier ([de1747d](https://github.com/readmeio/api-explorer/commit/de1747d))
* Tets ([94289f2](https://github.com/readmeio/api-explorer/commit/94289f2))
* v0.6.0 ([a47d2a6](https://github.com/readmeio/api-explorer/commit/a47d2a6))



## <small>0.5.3 (2018-06-11)</small>

* /doc/ -> /docs/ ([3a77a3d](https://github.com/readmeio/api-explorer/commit/3a77a3d))
* Bump version ([17e6a88](https://github.com/readmeio/api-explorer/commit/17e6a88))
* v0.5.3 ([0dedafc](https://github.com/readmeio/api-explorer/commit/0dedafc))



## <small>0.5.2 (2018-06-05)</small>

* Fix splitPath url regex to support single character params ([75311ec](https://github.com/readmeio/api-explorer/commit/75311ec))
* v0.5.2 ([513e3c2](https://github.com/readmeio/api-explorer/commit/513e3c2))



## <small>0.5.1 (2018-05-29)</small>

* Make path param regex not greedy. Allows multiple path params in endpoint ([9b33de0](https://github.com/readmeio/api-explorer/commit/9b33de0))
* v0.5.1 ([dc7c99f](https://github.com/readmeio/api-explorer/commit/dc7c99f))



## 0.5.0 (2018-05-14)

* Add function that is called when try it now requests are completed ([66ec8a9](https://github.com/readmeio/api-explorer/commit/66ec8a9))
* Add test for tryItMetrics function ([9be1fcc](https://github.com/readmeio/api-explorer/commit/9be1fcc))
* Fix http method icons on non-retina devices ([8e05fbf](https://github.com/readmeio/api-explorer/commit/8e05fbf))
* Prettier ([75a6b69](https://github.com/readmeio/api-explorer/commit/75a6b69))
* v0.5.0 ([5bf1842](https://github.com/readmeio/api-explorer/commit/5bf1842))



## 0.4.0 (2018-04-27)

* Add latest built JS ([44587e1](https://github.com/readmeio/api-explorer/commit/44587e1))
* Add RAW_BODY example swagger file ([aec4fa8](https://github.com/readmeio/api-explorer/commit/aec4fa8))
* Add some more test cases for what to do in code samples with falsy values ([f8243ab](https://github.com/readmeio/api-explorer/commit/f8243ab))
* Add support for top level body params ([685fddc](https://github.com/readmeio/api-explorer/commit/685fddc))
* Rename TOP_LEVEL to RAW_BODY ([7828c27](https://github.com/readmeio/api-explorer/commit/7828c27))
* v0.4.0 ([fa8e24f](https://github.com/readmeio/api-explorer/commit/fa8e24f))



## <small>0.3.6 (2018-04-06)</small>

* Show name overrides for example responses and code samples ([15b0280](https://github.com/readmeio/api-explorer/commit/15b0280))
* v0.3.6 ([b008cd3](https://github.com/readmeio/api-explorer/commit/b008cd3))



## <small>0.3.5 (2018-04-04)</small>

* Don't show try it now inputs if disabled ([983ee86](https://github.com/readmeio/api-explorer/commit/983ee86))
* v0.3.5 ([cc29ca0](https://github.com/readmeio/api-explorer/commit/cc29ca0))



## <small>0.3.4 (2018-04-04)</small>

* A bunch of small fixes for box ([0848a79](https://github.com/readmeio/api-explorer/commit/0848a79))
* Add latest replaceVars code ([098ae59](https://github.com/readmeio/api-explorer/commit/098ae59))
* Add some missing jwt legacy stuff ([f143378](https://github.com/readmeio/api-explorer/commit/f143378))
* Add some more tests and reduce duplication a little bit ([72610f9](https://github.com/readmeio/api-explorer/commit/72610f9))
* Add support for ie11 ([899996a](https://github.com/readmeio/api-explorer/commit/899996a))
* Change  code sample body styling to use language instead of index ([8c2e95a](https://github.com/readmeio/api-explorer/commit/8c2e95a))
* Comment out custom code samples in create-docs ([88f69e8](https://github.com/readmeio/api-explorer/commit/88f69e8))
* Eliminate one error from ie11 ([3819900](https://github.com/readmeio/api-explorer/commit/3819900))
* Fix #105 Example test is failing and so is js-inspect due to the way Code Sample is rendered ([76211d7](https://github.com/readmeio/api-explorer/commit/76211d7)), closes [#105](https://github.com/readmeio/api-explorer/issues/105)
* Fix #98 ([48cd8c1](https://github.com/readmeio/api-explorer/commit/48cd8c1)), closes [#98](https://github.com/readmeio/api-explorer/issues/98)
* Get rid of apiKey warning ([3f334ed](https://github.com/readmeio/api-explorer/commit/3f334ed))
* Make progress on rendering custom samples over predefined samples ([310f039](https://github.com/readmeio/api-explorer/commit/310f039))
* Move example rendering into it's own function ([856d1c5](https://github.com/readmeio/api-explorer/commit/856d1c5))
* Prettier ([32b0cf8](https://github.com/readmeio/api-explorer/commit/32b0cf8))
* Prettier ([dc81a88](https://github.com/readmeio/api-explorer/commit/dc81a88))
* Rename `customCodeSamples` to `examples` ([252b9d9](https://github.com/readmeio/api-explorer/commit/252b9d9))
* Start work on fixing ie11 ([ca3ccdc](https://github.com/readmeio/api-explorer/commit/ca3ccdc))
* Update uglify-js to fix security vulnerability on github ([18b80c4](https://github.com/readmeio/api-explorer/commit/18b80c4))
* v0.3.4 ([31d4796](https://github.com/readmeio/api-explorer/commit/31d4796))



## <small>0.3.3 (2018-03-01)</small>

* Update built js ([dc16842](https://github.com/readmeio/api-explorer/commit/dc16842))
* v0.3.3 ([6ef994f](https://github.com/readmeio/api-explorer/commit/6ef994f))



## <small>0.3.2 (2018-03-01)</small>

* Add comment to say where it's originated from ([954eeea](https://github.com/readmeio/api-explorer/commit/954eeea))
* Add latest built js ([529fd70](https://github.com/readmeio/api-explorer/commit/529fd70))
* Add latest built js ([9b4b01c](https://github.com/readmeio/api-explorer/commit/9b4b01c))
* Add more tests ([b90b1b3](https://github.com/readmeio/api-explorer/commit/b90b1b3))
* Add some example custom markdown links for testing ([f23ce33](https://github.com/readmeio/api-explorer/commit/f23ce33))
* Add some more syntax highlighter languages to create-docs ([a60632d](https://github.com/readmeio/api-explorer/commit/a60632d))
* Add space between checkbox and label. ([caa2789](https://github.com/readmeio/api-explorer/commit/caa2789))
* add test ([629a7db](https://github.com/readmeio/api-explorer/commit/629a7db))
* Add test ([c8e23bc](https://github.com/readmeio/api-explorer/commit/c8e23bc))
* Always call webpack before dev-server on `npm start` ([4010334](https://github.com/readmeio/api-explorer/commit/4010334))
* Be unable to render customized checkbox widget ([fba06b7](https://github.com/readmeio/api-explorer/commit/fba06b7))
* Bring description back into ObjectField ([f2cb41e](https://github.com/readmeio/api-explorer/commit/f2cb41e))
* Codemirror ([097be26](https://github.com/readmeio/api-explorer/commit/097be26))
* Fix class name in Example, it should've been tomorrow-night ([406774a](https://github.com/readmeio/api-explorer/commit/406774a))
* Fix issue where api key couldnt be set manually for oauth ([aafe44a](https://github.com/readmeio/api-explorer/commit/aafe44a))
* Fix syntax highlighting in swagger Examples ([af0e680](https://github.com/readmeio/api-explorer/commit/af0e680)), closes [#90](https://github.com/readmeio/api-explorer/issues/90)
* Fix syntax highlighting to work for `html` and `java` ([1ad12f4](https://github.com/readmeio/api-explorer/commit/1ad12f4))
* Fix test ([1eddf83](https://github.com/readmeio/api-explorer/commit/1eddf83))
* Fix up demo ([ac25e1e](https://github.com/readmeio/api-explorer/commit/ac25e1e))
* Fixing webpack-dev-server refreshing ([3cc2d9b](https://github.com/readmeio/api-explorer/commit/3cc2d9b))
* Get react hot module loading working ([2e318aa](https://github.com/readmeio/api-explorer/commit/2e318aa))
* Get rid of uiSref and use href instead ([538cc8b](https://github.com/readmeio/api-explorer/commit/538cc8b))
* Get rid of unnecessary import ([dcb63a5](https://github.com/readmeio/api-explorer/commit/dcb63a5))
* Prettier ([fae4066](https://github.com/readmeio/api-explorer/commit/fae4066))
* Prettier ([45cda2f](https://github.com/readmeio/api-explorer/commit/45cda2f))
* Remove unneeded example ([238aa43](https://github.com/readmeio/api-explorer/commit/238aa43))
* Remove unneeded files ([3ecc5c8](https://github.com/readmeio/api-explorer/commit/3ecc5c8))
* Remove unneeded files ([116ede9](https://github.com/readmeio/api-explorer/commit/116ede9))
* Remove unneeded stuff from example boolean oas file ([e261078](https://github.com/readmeio/api-explorer/commit/e261078))
* Rename Checkbox.jsx to CheckboxWidget.jsx to match the naming on the original ([e930fc1](https://github.com/readmeio/api-explorer/commit/e930fc1))
* Repeating description if op level property has a description ([94ff067](https://github.com/readmeio/api-explorer/commit/94ff067))
* Rid of description fields in boolean and object to get rid of repeated description. Fix #84 ([09d7b8d](https://github.com/readmeio/api-explorer/commit/09d7b8d)), closes [#84](https://github.com/readmeio/api-explorer/issues/84)
* syntax-highlighter possibly codemirror is not passing? ([40711f0](https://github.com/readmeio/api-explorer/commit/40711f0))
* v0.3.2 ([9b8649f](https://github.com/readmeio/api-explorer/commit/9b8649f))



## <small>0.3.1 (2018-01-20)</small>

* Add latest built js ([ce73f48](https://github.com/readmeio/api-explorer/commit/ce73f48))
* Add support for markdown in Callout. Fixes #91 ([d59da64](https://github.com/readmeio/api-explorer/commit/d59da64)), closes [#91](https://github.com/readmeio/api-explorer/issues/91)
* Adding publish npm script ([537246c](https://github.com/readmeio/api-explorer/commit/537246c))
* Tidy up callout tests ([08dffb5](https://github.com/readmeio/api-explorer/commit/08dffb5))
* v0.3.1 ([04f9056](https://github.com/readmeio/api-explorer/commit/04f9056))



## 0.3.0 (2018-01-19)

* Add --stream to `lerna run watch` command to stream webpack output ([d6a8d44](https://github.com/readmeio/api-explorer/commit/d6a8d44))
* Add latest built bundle ([cbbf8e3](https://github.com/readmeio/api-explorer/commit/cbbf8e3))
* Add prop-types and fix lint ([54f93d7](https://github.com/readmeio/api-explorer/commit/54f93d7))
* Delete TEST_CASES.md ([41317c2](https://github.com/readmeio/api-explorer/commit/41317c2))
* Fix for box. Their apiSetting id isnt stored on the category it's stored on the api.apiSetting ([1319da3](https://github.com/readmeio/api-explorer/commit/1319da3))
* Fix reauthenticate oauth button to redirect back to the same place ([c9aa762](https://github.com/readmeio/api-explorer/commit/c9aa762))
* Lint ([1696e01](https://github.com/readmeio/api-explorer/commit/1696e01))
* Prettier fixes ([afdc506](https://github.com/readmeio/api-explorer/commit/afdc506))
* Read the api_key from the user_data cookie ([9983093](https://github.com/readmeio/api-explorer/commit/9983093))
* Refactor AuthBox to contain Securities component ([1ba4cb8](https://github.com/readmeio/api-explorer/commit/1ba4cb8))
* Remove `containsAllMatchingElements` from tests ([356604c](https://github.com/readmeio/api-explorer/commit/356604c))
* Setting `apiKey` on the state so it goes into the code samples ([a948fd1](https://github.com/readmeio/api-explorer/commit/a948fd1))
* Switch `oauth` to being a boolean and passing through components to Oauth2 ([baaeba4](https://github.com/readmeio/api-explorer/commit/baaeba4))
* Use `this.getOperation()` in `Doc.onSubmit()` ([436e070](https://github.com/readmeio/api-explorer/commit/436e070))
* v0.3.0 ([57d3024](https://github.com/readmeio/api-explorer/commit/57d3024))



## <small>0.2.2 (2018-01-17)</small>

* Update READMEs ([a955d16](https://github.com/readmeio/api-explorer/commit/a955d16))
* v0.2.2 ([c2881dc](https://github.com/readmeio/api-explorer/commit/c2881dc))



## <small>0.2.1 (2018-01-17)</small>

* Adding better READMEs for the various modules ([1c09bba](https://github.com/readmeio/api-explorer/commit/1c09bba))
* v0.2.1 ([5f0ad3a](https://github.com/readmeio/api-explorer/commit/5f0ad3a))



## 0.2.0 (2018-01-10)

* Add latest built js ([2427b27](https://github.com/readmeio/api-explorer/commit/2427b27))
* Add missing markdown index. Modify gitignore. No idea how it got to this state ¯\_(ツ)_/¯ ([b3be8f3](https://github.com/readmeio/api-explorer/commit/b3be8f3))
* v0.2.0 ([d768934](https://github.com/readmeio/api-explorer/commit/d768934))



## 0.1.0 (2018-01-10)

*  Add class name to hub reference id ([c870900](https://github.com/readmeio/api-explorer/commit/c870900))
*  Refactor if statements in CodeSample.jsx ([03e5116](https://github.com/readmeio/api-explorer/commit/03e5116))
* Add --dotfiles to `gh-pages` call so that circleci config got included ([af1211d](https://github.com/readmeio/api-explorer/commit/af1211d))
* Add #setLanguage to ApiExplorer which is passed down to all CodeSamples ([2647d60](https://github.com/readmeio/api-explorer/commit/2647d60))
* Add `access: public` to registryConfig ([7e5e68e](https://github.com/readmeio/api-explorer/commit/7e5e68e))
* Add `npm start` to top level for demo ([2921b7d](https://github.com/readmeio/api-explorer/commit/2921b7d))
* Add and/or paths with unsupported scheme or scheme types ([5ae722d](https://github.com/readmeio/api-explorer/commit/5ae722d))
* Add angular endpoint code ([63f1634](https://github.com/readmeio/api-explorer/commit/63f1634))
* Add another test ([76b1351](https://github.com/readmeio/api-explorer/commit/76b1351))
* Add another test for apiKey ([460dcb0](https://github.com/readmeio/api-explorer/commit/460dcb0))
* Add async transform plugin to babel ([1dd266e](https://github.com/readmeio/api-explorer/commit/1dd266e))
* Add auth to oas-to-har ([44f950e](https://github.com/readmeio/api-explorer/commit/44f950e))
* Add basic auth authentication type ([b73cc7b](https://github.com/readmeio/api-explorer/commit/b73cc7b))
* Add basic SecurityInput for oauth2 only so far ([ea88a44](https://github.com/readmeio/api-explorer/commit/ea88a44))
* Add better uppercasing of languages for code blocks ([ce29b4c](https://github.com/readmeio/api-explorer/commit/ce29b4c))
* Add block to create-docs for testing. Output doc.body where the blocks need to be rendered ([71e9443](https://github.com/readmeio/api-explorer/commit/71e9443))
* Add build script to build js for github pages ([89fde7e](https://github.com/readmeio/api-explorer/commit/89fde7e))
* Add build/watch shell scripts to api-explorer-ui ([68bcd00](https://github.com/readmeio/api-explorer/commit/68bcd00))
* Add circleci config ([d4edcad](https://github.com/readmeio/api-explorer/commit/d4edcad))
* Add circleci status badge to readme ([bd7b8d0](https://github.com/readmeio/api-explorer/commit/bd7b8d0))
* Add condition to prefill apiKey input if apiKey cookie exists ([ba85640](https://github.com/readmeio/api-explorer/commit/ba85640))
* Add dirty and loading states to Doc component ([763869c](https://github.com/readmeio/api-explorer/commit/763869c))
* Add docs for `suggestedEdits` ([0042179](https://github.com/readmeio/api-explorer/commit/0042179))
* Add dropdown list to demo page ([fac71a2](https://github.com/readmeio/api-explorer/commit/fac71a2))
* Add dropdown to AuthBox ([70a1668](https://github.com/readmeio/api-explorer/commit/70a1668))
* Add emojis.js ([451fb07](https://github.com/readmeio/api-explorer/commit/451fb07))
* Add failing test case for AuthBox closing again after auth is OK ([1bebb8e](https://github.com/readmeio/api-explorer/commit/1bebb8e))
* Add failing test case. What happens if there are multiple responses? ([ff50053](https://github.com/readmeio/api-explorer/commit/ff50053))
* Add failing tests for url encoded form data ([9b8fc8f](https://github.com/readmeio/api-explorer/commit/9b8fc8f))
* Add first AuthBox implementation ([096ec40](https://github.com/readmeio/api-explorer/commit/096ec40))
* Add first pass at code samples rendering https://github.com/readmeio/api-explorer/issues/1 ([f770940](https://github.com/readmeio/api-explorer/commit/f770940))
* Add first test for number of docs ([c27906e](https://github.com/readmeio/api-explorer/commit/c27906e))
* Add focus test for ApiKey component ([8a0b378](https://github.com/readmeio/api-explorer/commit/8a0b378))
* Add fonts for example ([b304076](https://github.com/readmeio/api-explorer/commit/b304076))
* Add full reference page with stripe theme ([2bbacbc](https://github.com/readmeio/api-explorer/commit/2bbacbc))
* Add gh-pages deploy npm script ([4f50cf3](https://github.com/readmeio/api-explorer/commit/4f50cf3))
* Add headers support ([5ed0ff4](https://github.com/readmeio/api-explorer/commit/5ed0ff4))
* Add headers within tests ([b371cec](https://github.com/readmeio/api-explorer/commit/b371cec))
* Add hide results ([abf02de](https://github.com/readmeio/api-explorer/commit/abf02de))
* Add hub-custom for more styling ([538007b](https://github.com/readmeio/api-explorer/commit/538007b))
* Add indent_size to editorconfig ([c717f90](https://github.com/readmeio/api-explorer/commit/c717f90))
* Add jest test setup and first test ([38fc866](https://github.com/readmeio/api-explorer/commit/38fc866))
* Add language switching ([87eecf0](https://github.com/readmeio/api-explorer/commit/87eecf0))
* Add latest built js ([b5f1680](https://github.com/readmeio/api-explorer/commit/b5f1680))
* Add latest built js ([dba5db4](https://github.com/readmeio/api-explorer/commit/dba5db4))
* Add latest built js ([b35492a](https://github.com/readmeio/api-explorer/commit/b35492a))
* Add latest built js ([fdd8717](https://github.com/readmeio/api-explorer/commit/fdd8717))
* Add latest built version ([73f598e](https://github.com/readmeio/api-explorer/commit/73f598e))
* Add latest compiled version ([97df436](https://github.com/readmeio/api-explorer/commit/97df436))
* Add latest compiled version ([fa7b7ad](https://github.com/readmeio/api-explorer/commit/fa7b7ad))
* Add legacy swagger stuff to this repo ([b8abfc2](https://github.com/readmeio/api-explorer/commit/b8abfc2))
* Add magic block templates ([c8ec6ff](https://github.com/readmeio/api-explorer/commit/c8ec6ff))
* Add magic stuff ([a62cac2](https://github.com/readmeio/api-explorer/commit/a62cac2))
* Add magictext to legacy-stuff ([04755a8](https://github.com/readmeio/api-explorer/commit/04755a8))
* Add missing prop-type ([dd0c59a](https://github.com/readmeio/api-explorer/commit/dd0c59a))
* Add more apiheader tests ([2d02cff](https://github.com/readmeio/api-explorer/commit/2d02cff))
* Add more tests ([a658432](https://github.com/readmeio/api-explorer/commit/a658432))
* Add more tests for authRequired ([0fb3c5b](https://github.com/readmeio/api-explorer/commit/0fb3c5b))
* Add more tests for OAuth code ([6725ee1](https://github.com/readmeio/api-explorer/commit/6725ee1))
* Add more tests for parse-response and simplify it ([3d5af2d](https://github.com/readmeio/api-explorer/commit/3d5af2d))
* Add more tests for sanitizer ([10e9ff0](https://github.com/readmeio/api-explorer/commit/10e9ff0))
* Add more tests to Auth Box ([29730d4](https://github.com/readmeio/api-explorer/commit/29730d4))
* Add more tests to pass 90% test coverage ([d00eae9](https://github.com/readmeio/api-explorer/commit/d00eae9))
* Add new stripe layout to Doc ([0aae39d](https://github.com/readmeio/api-explorer/commit/0aae39d))
* Add npm script to run example ([c8f1ba1](https://github.com/readmeio/api-explorer/commit/c8f1ba1))
* Add oas.prepareSecurity for AuthBox ([2d90681](https://github.com/readmeio/api-explorer/commit/2d90681))
* Add propTypes and correct lint errors ([10942cf](https://github.com/readmeio/api-explorer/commit/10942cf))
* Add readme-syntax-highlighter package and use in ApiExplorer ([b70a72a](https://github.com/readmeio/api-explorer/commit/b70a72a))
* Add required label to inputs ([6427798](https://github.com/readmeio/api-explorer/commit/6427798))
* Add responseBody parsing to parse-response ([901dd2f](https://github.com/readmeio/api-explorer/commit/901dd2f))
* Add some more progress in form styling ([6fb63d6](https://github.com/readmeio/api-explorer/commit/6fb63d6))
* Add some more styling progress ([a8e1a4a](https://github.com/readmeio/api-explorer/commit/a8e1a4a))
* Add some more tests and ignoring some other parts ([8dd415d](https://github.com/readmeio/api-explorer/commit/8dd415d))
* Add some more tests to the syntax highlighter ([2f639ef](https://github.com/readmeio/api-explorer/commit/2f639ef))
* Add some test blocks to create-docs ([0d903f5](https://github.com/readmeio/api-explorer/commit/0d903f5))
* Add some tests for parameters-to-json-schema ([ff19caa](https://github.com/readmeio/api-explorer/commit/ff19caa))
* Add status codes legacy ([2c159bf](https://github.com/readmeio/api-explorer/commit/2c159bf))
* Add suggest edits but style is off ([88e10f2](https://github.com/readmeio/api-explorer/commit/88e10f2))
* Add support for floats via UpDownWidget ([b8b2461](https://github.com/readmeio/api-explorer/commit/b8b2461))
* Add support for query string values ([a41d64c](https://github.com/readmeio/api-explorer/commit/a41d64c))
* Add support for uuid to Params ([82571ef](https://github.com/readmeio/api-explorer/commit/82571ef))
* Add test ([262a125](https://github.com/readmeio/api-explorer/commit/262a125))
* Add test api endpoint to see results ([a7141e0](https://github.com/readmeio/api-explorer/commit/a7141e0))
* Add test coverage to code climate ([a07565d](https://github.com/readmeio/api-explorer/commit/a07565d))
* Add test for Basic auth state propagation ([70b937a](https://github.com/readmeio/api-explorer/commit/70b937a))
* Add test for Doc for setting state that auth is okay after submission ([0e3e9dc](https://github.com/readmeio/api-explorer/commit/0e3e9dc))
* Add test for onSubmit on Doc ([4e0741c](https://github.com/readmeio/api-explorer/commit/4e0741c))
* Add test for statuscodes ([acc7815](https://github.com/readmeio/api-explorer/commit/acc7815))
* Add test to make sure code snippets arent showing the try it now url ([f7f838c](https://github.com/readmeio/api-explorer/commit/f7f838c))
* Add tests and correct issues from comments in pr ([507a459](https://github.com/readmeio/api-explorer/commit/507a459))
* Add tests to make sure Response Schema renders for endpoints with responses only ([9005534](https://github.com/readmeio/api-explorer/commit/9005534))
* Add todo ([61d4327](https://github.com/readmeio/api-explorer/commit/61d4327))
* Add updated hub2 stylesheet and removed simple-dropdown override ([00e53f2](https://github.com/readmeio/api-explorer/commit/00e53f2))
* Adding a `bottomOffset` onto react-waypoint ([260343d](https://github.com/readmeio/api-explorer/commit/260343d))
* Adding built bundle to gitignore ([bcec6c7](https://github.com/readmeio/api-explorer/commit/bcec6c7))
* Adding jsx to eslint config. Fixing a few ([526330d](https://github.com/readmeio/api-explorer/commit/526330d))
* Adding latest built js ([db09dfa](https://github.com/readmeio/api-explorer/commit/db09dfa))
* Adding latest built js ([634f07b](https://github.com/readmeio/api-explorer/commit/634f07b))
* And cases pass ([1ea9f06](https://github.com/readmeio/api-explorer/commit/1ea9f06))
* Another stab at focus test ([02d0b9a](https://github.com/readmeio/api-explorer/commit/02d0b9a))
* Attempt to convert from jade to jsx ([ba72965](https://github.com/readmeio/api-explorer/commit/ba72965))
* Attempt to convert Response schema from jade to jsx ([134756f](https://github.com/readmeio/api-explorer/commit/134756f))
* Attempt to fix CI ([e8d5406](https://github.com/readmeio/api-explorer/commit/e8d5406))
* Attempt to get circleci working ([766c266](https://github.com/readmeio/api-explorer/commit/766c266))
* Attempt to get coverage reports for both packages ([38cb5bb](https://github.com/readmeio/api-explorer/commit/38cb5bb))
* Attempt to npm install first ([6ead092](https://github.com/readmeio/api-explorer/commit/6ead092))
* Attempt to style select input and shipdate input ([4ce4faf](https://github.com/readmeio/api-explorer/commit/4ce4faf))
* Attempt to test focus ([12003c4](https://github.com/readmeio/api-explorer/commit/12003c4))
* Attempt to use endpoint logic in style ([897a3ac](https://github.com/readmeio/api-explorer/commit/897a3ac))
* Attempting to fix tests and speed up execution ([3bc0c29](https://github.com/readmeio/api-explorer/commit/3bc0c29))
* Authentication box opens but warning shows immediately ([7658d46](https://github.com/readmeio/api-explorer/commit/7658d46))
* Authentication warning times out successfully ([2adf27e](https://github.com/readmeio/api-explorer/commit/2adf27e))
* Begin refactor of endpoint functions ([8e7ad69](https://github.com/readmeio/api-explorer/commit/8e7ad69))
* Blueerrgggh prettier changes ([4579b34](https://github.com/readmeio/api-explorer/commit/4579b34))
* Bring in Doc.loading state flag for loading status on try button ([cddfbcb](https://github.com/readmeio/api-explorer/commit/cddfbcb))
* Bring over configure-security.js from readme ([3b7a375](https://github.com/readmeio/api-explorer/commit/3b7a375))
* Bring over marked ([56cb2f5](https://github.com/readmeio/api-explorer/commit/56cb2f5))
* Change assertion order ([24baec6](https://github.com/readmeio/api-explorer/commit/24baec6))
* Change props in index ([52b27dd](https://github.com/readmeio/api-explorer/commit/52b27dd))
* Change to pure component ([a2db27e](https://github.com/readmeio/api-explorer/commit/a2db27e))
* Changes to test ([c156634](https://github.com/readmeio/api-explorer/commit/c156634))
* Class component for response schema is broken with dropdown and description ([6ffe43c](https://github.com/readmeio/api-explorer/commit/6ffe43c))
* Clean up oas.operation.getSecurity() ([e8d4e0f](https://github.com/readmeio/api-explorer/commit/e8d4e0f))
* Code sample renders and modify create-code shower to stop doc from breaking ([b8ada5a](https://github.com/readmeio/api-explorer/commit/b8ada5a))
* Codeclimate fixes ([1d7d91e](https://github.com/readmeio/api-explorer/commit/1d7d91e))
* Commit built version of this library for testing in readme ([5586e51](https://github.com/readmeio/api-explorer/commit/5586e51))
* Configure-security swagger -> oas ([9ac8410](https://github.com/readmeio/api-explorer/commit/9ac8410))
* Cookie behaves differen'tly on each browser ([25b9881](https://github.com/readmeio/api-explorer/commit/25b9881))
* Copy over auth tests ([df345c9](https://github.com/readmeio/api-explorer/commit/df345c9))
* correct all build errors ([a572f07](https://github.com/readmeio/api-explorer/commit/a572f07))
* Correct capitalization on headers for languages ([c2b89af](https://github.com/readmeio/api-explorer/commit/c2b89af))
* Correct cli error ([664efe4](https://github.com/readmeio/api-explorer/commit/664efe4))
* Correct cli errors ([c019873](https://github.com/readmeio/api-explorer/commit/c019873))
* Correct cookie usage in tests ([c97197f](https://github.com/readmeio/api-explorer/commit/c97197f))
* Correct element hierarchy structure for Response ([02e8cd1](https://github.com/readmeio/api-explorer/commit/02e8cd1))
* Correct errors for cli ([32d4872](https://github.com/readmeio/api-explorer/commit/32d4872))
* Correct onSubmit function errors ([d6085db](https://github.com/readmeio/api-explorer/commit/d6085db))
* Create TEST_CASES.md ([4dd9d3b](https://github.com/readmeio/api-explorer/commit/4dd9d3b))
* Dereference everything before passing to our module ([2f2d972](https://github.com/readmeio/api-explorer/commit/2f2d972))
* Description is successful ([9ccb8ef](https://github.com/readmeio/api-explorer/commit/9ccb8ef))
* Do not add auth headers if there is no value in the inputs ([02debab](https://github.com/readmeio/api-explorer/commit/02debab))
* Do not add empty code sample if no body variables provided ([4ba2876](https://github.com/readmeio/api-explorer/commit/4ba2876))
* Exclude legacy folder from codeclimate ([3f82d02](https://github.com/readmeio/api-explorer/commit/3f82d02))
* few more fixes ([78e56f5](https://github.com/readmeio/api-explorer/commit/78e56f5))
* First pass at code samples. Tab headings only ([58c7b8e](https://github.com/readmeio/api-explorer/commit/58c7b8e))
* First pass at getting body values in the code samples! ([f28cd93](https://github.com/readmeio/api-explorer/commit/f28cd93))
* First pass at outputting example response bodies ([259d050](https://github.com/readmeio/api-explorer/commit/259d050))
* First pass at stripe layou ([f7a33ed](https://github.com/readmeio/api-explorer/commit/f7a33ed))
* Fix #44 ([6ea6fa6](https://github.com/readmeio/api-explorer/commit/6ea6fa6)), closes [#44](https://github.com/readmeio/api-explorer/issues/44)
* Fix #53 ([4491ec7](https://github.com/readmeio/api-explorer/commit/4491ec7)), closes [#53](https://github.com/readmeio/api-explorer/issues/53)
* Fix #57 ([5064a0a](https://github.com/readmeio/api-explorer/commit/5064a0a)), closes [#57](https://github.com/readmeio/api-explorer/issues/57)
* Fix #68 ([5b1ab2e](https://github.com/readmeio/api-explorer/commit/5b1ab2e)), closes [#68](https://github.com/readmeio/api-explorer/issues/68)
* Fix #72 remove mimeType to stop code from breaking when multipart/form ([1a0fc71](https://github.com/readmeio/api-explorer/commit/1a0fc71)), closes [#72](https://github.com/readmeio/api-explorer/issues/72)
* Fix #73 ([76c4d64](https://github.com/readmeio/api-explorer/commit/76c4d64)), closes [#73](https://github.com/readmeio/api-explorer/issues/73)
* Fix after react 16 upgrade ([f0ab3db](https://github.com/readmeio/api-explorer/commit/f0ab3db))
* Fix ApiList component when there's no `api.preferred` returned from api ([eab0286](https://github.com/readmeio/api-explorer/commit/eab0286))
* Fix broken webpack call ([98f8c62](https://github.com/readmeio/api-explorer/commit/98f8c62))
* Fix build script ([9d6341c](https://github.com/readmeio/api-explorer/commit/9d6341c))
* Fix ci, lint and add latest built version ([de372e6](https://github.com/readmeio/api-explorer/commit/de372e6))
* Fix circle ci on gh-pages branch ([6e123a3](https://github.com/readmeio/api-explorer/commit/6e123a3))
* Fix codesample test ([1b10eda](https://github.com/readmeio/api-explorer/commit/1b10eda))
* Fix default page loading petstore ([5bb3634](https://github.com/readmeio/api-explorer/commit/5bb3634))
* Fix demo app ([f549215](https://github.com/readmeio/api-explorer/commit/f549215))
* Fix eslint errors but jslint error occurs ([b9640c7](https://github.com/readmeio/api-explorer/commit/b9640c7))
* Fix https://github.com/readmeio/api-explorer/issues/30 ([1d3844b](https://github.com/readmeio/api-explorer/commit/1d3844b))
* Fix https://github.com/readmeio/api-explorer/issues/42 ([8ec2fd5](https://github.com/readmeio/api-explorer/commit/8ec2fd5))
* Fix https://github.com/readmeio/api-explorer/issues/6 ([4233d9b](https://github.com/readmeio/api-explorer/commit/4233d9b))
* Fix https://github.com/readmeio/api-explorer/issues/9 ([4e44d51](https://github.com/readmeio/api-explorer/commit/4e44d51))
* Fix IconStatus tests ([96fa5d3](https://github.com/readmeio/api-explorer/commit/96fa5d3))
* Fix is-auth-ready for Basic ([0255baf](https://github.com/readmeio/api-explorer/commit/0255baf))
* Fix issue after minification where sub-types wouldnt render properly ([1f2fe1a](https://github.com/readmeio/api-explorer/commit/1f2fe1a))
* Fix issue where a security scheme not existing causing the render to fail ([cffa392](https://github.com/readmeio/api-explorer/commit/cffa392))
* Fix issue where format wasnt passed through ([6778fbf](https://github.com/readmeio/api-explorer/commit/6778fbf))
* Fix issue where uglify'ing the component made objects render incorrectly ([6e6578c](https://github.com/readmeio/api-explorer/commit/6e6578c))
* Fix lint errors ([71cc33f](https://github.com/readmeio/api-explorer/commit/71cc33f))
* Fix oauth2 test ([11b555a](https://github.com/readmeio/api-explorer/commit/11b555a))
* Fix onSubmit after merge conflict ([ed9f00a](https://github.com/readmeio/api-explorer/commit/ed9f00a))
* Fix onSubmit when there are no `Form`s. ([8e09a1c](https://github.com/readmeio/api-explorer/commit/8e09a1c))
* Fix parameters-to-json-schema after refactor ([b3be3fb](https://github.com/readmeio/api-explorer/commit/b3be3fb))
* Fix prepareSecurity. Security requirements is an array not an object ([6344174](https://github.com/readmeio/api-explorer/commit/6344174))
* Fix readme and docs for props ([5a6c8a8](https://github.com/readmeio/api-explorer/commit/5a6c8a8))
* Fix remaining lint issues ([a064c57](https://github.com/readmeio/api-explorer/commit/a064c57))
* Fix require to IconStatus ([70e602c](https://github.com/readmeio/api-explorer/commit/70e602c))
* Fix some tests ([14be746](https://github.com/readmeio/api-explorer/commit/14be746))
* Fix styling of status code in response ([c042454](https://github.com/readmeio/api-explorer/commit/c042454))
* Fix styling of suggest edits links and headings ([67853a8](https://github.com/readmeio/api-explorer/commit/67853a8))
* Fix styling of suggest edits links and headings ([4a6c3c0](https://github.com/readmeio/api-explorer/commit/4a6c3c0))
* Fix suggest edits text content ([54af11b](https://github.com/readmeio/api-explorer/commit/54af11b))
* Fix suggest edits text content ([7ebe194](https://github.com/readmeio/api-explorer/commit/7ebe194))
* Fix tests ([bfd28a2](https://github.com/readmeio/api-explorer/commit/bfd28a2))
* Fix tests ([6c5b88d](https://github.com/readmeio/api-explorer/commit/6c5b88d))
* Fix tests after adding react-waypoint ([fb77fb3](https://github.com/readmeio/api-explorer/commit/fb77fb3))
* Fix tests after bad code leaked in which set headers too often ([bd27813](https://github.com/readmeio/api-explorer/commit/bd27813))
* Fix tests and prettier ([d8cbc57](https://github.com/readmeio/api-explorer/commit/d8cbc57))
* Fix tests in readme-syntax-highlighter ([0c39b02](https://github.com/readmeio/api-explorer/commit/0c39b02))
* Fixed tests apart from OAuth2 one ([cc8fe85](https://github.com/readmeio/api-explorer/commit/cc8fe85))
* Fixes https://github.com/readmeio/api-explorer/issues/4 ([bb12eb3](https://github.com/readmeio/api-explorer/commit/bb12eb3))
* Fixing issue where I broke some of the tests ([47f73b1](https://github.com/readmeio/api-explorer/commit/47f73b1))
* Flags passed down successfully ([faa72ed](https://github.com/readmeio/api-explorer/commit/faa72ed))
* Fresh module and `lerna init` ([4fb5a9f](https://github.com/readmeio/api-explorer/commit/4fb5a9f))
* functional component for Auth box ([e748c76](https://github.com/readmeio/api-explorer/commit/e748c76))
* Generate local directory file using script ([b207ac8](https://github.com/readmeio/api-explorer/commit/b207ac8))
* Get an example server running locally! ([ed84ce1](https://github.com/readmeio/api-explorer/commit/ed84ce1))
* Get basic formData working ([a5fcf2c](https://github.com/readmeio/api-explorer/commit/a5fcf2c))
* Get markdown rendering in blocks ([6d49890](https://github.com/readmeio/api-explorer/commit/6d49890))
* Get markdown working ([fab9103](https://github.com/readmeio/api-explorer/commit/fab9103))
* Get path params working in code samples ([fb2e882](https://github.com/readmeio/api-explorer/commit/fb2e882))
* Get rid of console.log ([f575b58](https://github.com/readmeio/api-explorer/commit/f575b58))
* Get rid of endpoint in examples.json that did not have required responses obj ([15b4bd9](https://github.com/readmeio/api-explorer/commit/15b4bd9))
* Get rid of unneccesary file ([9017176](https://github.com/readmeio/api-explorer/commit/9017176))
* Get rid of unnecessary console logs ([2a49d9d](https://github.com/readmeio/api-explorer/commit/2a49d9d))
* Get rid of unnecessary prop ([17c2f30](https://github.com/readmeio/api-explorer/commit/17c2f30))
* Get rid of weird "0" empty tab ([7820fa6](https://github.com/readmeio/api-explorer/commit/7820fa6))
* Get text area to work ([eb3dc84](https://github.com/readmeio/api-explorer/commit/eb3dc84))
* Grab schema for response schema table ([42a89e6](https://github.com/readmeio/api-explorer/commit/42a89e6))
* Have results show between tabs ([bf9eaee](https://github.com/readmeio/api-explorer/commit/bf9eaee))
* Have showAuthBox at top of state, but onSubmit is not a function ([8c88c32](https://github.com/readmeio/api-explorer/commit/8c88c32))
* Hopefully make code climate coverage work ([878712b](https://github.com/readmeio/api-explorer/commit/878712b))
* Ignore tests in codeclimate. Duplication is not so bad in tests ([26e9290](https://github.com/readmeio/api-explorer/commit/26e9290))
* Image block is working ([0c4c197](https://github.com/readmeio/api-explorer/commit/0c4c197))
* Implement basic auth correctly ([be7449e](https://github.com/readmeio/api-explorer/commit/be7449e))
* Improve first render performance ([d9ae2a7](https://github.com/readmeio/api-explorer/commit/d9ae2a7))
* Include fetch-har package ([1cc4a17](https://github.com/readmeio/api-explorer/commit/1cc4a17))
* Increase swagger2openapi to latest ([0c23fc1](https://github.com/readmeio/api-explorer/commit/0c23fc1))
* Initial commit of react ui and readme-oas-extensions to monorepo ([95abbb9](https://github.com/readmeio/api-explorer/commit/95abbb9))
* Install fetch-har ([8843177](https://github.com/readmeio/api-explorer/commit/8843177))
* is auth is working for all cases ([e876887](https://github.com/readmeio/api-explorer/commit/e876887))
* Lint ([2edfbdb](https://github.com/readmeio/api-explorer/commit/2edfbdb))
* Lint ([333f0f0](https://github.com/readmeio/api-explorer/commit/333f0f0))
* Lint ([a4b0022](https://github.com/readmeio/api-explorer/commit/a4b0022))
* Lint ([64539d5](https://github.com/readmeio/api-explorer/commit/64539d5))
* Lint ([63158da](https://github.com/readmeio/api-explorer/commit/63158da))
* Lint and fix a couple more tests ([4918919](https://github.com/readmeio/api-explorer/commit/4918919))
* Lint and update prettier stuff ([084d498](https://github.com/readmeio/api-explorer/commit/084d498))
* Lint some stuff and make `npm test` work for all repos ([ca5844b](https://github.com/readmeio/api-explorer/commit/ca5844b))
* Look in the correct place for securitySchemes in oas 3.0 ([53e0b9d](https://github.com/readmeio/api-explorer/commit/53e0b9d))
* Make AuthBox work for multiple auths at once ([f2384a3](https://github.com/readmeio/api-explorer/commit/f2384a3))
* Make changes from broken mereg ([04e4704](https://github.com/readmeio/api-explorer/commit/04e4704))
* Make changes from pr and have code render ([3082d02](https://github.com/readmeio/api-explorer/commit/3082d02))
* Make changes regards to pr ([c720bda](https://github.com/readmeio/api-explorer/commit/c720bda))
* Make changes to codes based off comments in PR ([505d7c9](https://github.com/readmeio/api-explorer/commit/505d7c9))
* Make corrections in pr comments ([9313c22](https://github.com/readmeio/api-explorer/commit/9313c22))
* Make example work with more swagger files ([ed5a642](https://github.com/readmeio/api-explorer/commit/ed5a642))
* Make fetches for swagger files relative to work on gh-pages ([1c15f54](https://github.com/readmeio/api-explorer/commit/1c15f54))
* Make getLangName pass through any unknown languages ([ece2e50](https://github.com/readmeio/api-explorer/commit/ece2e50))
* Make getSchema return not just json ([ddee73f](https://github.com/readmeio/api-explorer/commit/ddee73f))
* Make it not fail render on `binary` type. It will still probably not work though ([00f7e2f](https://github.com/readmeio/api-explorer/commit/00f7e2f))
* Make it work in ReadMe ([99783b1](https://github.com/readmeio/api-explorer/commit/99783b1))
* Make npm test work and lint stuff ([e2c506f](https://github.com/readmeio/api-explorer/commit/e2c506f))
* Make oas-to-har only set content-type header if there are any values ([b324c6c](https://github.com/readmeio/api-explorer/commit/b324c6c))
* Make oas-to-har work for && securities ([0f14274](https://github.com/readmeio/api-explorer/commit/0f14274))
* Make oas.getSecurity() default to returning an empty array ([2a4c308](https://github.com/readmeio/api-explorer/commit/2a4c308))
* Make oas.getSecurity() default to returning an empty array ([b1b97b9](https://github.com/readmeio/api-explorer/commit/b1b97b9))
* Make oas.prepareSecurity() just return an empty object instead of null ([fc4d37f](https://github.com/readmeio/api-explorer/commit/fc4d37f))
* Make oas.prepareSecurity() work for && and || cases ([22f813e](https://github.com/readmeio/api-explorer/commit/22f813e))
* Make oauth2 auth work and send through bearer header ([3d72dfe](https://github.com/readmeio/api-explorer/commit/3d72dfe))
* Make readme-syntax-highlighter obey the `dark` parameter ([d1e4c7e](https://github.com/readmeio/api-explorer/commit/d1e4c7e))
* Make some changes from pr comments ([d1de4d8](https://github.com/readmeio/api-explorer/commit/d1de4d8))
* Make sure code blocks have the correct styling when in sidebar ([91e241d](https://github.com/readmeio/api-explorer/commit/91e241d))
* Make sure defaults are passed through ([5ad6f4d](https://github.com/readmeio/api-explorer/commit/5ad6f4d))
* Make sure enums are passed through ([aab1c77](https://github.com/readmeio/api-explorer/commit/aab1c77))
* Make sure mimeType has the type from the operation ([918dfb7](https://github.com/readmeio/api-explorer/commit/918dfb7))
* Make sure proxy-url is applied when request is made ([d4c557a](https://github.com/readmeio/api-explorer/commit/d4c557a))
* Make sure ResponseSchema doesnt fail if there are no responses ([7b5faa5](https://github.com/readmeio/api-explorer/commit/7b5faa5))
* Make sure stuff like `json` is syntax-highlighted properly ([ab1406c](https://github.com/readmeio/api-explorer/commit/ab1406c))
* Make sure to add a content-type header for formData too ([bb04633](https://github.com/readmeio/api-explorer/commit/bb04633))
* Make sure types are passed through correctly for non-body items ([4c28df0](https://github.com/readmeio/api-explorer/commit/4c28df0))
* Make sure we use editor config on jsx files ([7c62ef5](https://github.com/readmeio/api-explorer/commit/7c62ef5))
* Make sure webpack is correctly exporting our React component and add a sanity check test ([357c715](https://github.com/readmeio/api-explorer/commit/357c715))
* Make the test get a little bit further ([f9d3d1e](https://github.com/readmeio/api-explorer/commit/f9d3d1e))
* Make the try it now button submit the form ([02abfce](https://github.com/readmeio/api-explorer/commit/02abfce))
* Migrate away from browserify to webpack ([9c6fb22](https://github.com/readmeio/api-explorer/commit/9c6fb22))
* Mocha -> jest ([a3a13d9](https://github.com/readmeio/api-explorer/commit/a3a13d9))
* Mock fetchHar in onSubmit ([b049885](https://github.com/readmeio/api-explorer/commit/b049885))
* Modify allSecurities block within CodeSampleResponse ([e20642f](https://github.com/readmeio/api-explorer/commit/e20642f))
* Modify authbox tests to pass ([95c1a24](https://github.com/readmeio/api-explorer/commit/95c1a24))
* Modify if statement for table ([531c94f](https://github.com/readmeio/api-explorer/commit/531c94f))
* Modify on Submit test ([30f259a](https://github.com/readmeio/api-explorer/commit/30f259a))
* Modify test message ([9ac4647](https://github.com/readmeio/api-explorer/commit/9ac4647))
* Modify tests to include log object for har ([0f78095](https://github.com/readmeio/api-explorer/commit/0f78095))
* Modify tests to pass for an unmodified har ([bbe9386](https://github.com/readmeio/api-explorer/commit/bbe9386))
* More progress on code samples ([2ceef87](https://github.com/readmeio/api-explorer/commit/2ceef87))
* More progress on form styling ([e0692a7](https://github.com/readmeio/api-explorer/commit/e0692a7))
* More touch ups from pr comments ([f30b850](https://github.com/readmeio/api-explorer/commit/f30b850))
* More work on oauth2 auth type ([3f30674](https://github.com/readmeio/api-explorer/commit/3f30674))
* Move response metadata into a separate component ([67b9a03](https://github.com/readmeio/api-explorer/commit/67b9a03))
* Move security input types into separate files ([ff5708b](https://github.com/readmeio/api-explorer/commit/ff5708b))
* Moving functions out of scope to appease codeclimate ([3deff75](https://github.com/readmeio/api-explorer/commit/3deff75))
* Multiple securities browser working in browser ([e3980ba](https://github.com/readmeio/api-explorer/commit/e3980ba))
* Need tests ([95537f0](https://github.com/readmeio/api-explorer/commit/95537f0))
* Only accept the first response content ([86e6e01](https://github.com/readmeio/api-explorer/commit/86e6e01))
* Only add a Content-type header if there are any body values or a requestBody ([8a81b59](https://github.com/readmeio/api-explorer/commit/8a81b59))
* Only generate a single code snippet at a time ([5fe2bca](https://github.com/readmeio/api-explorer/commit/5fe2bca))
* Only pass accept headers if response expects content back ([7a3dbce](https://github.com/readmeio/api-explorer/commit/7a3dbce))
* Only pass through description if it exists ([44c1eee](https://github.com/readmeio/api-explorer/commit/44c1eee))
* Onsubmit is not a function ([3f13b50](https://github.com/readmeio/api-explorer/commit/3f13b50))
* Output url with parameters ([5e9fa6c](https://github.com/readmeio/api-explorer/commit/5e9fa6c))
* Pass down oauthUrl ([50263b0](https://github.com/readmeio/api-explorer/commit/50263b0))
* Pass flags down to content blocks that have marked ([ac6929c](https://github.com/readmeio/api-explorer/commit/ac6929c))
* Pass tests ([173a3e6](https://github.com/readmeio/api-explorer/commit/173a3e6))
* Pass the full HAR into httpsnippets ([a31732a](https://github.com/readmeio/api-explorer/commit/a31732a))
* Persist currently selected file to the URL ([7a84a24](https://github.com/readmeio/api-explorer/commit/7a84a24))
* Prefix request url with proxy url if oas option ([78789eb](https://github.com/readmeio/api-explorer/commit/78789eb))
* Prettier ([f0fc306](https://github.com/readmeio/api-explorer/commit/f0fc306))
* Prettier ([d5aea0c](https://github.com/readmeio/api-explorer/commit/d5aea0c))
* Prettier ([aefc0c5](https://github.com/readmeio/api-explorer/commit/aefc0c5))
* Prettier ([e05560e](https://github.com/readmeio/api-explorer/commit/e05560e))
* Prettier ([f24f1ff](https://github.com/readmeio/api-explorer/commit/f24f1ff))
* Prettier changes ([3d4bfb7](https://github.com/readmeio/api-explorer/commit/3d4bfb7))
* Prettier changes ([ac576e8](https://github.com/readmeio/api-explorer/commit/ac576e8))
* Prettier changes ([7d3e724](https://github.com/readmeio/api-explorer/commit/7d3e724))
* Prettier changes ([fd1286e](https://github.com/readmeio/api-explorer/commit/fd1286e))
* Prettier fix ([d873ae2](https://github.com/readmeio/api-explorer/commit/d873ae2))
* Prettier fixes ([9b4705e](https://github.com/readmeio/api-explorer/commit/9b4705e))
* Prettier updates ([4c934d9](https://github.com/readmeio/api-explorer/commit/4c934d9))
* Prettier updates ([ec20a8b](https://github.com/readmeio/api-explorer/commit/ec20a8b))
* Prevent default on language change so the page doesnt scroll ([44bf706](https://github.com/readmeio/api-explorer/commit/44bf706))
* Progress for or case ([4518424](https://github.com/readmeio/api-explorer/commit/4518424))
* Progress on testing focus for security input ([c97bacc](https://github.com/readmeio/api-explorer/commit/c97bacc))
* Progress towards form styling ([d1766c7](https://github.com/readmeio/api-explorer/commit/d1766c7))
* Quick possible way to test cookie is set ([b2256a7](https://github.com/readmeio/api-explorer/commit/b2256a7))
* Refactor configure-security ([453b290](https://github.com/readmeio/api-explorer/commit/453b290))
* Refactor if statements and string interpolation ([1570f71](https://github.com/readmeio/api-explorer/commit/1570f71))
* Refactor if-else statements ([c11c33a](https://github.com/readmeio/api-explorer/commit/c11c33a))
* Refactor is-auth-ready tests to use auth-types OAS only ([f1b20dc](https://github.com/readmeio/api-explorer/commit/f1b20dc))
* Refactor reference code for results mixin ([f94b8cb](https://github.com/readmeio/api-explorer/commit/f94b8cb))
* Refactor Response to be more modular, but some selectedTab state needs to be passed in to parent com ([c723a8f](https://github.com/readmeio/api-explorer/commit/c723a8f))
* Refactor ResponseBody into it's own component ([2663828](https://github.com/readmeio/api-explorer/commit/2663828))
* Refactor statusCode to only get calculated from inside IconStatus ([a4e5886](https://github.com/readmeio/api-explorer/commit/a4e5886))
* Refactor. Pass around Operation object everywhere instead of oas/path/method ([b449612](https://github.com/readmeio/api-explorer/commit/b449612))
* Refine tests to not show warnings ([cad2508](https://github.com/readmeio/api-explorer/commit/cad2508))
* Remove .only on test ([7e3db7c](https://github.com/readmeio/api-explorer/commit/7e3db7c))
* Remove `example` npm script ([1baf40e](https://github.com/readmeio/api-explorer/commit/1baf40e))
* Remove `init: true`. I dont think this was needed anywhere ([1f15de8](https://github.com/readmeio/api-explorer/commit/1f15de8))
* Remove `input.scrollIntoView()` ([8ccee2e](https://github.com/readmeio/api-explorer/commit/8ccee2e))
* Remove computed property names from oas-extensions ([bc63995](https://github.com/readmeio/api-explorer/commit/bc63995))
* Remove mimeType from oas-to-har ([0d8346d](https://github.com/readmeio/api-explorer/commit/0d8346d))
* Remove node server from example script ([719feb8](https://github.com/readmeio/api-explorer/commit/719feb8))
* Remove oas conversion server from example ([d9315ae](https://github.com/readmeio/api-explorer/commit/d9315ae))
* Remove unneeded .only ([0f93181](https://github.com/readmeio/api-explorer/commit/0f93181))
* Remove unneeded circular-oas ([2b78989](https://github.com/readmeio/api-explorer/commit/2b78989))
* Remove unneeded debug `pre` to output values ([1819dfd](https://github.com/readmeio/api-explorer/commit/1819dfd))
* Remove unneeded export ([ed02d18](https://github.com/readmeio/api-explorer/commit/ed02d18))
* Remove unneeded lines from parse-response tests ([d4b4761](https://github.com/readmeio/api-explorer/commit/d4b4761))
* Remove unneeded parameters from `hasAuth` ([014d8b3](https://github.com/readmeio/api-explorer/commit/014d8b3))
* Remove unneeded prop-types ([8309729](https://github.com/readmeio/api-explorer/commit/8309729))
* Remove unneeded require ([ea023d0](https://github.com/readmeio/api-explorer/commit/ea023d0))
* Remove unused prop from tests ([8b57c46](https://github.com/readmeio/api-explorer/commit/8b57c46))
* Remove unused scripts ([5250c7a](https://github.com/readmeio/api-explorer/commit/5250c7a))
* Remove warning in index.test.js about missing flags prop ([2cd10d3](https://github.com/readmeio/api-explorer/commit/2cd10d3))
* Remove warning in index.test.js about missing flags prop ([823b8d6](https://github.com/readmeio/api-explorer/commit/823b8d6))
* Remove x-final-url added by the proxy ([7e8870a](https://github.com/readmeio/api-explorer/commit/7e8870a)), closes [/github.com/readmeio/api-explorer/blob/f30b85039f635306b6c3efb0d9635fc32601ad54/legacy-stuff/endpoint.js#L191-L193](https://github.com//github.com/readmeio/api-explorer/blob/f30b85039f635306b6c3efb0d9635fc32601ad54/legacy-stuff/endpoint.js/issues/L191-L193)
* Removing absolute paths from css file for gh-pages ([c7c0fa7](https://github.com/readmeio/api-explorer/commit/c7c0fa7))
* Removing build step from deploy step ([e4ebd42](https://github.com/readmeio/api-explorer/commit/e4ebd42))
* Removing code loading animation. Code samples are generated client side now ([687eeb3](https://github.com/readmeio/api-explorer/commit/687eeb3))
* Removing nyc and mocha. Adding jest test coverage ([e72055e](https://github.com/readmeio/api-explorer/commit/e72055e))
* Removing some angular properties and adding some more tests ([59528b2](https://github.com/readmeio/api-explorer/commit/59528b2))
* Rename `code-sample-response` to `parse-response` ([0e8c333](https://github.com/readmeio/api-explorer/commit/0e8c333))
* Rename auth input ref ([f023066](https://github.com/readmeio/api-explorer/commit/f023066))
* Rename Code block variable to remove Block prefix ([020db21](https://github.com/readmeio/api-explorer/commit/020db21))
* Rename CodeSampleResponse -> Response ([9f93941](https://github.com/readmeio/api-explorer/commit/9f93941))
* Rename folders and modules to be scoped in preparation for npm publish ([9d8d336](https://github.com/readmeio/api-explorer/commit/9d8d336))
* Rename Response -> ResponseSchema ([46b0264](https://github.com/readmeio/api-explorer/commit/46b0264))
* Rename status-with-icon to IconStatus ([d757e36](https://github.com/readmeio/api-explorer/commit/d757e36))
* Rename swagger -> oas ([d65bea1](https://github.com/readmeio/api-explorer/commit/d65bea1))
* Rename test file: jsx => js. No JSX in test ([1ebf0f4](https://github.com/readmeio/api-explorer/commit/1ebf0f4))
* Render excerpt correctly ([ccd58d6](https://github.com/readmeio/api-explorer/commit/ccd58d6))
* Render into `hub-content` element in Demo ([2ea942a](https://github.com/readmeio/api-explorer/commit/2ea942a))
* Replace `it` with `test` ([6bd66c9](https://github.com/readmeio/api-explorer/commit/6bd66c9))
* Reset loading after request complete ([d1081e1](https://github.com/readmeio/api-explorer/commit/d1081e1))
* resolve cli issues ([6e3ff4e](https://github.com/readmeio/api-explorer/commit/6e3ff4e))
* Resolve merge conflict ([2264aec](https://github.com/readmeio/api-explorer/commit/2264aec))
* Return nothing if there is no security input ([00a4ed0](https://github.com/readmeio/api-explorer/commit/00a4ed0))
* Reverse changes in demo ([f1653c9](https://github.com/readmeio/api-explorer/commit/f1653c9))
* Revert "Add explicit scrollableAncestor property to react-waypoint" ([6f04f16](https://github.com/readmeio/api-explorer/commit/6f04f16))
* Revert Pure component changes ([c434392](https://github.com/readmeio/api-explorer/commit/c434392))
* Rid of invocation of toggle ([d34bae3](https://github.com/readmeio/api-explorer/commit/d34bae3))
* Run jest coverage on npm test ([47dd738](https://github.com/readmeio/api-explorer/commit/47dd738))
* Run lerna bootstrap for circle install ([d6b8663](https://github.com/readmeio/api-explorer/commit/d6b8663))
* Run prettier on the code ([9639c07](https://github.com/readmeio/api-explorer/commit/9639c07))
* Run schema descriptions through the markdown parser ([4fc73e2](https://github.com/readmeio/api-explorer/commit/4fc73e2))
* Should still return header if either user or password is set for basic ([1483691](https://github.com/readmeio/api-explorer/commit/1483691))
* Simplify parse-response tests ([b3b0ca9](https://github.com/readmeio/api-explorer/commit/b3b0ca9))
* Something happened in istanbul/babel/jest which broke coverage for arrow functions ([e5cbda5](https://github.com/readmeio/api-explorer/commit/e5cbda5)), closes [/github.com/istanbuljs/istanbuljs/issues/119#issuecomment-355789379](https://github.com//github.com/istanbuljs/istanbuljs/issues/119/issues/issuecomment-355789379)
* Spacing ([89947c9](https://github.com/readmeio/api-explorer/commit/89947c9))
* start cookie testing ([8022aad](https://github.com/readmeio/api-explorer/commit/8022aad))
* Start documentation ([40aa1d1](https://github.com/readmeio/api-explorer/commit/40aa1d1))
* Start modification ([46dd555](https://github.com/readmeio/api-explorer/commit/46dd555))
* Start testing Response ([526dd09](https://github.com/readmeio/api-explorer/commit/526dd09))
* Start to pass data from form to code snippet ([2bf4c40](https://github.com/readmeio/api-explorer/commit/2bf4c40))
* Start writing element structure if results happen ([5759a52](https://github.com/readmeio/api-explorer/commit/5759a52))
* Still stuck on testing onSubmit for Doc ([f4e60cf](https://github.com/readmeio/api-explorer/commit/f4e60cf))
* Stop all securities from erroring out ([1a651af](https://github.com/readmeio/api-explorer/commit/1a651af))
* Stop auth box from autofocusing before request needs auth is false ([51107d1](https://github.com/readmeio/api-explorer/commit/51107d1))
* Stop authbox showing within getSecurity ([1183b49](https://github.com/readmeio/api-explorer/commit/1183b49))
* Stop overactive focus ([7bb6090](https://github.com/readmeio/api-explorer/commit/7bb6090))
* Switch out uslug for lodash.kebabcase. Saves about 200kb unminified ([7ad7d74](https://github.com/readmeio/api-explorer/commit/7ad7d74))
* Switch tabs on code test complete ([6223467](https://github.com/readmeio/api-explorer/commit/6223467))
* Switch to use array.some instead of `for..in` with a `break` ([6b3c504](https://github.com/readmeio/api-explorer/commit/6b3c504))
* Switch to using circular-json on render ([278cd10](https://github.com/readmeio/api-explorer/commit/278cd10))
* Temporarily make all requires to local modules relative ([5f53470](https://github.com/readmeio/api-explorer/commit/5f53470))
* Test adding docs/index.html for github pages ([e4df775](https://github.com/readmeio/api-explorer/commit/e4df775))
* Test onSubmit function ([aaeda6a](https://github.com/readmeio/api-explorer/commit/aaeda6a))
* Test reaches 90% coverage ([2c3934f](https://github.com/readmeio/api-explorer/commit/2c3934f))
* Test state within timeout ([dc130e2](https://github.com/readmeio/api-explorer/commit/dc130e2))
* Tidy up ([30426fc](https://github.com/readmeio/api-explorer/commit/30426fc))
* Tidy up a little bit ([2efea7d](https://github.com/readmeio/api-explorer/commit/2efea7d))
* Tidy up a little bit ([d954b6b](https://github.com/readmeio/api-explorer/commit/d954b6b))
* Tidy up a little bit ([89fd2b5](https://github.com/readmeio/api-explorer/commit/89fd2b5))
* Tidy up Basic ([6579744](https://github.com/readmeio/api-explorer/commit/6579744))
* Tidy up comment ([070e2d8](https://github.com/readmeio/api-explorer/commit/070e2d8))
* Tidy up isAuthReady support for multiple auth types on a single endpoint ([64feaf8](https://github.com/readmeio/api-explorer/commit/64feaf8))
* Tidy up responseschema and add more tests ([58e9b35](https://github.com/readmeio/api-explorer/commit/58e9b35))
* Tidy up test ([25976d4](https://github.com/readmeio/api-explorer/commit/25976d4))
* try block in index.js stops language preference from being set on page load ([abb5d39](https://github.com/readmeio/api-explorer/commit/abb5d39))
* Try out prettier... not sure what i think yet ([261d0ea](https://github.com/readmeio/api-explorer/commit/261d0ea))
* Try to implement setTimeout for try it now ([58a87dd](https://github.com/readmeio/api-explorer/commit/58a87dd))
* Turn off `xhr.withCredentials = true` in httpsnippet by default ([2c06bd5](https://github.com/readmeio/api-explorer/commit/2c06bd5)), closes [/github.com/Kong/httpsnippet/wiki/Targets#options-4](https://github.com//github.com/Kong/httpsnippet/wiki/Targets/issues/options-4)
* Undo changes in codemirror ([2087e66](https://github.com/readmeio/api-explorer/commit/2087e66))
* Undo changes in create-code-shower ([6afdc5c](https://github.com/readmeio/api-explorer/commit/6afdc5c))
* Update code to use scoped modules ([69edc3f](https://github.com/readmeio/api-explorer/commit/69edc3f))
* Update lerna to 2.6 ([37ab02f](https://github.com/readmeio/api-explorer/commit/37ab02f))
* Update oas to har tests ([e9b9f9e](https://github.com/readmeio/api-explorer/commit/e9b9f9e))
* Update package-lock ([3eef754](https://github.com/readmeio/api-explorer/commit/3eef754))
* Update tests and fix lint ([5a20895](https://github.com/readmeio/api-explorer/commit/5a20895))
* Updating readme ([555c208](https://github.com/readmeio/api-explorer/commit/555c208))
* Upgrade react to v16 ([5ef48a1](https://github.com/readmeio/api-explorer/commit/5ef48a1))
* Upgrade react/react-dom/react-test-renderer/enzyme to latest versions and fix tests ([553e9a4](https://github.com/readmeio/api-explorer/commit/553e9a4))
* Upgrading react-jsonschema-form to 1.0.0 ([6bebc89](https://github.com/readmeio/api-explorer/commit/6bebc89))
* v0.1.0 ([aaa83de](https://github.com/readmeio/api-explorer/commit/aaa83de))
* Whitespace ([c19ac42](https://github.com/readmeio/api-explorer/commit/c19ac42))
* Whitespace ([e406d63](https://github.com/readmeio/api-explorer/commit/e406d63))
* Whitespace ([15f083f](https://github.com/readmeio/api-explorer/commit/15f083f))
* Whoops. Fix the build ([184ca88](https://github.com/readmeio/api-explorer/commit/184ca88))
* Wire examplesTabs and result Tabs with state from parent comp ([efdf9a0](https://github.com/readmeio/api-explorer/commit/efdf9a0))
