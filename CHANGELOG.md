# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.1.12](https://github.com/Quadrats/quadrats/compare/v1.1.11...v1.1.12) (2026-12-08)

### Bug Fixes

- **html-deserializer:** ignore blank texts between top-level blocks ([7a66bdf](https://github.com/Quadrats/quadrats/commit/7a66bdf700c7958a594c1d22addafb1b8799c322))
- **html-deserializer:** keep internal paste fidelity and filter unsafe link protocols ([0ab9617](https://github.com/Quadrats/quadrats/commit/0ab961792b689a61bfa401d117bf309f81b4f87f))
- **html-deserializer:** keep non-breaking spaces and preformatted text ([3802ef3](https://github.com/Quadrats/quadrats/commit/3802ef3c7e031b13650620eb087aa5740f96b813))
- **html-deserializer:** let inline font-weight override the bold mark ([c0b8b95](https://github.com/Quadrats/quadrats/commit/c0b8b95b7b221380612b71dbe51b2936e496c54b))
- **html-deserializer:** look up tag handlers by own properties only ([cd8895d](https://github.com/Quadrats/quadrats/commit/cd8895dcd29e89830aecca12f73d2f54e99dce73))
- **html-deserializer:** type nodes by quadrats core types for the package build ([d75457a](https://github.com/Quadrats/quadrats/commit/d75457a94f90858c81e48c6264597e677479b85b))
- **html-deserializer:** use the table caption as the table title ([f368eab](https://github.com/Quadrats/quadrats/commit/f368eab64407a21c37c4e06cf148c6b675d685a1))
- **html-deserializer:** wrap top-level inline nodes mixed with blocks ([549ee5b](https://github.com/Quadrats/quadrats/commit/549ee5bad7a962f4380fafe1e41f4203049ea4c8))
- **react/embed:** keep the embed when the edited input cannot be parsed ([22e2276](https://github.com/Quadrats/quadrats/commit/22e2276fc1a13bf8f305017823139f5ff6167e15))

### Features

- **embed:** accept embed map html for google map embeds ([e3b445d](https://github.com/Quadrats/quadrats/commit/e3b445d03c52af51f9d7b2891b7d0fb9698c6abd))
- **embed:** add google map embed strategy and renderers ([063b4b3](https://github.com/Quadrats/quadrats/commit/063b4b310b5fe04b28db0ea49724df4d364a5426))
- **html-deserializer:** add toolbar icon to import pasted html source ([a3b8a8d](https://github.com/Quadrats/quadrats/commit/a3b8a8d284f9b5ec6d924f1a42bb93d1065c0b8c))
- **html-deserializer:** deserialize pasted html into editor fragment ([baf112d](https://github.com/Quadrats/quadrats/commit/baf112dc0b0b0779269ed25740d61204409d05f4))
- **html-deserializer:** deserialize tables, captions and mark highlights ([34239a0](https://github.com/Quadrats/quadrats/commit/34239a04518a97846cae078186a6fb9704b23642))
- **list:** allow nested first list item to indent deeper on tab ([054fa87](https://github.com/Quadrats/quadrats/commit/054fa877d2ac6ed9306b4d5c7285bcf16bb4c3b0))
- **locales:** add the editor escape hint for screen readers ([8a03a99](https://github.com/Quadrats/quadrats/commit/8a03a99b8860d92896a1a49fdb9dd36dd1fad5d8))
- **react/indent:** add createOnKeyDownIndent for tab/shift+tab space indentation ([c49256f](https://github.com/Quadrats/quadrats/commit/c49256fcba4fc5803a50e88ce1b8be5110e06367))
- **react:** leave the editor by Escape then Tab ([5ac2bb2](https://github.com/Quadrats/quadrats/commit/5ac2bb2f465a85b14d839eda4f94978cb3f453ac))

## [1.1.11](https://github.com/Quadrats/quadrats/compare/v1.1.10...v1.1.11) (2026-02-21)

### Bug Fixes

- **common/file-uploader:** handle non-success status by removing node instead of throwing ([d439729](https://github.com/Quadrats/quadrats/commit/d439729d62304950d8fe7141e2fde761a45b8743))

## [1.1.10](https://github.com/Quadrats/quadrats/compare/v1.1.9...v1.1.10) (2026-02-13)

### Bug Fixes

- **stories:** local file uploader ([72ec003](https://github.com/Quadrats/quadrats/commit/72ec003208a344c71767971e7f1353e988c98def))

### Features

- **common/file-uploader:** give onerror type ([f8aa22b](https://github.com/Quadrats/quadrats/commit/f8aa22be43a6464aea0199c2d991ac604b12d6de))
- **common/file-uploader:** remove element when upload failed ([ea817d2](https://github.com/Quadrats/quadrats/commit/ea817d23e179088f8bbeaf96eba34872da713653))
- **common/file-uploader:** trigger onerror ([bee482b](https://github.com/Quadrats/quadrats/commit/bee482ba329dedf364962e680369465216c09f9c))
- **react/file-uploader:** onError config ([3ca968a](https://github.com/Quadrats/quadrats/commit/3ca968aa508926461e237fe1a466d45421030ad8))
- **react/image:** onError config ([764c11b](https://github.com/Quadrats/quadrats/commit/764c11b159fe6202225027125752b826ab2103e9))

## [1.1.9](https://github.com/Quadrats/quadrats/compare/v1.1.8...v1.1.9) (2025-12-26)

**Note:** Version bump only for package quadrats

## [1.1.8](https://github.com/Quadrats/quadrats/compare/v1.1.7...v1.1.8) (2025-12-24)

### Bug Fixes

- **react/image:** backspace behavior [#86](https://github.com/Quadrats/quadrats/issues/86)evz23z1 ([2c59865](https://github.com/Quadrats/quadrats/commit/2c59865df675731581671e9c6b90dcd8b2200f83)), closes [#86evz23z1](https://github.com/Quadrats/quadrats/issues/86evz23z1)

## [1.1.7](https://github.com/Quadrats/quadrats/compare/v1.1.6...v1.1.7) (2025-11-21)

### Bug Fixes

- **common/accordion:** with of accordion ([f9253a0](https://github.com/Quadrats/quadrats/commit/f9253a05945c1f09f6a49628cc6616e8f4b8aaf5))
- **common/table:** with of table ([106d50e](https://github.com/Quadrats/quadrats/commit/106d50eb8c3ff88aba715e602d2149f83a808c31))
- **react/blockquote:** behavior of Backspace event ([a3b874c](https://github.com/Quadrats/quadrats/commit/a3b874c92529d2541b98d67f364a02f8f1745287))

### Features

- **common/blockquote:** normalizeNode ([bb99095](https://github.com/Quadrats/quadrats/commit/bb990956a1829652048321038098d60bb72cbcfa))

## [1.1.6](https://github.com/Quadrats/quadrats/compare/v1.1.5...v1.1.6) (2025-11-14)

### Bug Fixes

- **react/table:** hide delete action when remain one column/row, [#86](https://github.com/Quadrats/quadrats/issues/86)evedezr ([f0dd808](https://github.com/Quadrats/quadrats/commit/f0dd8080e19a3b31d3f02b8a544d855b71eede78))

## [1.1.5](https://github.com/Quadrats/quadrats/compare/v1.1.4...v1.1.5) (2025-11-04)

### Bug Fixes

- **common/file-uploader:** insert file-uploader ([0def12f](https://github.com/Quadrats/quadrats/commit/0def12f170c9e39ce7d9bbd43e4e34cb962b842c))
- **common:** insert card/carousel/embed/file-uploader ([488588f](https://github.com/Quadrats/quadrats/commit/488588f317274730228d7bcb9f6cada72f4b93e9))
- **react/card:** open card modal ([ad6f9c9](https://github.com/Quadrats/quadrats/commit/ad6f9c96afdb5a1c47abfbbf80c04f311fef8251))
- **react/card:** reduce value after confirm ([c69ab79](https://github.com/Quadrats/quadrats/commit/c69ab79dbb878f8b05b24dd69b7751518bb06f1a))
- **react/carousel:** carousel input issue ([3fb07de](https://github.com/Quadrats/quadrats/commit/3fb07deecb38e07ee13fef55d5ed614069db186e))
- **react/carousel:** open carousel modal ([f5a2b32](https://github.com/Quadrats/quadrats/commit/f5a2b324935d034d0bac5b226b36cb619bc7b903))
- **react/embed:** open embed modal ([74d9d3d](https://github.com/Quadrats/quadrats/commit/74d9d3d87e18a30d38b26f96cc60e5ff48465fe7))
- **react/embed:** reduce value after confirm ([e6895c0](https://github.com/Quadrats/quadrats/commit/e6895c0d3b89311fae22d5bb43caa2dd69529518))
- **react/table:** add key on table component to calc width correctly ([b37aaea](https://github.com/Quadrats/quadrats/commit/b37aaeabc1dd734805a4b870bb533fa9dd2192a9))
- **react:** init card modal when close ([6bb09a9](https://github.com/Quadrats/quadrats/commit/6bb09a9a536d81e2f18a0d72d473a2508ef1cef7))
- **react:** modal behavior ([d60f0c8](https://github.com/Quadrats/quadrats/commit/d60f0c8cb4a1c3ac79bf07cb18f34afb1a350713))
- **react:** remove placeholder after insert ([5a7a5ee](https://github.com/Quadrats/quadrats/commit/5a7a5ee949683f7d4d1a2c36093ec86f557866ad))

## [1.1.4](https://github.com/Quadrats/quadrats/compare/v1.1.3...v1.1.4) (2025-10-22)

### Bug Fixes

- **common/image:** remove figureType from image element ([814ae36](https://github.com/Quadrats/quadrats/commit/814ae36e1f3f2e7e2a43c2b3bc276433474cb74c))
- **react/image:** parent type of image from props ([ef24181](https://github.com/Quadrats/quadrats/commit/ef241812810db9f8a45d1117e32dc7b0b148326a))

## [1.1.3](https://github.com/Quadrats/quadrats/compare/v1.1.2...v1.1.3) (2025-10-21)

### Bug Fixes

- **react/components:** export image-uploader scss ([a0f5388](https://github.com/Quadrats/quadrats/commit/a0f538828cf1544baaa1dbc51637b83abd69b13a))

## [1.1.2](https://github.com/Quadrats/quadrats/compare/v1.1.1...v1.1.2) (2025-10-20)

**Note:** Version bump only for package quadrats

## [1.1.1](https://github.com/Quadrats/quadrats/compare/v1.1.0...v1.1.1) (2025-10-17)

### Bug Fixes

- **common/table:** fix table backspace behavior ([2d1aef8](https://github.com/Quadrats/quadrats/commit/2d1aef83fce95a4a9e5d02d2fef4a447e4725269))
- **react/table:** convert to percentage mode when unpin, [#86](https://github.com/Quadrats/quadrats/issues/86)ev69pxh ([389b01f](https://github.com/Quadrats/quadrats/commit/389b01f3e22b4586b91a0d20549f0d8368755f6e)), closes [#86ev69](https://github.com/Quadrats/quadrats/issues/86ev69)
- **react/table:** ensure width total is 100%, [#86](https://github.com/Quadrats/quadrats/issues/86)ev69prr ([3648656](https://github.com/Quadrats/quadrats/commit/3648656c8f2320c34cf6eece16a9b47b3ce385a0)), closes [#86ev69](https://github.com/Quadrats/quadrats/issues/86ev69)
- **react/table:** fix table copy pinned column width bug, [#86](https://github.com/Quadrats/quadrats/issues/86)ev6a2f9 ([d92a90d](https://github.com/Quadrats/quadrats/commit/d92a90dec077c40c7868b70181400d6f3a18763f)), closes [#86ev6a2f9](https://github.com/Quadrats/quadrats/issues/86ev6a2f9)
- **react/table:** fix table pinned column resize bug, [#86](https://github.com/Quadrats/quadrats/issues/86)ev69uy4 ([d113264](https://github.com/Quadrats/quadrats/commit/d113264db58e630f685aac7ff8c7c3c1a496317b)), closes [#86ev69uy4](https://github.com/Quadrats/quadrats/issues/86ev69uy4)
- **react/table:** fix table pinned column widths bug ([ebb0dee](https://github.com/Quadrats/quadrats/commit/ebb0dee9428ff882f5a9445fb5cdefbe7c58cac7))
- **react/table:** fix title column to pinned column width bugs, [#86](https://github.com/Quadrats/quadrats/issues/86)ev69pqe ([ee9529e](https://github.com/Quadrats/quadrats/commit/ee9529e902b761fe8424a38fa7940ad7ef156afc)), closes [#86ev69](https://github.com/Quadrats/quadrats/issues/86ev69)
- **react/table:** fix typings for build ([4db7439](https://github.com/Quadrats/quadrats/commit/4db74398897bb8b9e70c8f074b0bea7e5535a83e))

### Features

- **icons:** add table move icons ([1ebbc40](https://github.com/Quadrats/quadrats/commit/1ebbc404740122db7711d6424f70f40ba349086f))
- **react/table:** add title for drag button ([cc25e80](https://github.com/Quadrats/quadrats/commit/cc25e808ea45f545a791829ff3e3f1bef12838ea))
- **react/table:** drag n drop feature, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf5ww ([1e20f81](https://github.com/Quadrats/quadrats/commit/1e20f818e8c13d1d573ab79977ca459d731e4f00)), closes [#86eurf5](https://github.com/Quadrats/quadrats/issues/86eurf5)
- **react/table:** optimize table drag feature, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf5ww ([991f429](https://github.com/Quadrats/quadrats/commit/991f42970edd961e34c390d00cd32dabeeb2b669)), closes [#86eurf5](https://github.com/Quadrats/quadrats/issues/86eurf5)
- **react/table:** remove swap cell feature, [#86](https://github.com/Quadrats/quadrats/issues/86)ev69pfw ([e0c7a15](https://github.com/Quadrats/quadrats/commit/e0c7a15dcef60b7ce40986fdcf11b2ac9153a43c)), closes [#86ev69](https://github.com/Quadrats/quadrats/issues/86ev69)
- **react/table:** swap column/row/cell feature, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf5ne, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf5yd ([dd84d93](https://github.com/Quadrats/quadrats/commit/dd84d935c1e56ca6449326f308e09b95e9de1610)), closes [#86eurf5](https://github.com/Quadrats/quadrats/issues/86eurf5) [#86eurf5](https://github.com/Quadrats/quadrats/issues/86eurf5)

# [1.1.0](https://github.com/Quadrats/quadrats/compare/v1.0.0...v1.1.0) (2025-10-14)

### Bug Fixes

- **common/blockquote:** block invalid types ([5266805](https://github.com/Quadrats/quadrats/commit/52668056d641f97bc2140879be462de9ab551f9b))
- **common/file-uploader:** block file uploader when in invalid entry ([60183a5](https://github.com/Quadrats/quadrats/commit/60183a5b8dcf4643b0df00d7c65d7aee1c3dfd23))
- **common/table:** create paragraph after table ([747c2f2](https://github.com/Quadrats/quadrats/commit/747c2f2ad753474d47c6d4e75addb62ce7c1804a))
- **common/table:** fix copy & paste excel table content, [#86](https://github.com/Quadrats/quadrats/issues/86)ev1z1xh ([5a4b56c](https://github.com/Quadrats/quadrats/commit/5a4b56c5bf3c6a981a7f09c7a6bf3fe0c610988c)), closes [#86ev1z1](https://github.com/Quadrats/quadrats/issues/86ev1z1)
- **common/table:** fix copy & paste table cell text ([3ee7514](https://github.com/Quadrats/quadrats/commit/3ee751484c3f80902c14f23780248cc93ef68bf0))
- **common/table:** fix table build error ([bc87353](https://github.com/Quadrats/quadrats/commit/bc87353a1ecc64fd19be3604386c25814635a533))
- **common/table:** limit table cell children types, [#86](https://github.com/Quadrats/quadrats/issues/86)eux4g8e ([602585b](https://github.com/Quadrats/quadrats/commit/602585b73fb3dd5dbb836d0689f73843c2fd730e)), closes [#86eux4g8](https://github.com/Quadrats/quadrats/issues/86eux4g8)
- **react/table:** clear any focus and selection when resizing, [#86](https://github.com/Quadrats/quadrats/issues/86)ev4xaen ([839a3e2](https://github.com/Quadrats/quadrats/commit/839a3e22179210bfc4118d35cc3e9a0b5ee9b174)), closes [#86ev4](https://github.com/Quadrats/quadrats/issues/86ev4)
- **react/table:** fix action button position calculation ([19f5193](https://github.com/Quadrats/quadrats/commit/19f5193d8501006d1aaae7bd0294b1743988549e))
- **react/table:** fix border collapse ([c3e7891](https://github.com/Quadrats/quadrats/commit/c3e7891fb830cc87b1b3ea3bbf3c438f939e1f18))
- **react/table:** fix react table build error ([1e81626](https://github.com/Quadrats/quadrats/commit/1e816269b45d97d408ba97a21605769ce4355cb7))
- **react/table:** fix table scroll position calculation ([17469d0](https://github.com/Quadrats/quadrats/commit/17469d00ea6d415fbbd664150b1a6a11d9867797))
- **react/table:** implement clickaway for column/row actions, [#86](https://github.com/Quadrats/quadrats/issues/86)ev32c08 ([22a6a53](https://github.com/Quadrats/quadrats/commit/22a6a53399507cb17d3e402351067f1d8fadb61f)), closes [#86ev32c08](https://github.com/Quadrats/quadrats/issues/86ev32c08)
- **react/table:** remove unused props ([6b8f2d7](https://github.com/Quadrats/quadrats/commit/6b8f2d7e9f7abccb1bb77c4d740b58830a6bffa8))
- **react/table:** size indicators layout correction ([f24d2ec](https://github.com/Quadrats/quadrats/commit/f24d2ec8f7e71013c67b04c12f0af7be09ed8522))
- **react/table:** table resize correction ([0d73367](https://github.com/Quadrats/quadrats/commit/0d733676c7a2aac880c620d644c10010257f8ad7))
- **utils:** fix previous path finding error ([0c0110d](https://github.com/Quadrats/quadrats/commit/0c0110da4955819620065678833265750a72e022))

### Features

- **common/table:** add align for table ([124f0fd](https://github.com/Quadrats/quadrats/commit/124f0fdb60fb42d6a8415369dd902049467a65ae))
- **common/table:** add columnWidths for table ([f8bd57f](https://github.com/Quadrats/quadrats/commit/f8bd57f69d48d568bae18d5380238122b8605149))
- **common/table:** add constants ([a35b84a](https://github.com/Quadrats/quadrats/commit/a35b84aeab564e0629beac999c297995db661b4f))
- **common/table:** add normalizeNode for table ([3d54d54](https://github.com/Quadrats/quadrats/commit/3d54d5418aa57f1a84d0cc760b7e17542cbbff62))
- **common/table:** add treatAsTitle boolean inside table element ([bb75d3c](https://github.com/Quadrats/quadrats/commit/bb75d3cae8cb4e47f1b79bedf731ea02ffc7f157))
- **common/table:** add utils ([b6c495c](https://github.com/Quadrats/quadrats/commit/b6c495c163f3a8418694b8fecf5a20b9c532ed20))
- **common/table:** create paragraph as table cell children ([053435e](https://github.com/Quadrats/quadrats/commit/053435e33e222399823afc1c88242a71cb8a0565))
- **common/table:** first implement for common table ([7a546db](https://github.com/Quadrats/quadrats/commit/7a546dbbd075ad56ee455b338a942c3e78899a62))
- **common/table:** implement moveToRowAbove and moveToRowBelow ([b51f835](https://github.com/Quadrats/quadrats/commit/b51f835b32906bc1f3b80e6d97fb01dcb8b706ae))
- **common/table:** moveToNextCell logic fix, [#86](https://github.com/Quadrats/quadrats/issues/86)eurewuv ([2acd81f](https://github.com/Quadrats/quadrats/commit/2acd81f7d18557308d852be4c79e1ef07d3bc024))
- **common/table:** record scrollPosition and fix title deletion ([6a60f44](https://github.com/Quadrats/quadrats/commit/6a60f44d0535f31f15bea361563d38d0cd4dbe07))
- **common/table:** table body and cursor moving ([eda79e7](https://github.com/Quadrats/quadrats/commit/eda79e783ee3e27a0640e03864eaaf31f89a53bc))
- **common/table:** table shift with arrow selection ([60d3bc7](https://github.com/Quadrats/quadrats/commit/60d3bc7700a016b1c96d78baa1e944963bfedca0))
- **icons/table:** table icon ([32e4040](https://github.com/Quadrats/quadrats/commit/32e40409cb954d08ec4dc509b2f0d889a3c1f361))
- **icons:** add copy icon ([653b87b](https://github.com/Quadrats/quadrats/commit/653b87ba6cd928883f6c173ce65186ccf14c5f13))
- **icons:** add drag icons ([f88cbc6](https://github.com/Quadrats/quadrats/commit/f88cbc6c626e3efb76236ad667a159551ff9ef2f))
- **icons:** add table column/row add icon ([49881b5](https://github.com/Quadrats/quadrats/commit/49881b5c27154ee18f1e7ffd58756371834583bd))
- **icons:** add table remove title icons ([f370506](https://github.com/Quadrats/quadrats/commit/f370506431f25d7718dc797170be649ee559b95e))
- **icons:** add table set column/row title icons ([5a67c0d](https://github.com/Quadrats/quadrats/commit/5a67c0dd4f65d717b82823aa0a9851bef2768080))
- **react/table:** add column/row action btn ([ad6b615](https://github.com/Quadrats/quadrats/commit/ad6b615dfdc55e9902edbabe60aa750dd5e10e9b))
- **react/table:** add table cell hover show action btn ([1abb9e5](https://github.com/Quadrats/quadrats/commit/1abb9e5046f11d4ecaa1a8a325d01e104c832019))
- **react/table:** add table scroll container and use portal to render actions ([efde3a8](https://github.com/Quadrats/quadrats/commit/efde3a8eb8233692c6dc178b56e8582badf81075))
- **react/table:** change paragraph type only for cell selection, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf636 ([c834179](https://github.com/Quadrats/quadrats/commit/c834179c1d076595d81bbb9f5e3d78a82e1884be)), closes [#86eurf636](https://github.com/Quadrats/quadrats/issues/86eurf636)
- **react/table:** create new column/row on selection, [#86](https://github.com/Quadrats/quadrats/issues/86)eurexrf, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf0pm ([54dccae](https://github.com/Quadrats/quadrats/commit/54dccae61989e32814b9e018649c0f7b22c35fa9)), closes [#86eurf0](https://github.com/Quadrats/quadrats/issues/86eurf0)
- **react/table:** create paragraph as table cell children and fix list type enter ([f31e521](https://github.com/Quadrats/quadrats/commit/f31e521e1471bdce17890245272217c4b6e09cb0))
- **react/table:** create table with default settings, [#86](https://github.com/Quadrats/quadrats/issues/86)eurewxb ([0da7965](https://github.com/Quadrats/quadrats/commit/0da796525add657f3a304305ec629462ce4b2cfc))
- **react/table:** first implement for react/table ([a3e8a40](https://github.com/Quadrats/quadrats/commit/a3e8a404e781f7586d4cb4a3d369c538e9c99147))
- **react/table:** highlight relative cell border when selection ([ce3e0c5](https://github.com/Quadrats/quadrats/commit/ce3e0c548990573435e59e3953150e294a0f2c4b))
- **react/table:** implement resize feature ([d80b10b](https://github.com/Quadrats/quadrats/commit/d80b10ba8ee1a5eb31ddcd31ac275e0a9f6183df))
- **react/table:** implement table cell ArrowUp and ArrowDown, [#86](https://github.com/Quadrats/quadrats/issues/86)eurewy3 ([9006727](https://github.com/Quadrats/quadrats/commit/9006727dcd9b5afb51ca919b7d9591282dc3929d)), closes [#86eurewy3](https://github.com/Quadrats/quadrats/issues/86eurewy3)
- **react/table:** implement table copy feature, [#86](https://github.com/Quadrats/quadrats/issues/86)eut757h ([b27a593](https://github.com/Quadrats/quadrats/commit/b27a593cadb4332724e08ed5d6fab808259ca7e7)), closes [#86eut757](https://github.com/Quadrats/quadrats/issues/86eut757)
- **react/table:** implement table serializer ([a797248](https://github.com/Quadrats/quadrats/commit/a7972484f2aad825f87c43efda30aec0c9138627))
- **react/table:** implement table set as title feature ([6b9eeee](https://github.com/Quadrats/quadrats/commit/6b9eeee1771febadd6f38f5eba697fbb4715b895)), closes [#86eurf3](https://github.com/Quadrats/quadrats/issues/86eurf3) [#86eurf3t3](https://github.com/Quadrats/quadrats/issues/86eurf3t3) [#86](https://github.com/Quadrats/quadrats/issues/86) [#86eurf1](https://github.com/Quadrats/quadrats/issues/86eurf1)
- **react/table:** implement table shift with arrow feature, [#86](https://github.com/Quadrats/quadrats/issues/86)eurewy3 ([72597af](https://github.com/Quadrats/quadrats/commit/72597af38b0e7cd85dbc5b781964dc69cb92da17)), closes [#86eurewy3](https://github.com/Quadrats/quadrats/issues/86eurewy3)
- **react/table:** implement whole table selection and delete, [#86](https://github.com/Quadrats/quadrats/issues/86)eurfpvb ([cb68f6f](https://github.com/Quadrats/quadrats/commit/cb68f6fb87e5a9b54b5a5d9c3a67ccdf87f1000a))
- **react/table:** integrate pinned with all actions ([91c661e](https://github.com/Quadrats/quadrats/commit/91c661ede7f91ce1a6c6df3e11d6c37e985225f7))
- **react/table:** limited title and headers ([6debf5b](https://github.com/Quadrats/quadrats/commit/6debf5b38e20ebb57fd7f75559d43a522939473a))
- **react/table:** pinned/unpinned action icon ([c6b70c4](https://github.com/Quadrats/quadrats/commit/c6b70c43cc24c0fe640d3a461de4294e44fd8e6d))
- **react/table:** pinned/unpinned feature and actions refactor ([a4d91be](https://github.com/Quadrats/quadrats/commit/a4d91be8cf9499e94e9eceecadcf3f7b3bec38d4))
- **react/table:** pinned/unpinned feature with cross tested ([8a73435](https://github.com/Quadrats/quadrats/commit/8a734356446ec3e79def52b90dd394bcdff9bf16))
- **react/table:** pinned/unpinned styling correction ([c184233](https://github.com/Quadrats/quadrats/commit/c1842337a98381c5f4bb1c379768e15defad71fe))
- **react/table:** prevent selection toolbar collapse with focus toolbar ([19d5133](https://github.com/Quadrats/quadrats/commit/19d51337cea60a2797f2f0c6eb36b8b4faf07ddf))
- **react/table:** remove backward logic ([451e029](https://github.com/Quadrats/quadrats/commit/451e0292ffb7464db76fc6d3b7653aa5b695ac38))
- **react/table:** resize feature ([de18a4c](https://github.com/Quadrats/quadrats/commit/de18a4c85e639099f6078030e934d3ce5d88e3e0))
- **react/table:** resize feature optimize and correction ([5919c74](https://github.com/Quadrats/quadrats/commit/5919c7406eb59d3e84ee306bdcf2f3a191cb6e19))
- **react/table:** resize percentage cells, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf5bt ([1287131](https://github.com/Quadrats/quadrats/commit/12871319896ef1aab88b5262aa207a7378501e73)), closes [#86eurf5](https://github.com/Quadrats/quadrats/issues/86eurf5)
- **react/table:** set align for column or table, [#86](https://github.com/Quadrats/quadrats/issues/86)eurfpgt, [#86](https://github.com/Quadrats/quadrats/issues/86)eurfprb ([66f9da5](https://github.com/Quadrats/quadrats/commit/66f9da580a41af62b53d3c07029706568007e782))
- **react/table:** set row/column typography type, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf636, [#86](https://github.com/Quadrats/quadrats/issues/86)eurf688 ([8071658](https://github.com/Quadrats/quadrats/commit/80716582f05bd56b78ef841a1238d7e9b24498e4)), closes [#86eurf636](https://github.com/Quadrats/quadrats/issues/86eurf636) [#86eurf688](https://github.com/Quadrats/quadrats/issues/86eurf688)
- **react/table:** show row/column control when hovering on same col/row ([e043ce4](https://github.com/Quadrats/quadrats/commit/e043ce4168af78ec49a83985a37d066a70309d32))
- **react/table:** table cell focus state, [#86](https://github.com/Quadrats/quadrats/issues/86)eurewy3 ([e1585ce](https://github.com/Quadrats/quadrats/commit/e1585ce47fc8a8cad302136ff1d733724df116a3)), closes [#86eurewy3](https://github.com/Quadrats/quadrats/issues/86eurewy3)
- **react/table:** table selection with delete ([1c956db](https://github.com/Quadrats/quadrats/commit/1c956db354b447320eca0442ac65d0525fd56904)), closes [#86](https://github.com/Quadrats/quadrats/issues/86) [#86eurfq11](https://github.com/Quadrats/quadrats/issues/86eurfq11) [#86eurfq2](https://github.com/Quadrats/quadrats/issues/86eurfq2)
- **react/table:** unlimit table rows ([16bc548](https://github.com/Quadrats/quadrats/commit/16bc5483043c21ba636954d21599e42acf5528fd))
- **react/toolbar:** inline toolbar add onClickAway prop ([215ac1d](https://github.com/Quadrats/quadrats/commit/215ac1d9308963f026c6d3fc1f1029b4e6bf9c40))
- **react/toolbar:** inline toolbar allow style customize ([4801510](https://github.com/Quadrats/quadrats/commit/4801510b3241c77e2a2a5949f9e044b922d611bf))
- remove tanstack react table ([60130e7](https://github.com/Quadrats/quadrats/commit/60130e7d23e534d74741d5feb03444391b8ecd3b))
- **storybook:** add table example ([84da402](https://github.com/Quadrats/quadrats/commit/84da4022222b0450dfca6c4365dc47f29e73f90d))

# [1.0.0](https://github.com/Quadrats/quadrats/compare/v0.7.8...v1.0.0) (2025-10-14)

### Bug Fixes

- **common/accordion:** accordion can not in accordion ([e57c96d](https://github.com/Quadrats/quadrats/commit/e57c96de537c3f7e475694c0ef6af9156073b404))
- **common/accordion:** build issue ([58ce9e9](https://github.com/Quadrats/quadrats/commit/58ce9e96768da7cbc7155b0473cb82b45b77032c))
- **common/accordion:** const naming ([5a8d2de](https://github.com/Quadrats/quadrats/commit/5a8d2de76feb47d49d29a514d183e431c400d8a2))
- **common/accordion:** fix mapping same key issue ([ea65f08](https://github.com/Quadrats/quadrats/commit/ea65f08c0b12890ec4b4ecb3b2a63351bcacce7d))
- **common/accordion:** fix typings ([7e95d1a](https://github.com/Quadrats/quadrats/commit/7e95d1a8e44fd96a9196d26c6e53f129bac8a311))
- **common/accordion:** type issue ([fb39b62](https://github.com/Quadrats/quadrats/commit/fb39b6204d688571573a85df1f5741941b4f152d))
- **common/align:** fix align build error ([c24b8ac](https://github.com/Quadrats/quadrats/commit/c24b8ac8688b5123ae09c2f5556809304e083c49))
- **common/card:** default types constants ([5ac55d9](https://github.com/Quadrats/quadrats/commit/5ac55d9fbe671ed50b60da3a80039f2cdc9963a4))
- **common/card:** normalizeNode card [#86](https://github.com/Quadrats/quadrats/issues/86)eudm362 ([ab6bb41](https://github.com/Quadrats/quadrats/commit/ab6bb412e6a1883ff5f34df12bfcb5eaaabe8c0a)), closes [#86eudm362](https://github.com/Quadrats/quadrats/issues/86eudm362)
- **common/carousel:** default types constants ([d01eb23](https://github.com/Quadrats/quadrats/commit/d01eb231f5b97c08ae6e31dae1bc68d811469b41))
- **common/carousel:** normalizeNode carousel ([aba947c](https://github.com/Quadrats/quadrats/commit/aba947cc0da8d5bae0417981b45c64d731f02264))
- **common/embed:** default types constants ([c3dd8cf](https://github.com/Quadrats/quadrats/commit/c3dd8cfb905e9a6882790fe2cc14e42a47d5ce45))
- **common/paragraph:** fix paragraph typings ([e746924](https://github.com/Quadrats/quadrats/commit/e746924dfff2a5b281d74f3a95b05fec5bde70c8))
- **core/typings:** add missing semicon ([938b901](https://github.com/Quadrats/quadrats/commit/938b9010b82052230269c4d9239e97c9bb4f510f))
- **react/accordion:** enter key event issue ([27dca41](https://github.com/Quadrats/quadrats/commit/27dca41e007d965215c64f0a60e8f41a02a9ddb2))
- **react/accordion:** export components ([d21d54a](https://github.com/Quadrats/quadrats/commit/d21d54a9c3dcb63ffa6d15272bca1dcd561057a5))
- **react/accordion:** fix accordion keyboard behavior ([97a3ea3](https://github.com/Quadrats/quadrats/commit/97a3ea3d8576599a3e4ec37f3b31ff7d1fde1f17))
- **react/accordion:** key event issue ([9178a02](https://github.com/Quadrats/quadrats/commit/9178a0295c44facb3d5b835de189935a2c0795f8))
- **react/card:** card word break issue [#86](https://github.com/Quadrats/quadrats/issues/86)eudkz9q ([9c36a5b](https://github.com/Quadrats/quadrats/commit/9c36a5b4e5872611362f671e6f9279fd4fb677d6)), closes [#86eudkz9](https://github.com/Quadrats/quadrats/issues/86eudkz9)
- **react/carousel:** carousel item css ([67f0c43](https://github.com/Quadrats/quadrats/commit/67f0c43fae492bbd16d9efe8a9fe4c19da1e9021))
- **react/carousel:** carousel modal behavior ([66b23a8](https://github.com/Quadrats/quadrats/commit/66b23a84751e33801c3f409f408ee8d2d1328e57))
- **react/carousel:** carousel style ([c6b1cf5](https://github.com/Quadrats/quadrats/commit/c6b1cf50ef98e883349908d1eaf6295d3b616e42))
- **react/carousel:** drop zone behavior ([215987b](https://github.com/Quadrats/quadrats/commit/215987b54231c82c242069566ad425b37d570ff0))
- **react/carousel:** export CarouselPlaceholder ([33b77c9](https://github.com/Quadrats/quadrats/commit/33b77c9c9cff30d4fb621d98986c180cbffe3d67))
- **react/carousel:** grid css ([20fe0ae](https://github.com/Quadrats/quadrats/commit/20fe0ae7e7b1dc4ba6b721a4da97e0ad9e8177f5))
- **react/carousel:** typings ([318b56b](https://github.com/Quadrats/quadrats/commit/318b56bce6b523853224e95fdfe8dbc0459b513f))
- **react/carousel:** typings ([4351db3](https://github.com/Quadrats/quadrats/commit/4351db3349fde38841919754fa3b2fe7ce86f82b))
- **react/components:** fix button style on dark mode ([686e109](https://github.com/Quadrats/quadrats/commit/686e1090a724098a567d94a74103e4a722000c7a))
- **react/components:** fix import path of modal ([d3c7fdf](https://github.com/Quadrats/quadrats/commit/d3c7fdf133617e03c348f33a5eed2ff20e0cf75e))
- **react/components:** fix input and textarea styles on dark mode ([94ba9ca](https://github.com/Quadrats/quadrats/commit/94ba9caba9b41205b2f44f9d80e5636072b945ad))
- **react/components:** fix modal style on dark mode ([db22e4a](https://github.com/Quadrats/quadrats/commit/db22e4a422a837d418699d8332068c8c738879e7))
- **react/components:** modal build issue ([1fe6358](https://github.com/Quadrats/quadrats/commit/1fe6358df391eac74c2cdb155fc4af2580470607))
- **react/components:** modal layout ([596b87c](https://github.com/Quadrats/quadrats/commit/596b87c46fd9ab474af882822eeb3f350ecbf4ff))
- **react/components:** modal layout ([432b021](https://github.com/Quadrats/quadrats/commit/432b021d413101b83032e28b4b86656179c0f5f6))
- **react/divider:** css ([deb7da8](https://github.com/Quadrats/quadrats/commit/deb7da8aa572d8ca32959d967841b757bc2271c9))
- **react/divider:** layout and default jsx serialzer ([66059eb](https://github.com/Quadrats/quadrats/commit/66059eb18399ce2778a762ed145cc042157a8da1))
- **react/embed:** better condition to open embed modal ([b3aa75c](https://github.com/Quadrats/quadrats/commit/b3aa75cf8438158f16901f8d548ca2f8674110d6))
- **react/embed:** makesure render function is exist ([64dce76](https://github.com/Quadrats/quadrats/commit/64dce76ecd122a7ea6cccc07fb0346658f323efe))
- **react/image:** better import path ([aca0893](https://github.com/Quadrats/quadrats/commit/aca0893be3dbdfe7c97f7fca34cbbabc78153a49))
- **react/image:** fix editor paste behavior when have uploadOptions ([779f13b](https://github.com/Quadrats/quadrats/commit/779f13b0605258279787cd61eaf5141e08ba9562))
- **react/image:** style of image caption ([620fc2f](https://github.com/Quadrats/quadrats/commit/620fc2fb45c5136911a6a2e79f6df10206ad61f4))
- **react/paragraph:** fix react paragraph build error ([d690f40](https://github.com/Quadrats/quadrats/commit/d690f40b1fd782089309ce28907c5b1cef5822dc))
- **react/toolbar:** group toolbar icons ([c014f72](https://github.com/Quadrats/quadrats/commit/c014f7220b3e6a548c5355a3b7c10c9d73f24eeb))
- **react/toolbar:** group toolbar icons ([71f1d66](https://github.com/Quadrats/quadrats/commit/71f1d664d33675d9dcd975e679315347b901343f))
- **react/toolbar:** import issue ([874ae8f](https://github.com/Quadrats/quadrats/commit/874ae8fa18a9aa68414aebc2534618aef346e191))
- **react/toolbar:** inline-toolbar is not contentEditable ([0694d3f](https://github.com/Quadrats/quadrats/commit/0694d3f9a6f4067bab10179663f69cfc27489019))
- **react/toolbar:** input style in fixed ([b77d87f](https://github.com/Quadrats/quadrats/commit/b77d87fc1be20d207d0290f29dabf9300afc7186))
- **react/toolbar:** input wrapper background color ([1496a5b](https://github.com/Quadrats/quadrats/commit/1496a5b9dcf95bbcb37edfe6bcf7d00fc8602a14))
- **react/toolbar:** style of float toolbar ([370d0b9](https://github.com/Quadrats/quadrats/commit/370d0b9fe00a860ba15b61b1ac5a50e4d04de922))
- **react/toolbar:** toolbar menu style ([d37c797](https://github.com/Quadrats/quadrats/commit/d37c7974212fad51168d625f681f6776ab6aba67))
- **react:** background color ([bfdc122](https://github.com/Quadrats/quadrats/commit/bfdc12202b63c97574beda30f46657932e7a28ad))
- **react:** carousel modal mock upload ([e51478b](https://github.com/Quadrats/quadrats/commit/e51478b5326d2daf76fbdb7c75e3e03891618967))
- **react:** correct css prefix ([cc0a021](https://github.com/Quadrats/quadrats/commit/cc0a021693946d8d0e7450048a907f050f5bc7d9))
- **react:** fix circular deps warning and slate deps warning ([6d78af2](https://github.com/Quadrats/quadrats/commit/6d78af23591debaf9a5c0248d1676d0ce29a7fb9))
- **react:** modal build issue ([8da9a1f](https://github.com/Quadrats/quadrats/commit/8da9a1f07d5ce70674c991a9f0a67a0515f4fdd4))
- **theme:** [@import](https://github.com/import) -> [@use](https://github.com/use) ([5f1190e](https://github.com/Quadrats/quadrats/commit/5f1190e02d8cd61650f93e0a9392193e134d2a02))

### Features

- **common/accordion:** base code ([d6ac3e8](https://github.com/Quadrats/quadrats/commit/d6ac3e8bf6d9f9af23a99f267b55fcbafcafddb5))
- **common/accordion:** create accordion package ([123616c](https://github.com/Quadrats/quadrats/commit/123616c947eb6a2571e2b24ef3000db084c067f1))
- **common/accordion:** insert empty accordion_title and accordion_content ([2dd6a01](https://github.com/Quadrats/quadrats/commit/2dd6a0112ce006672236c3b73b455711b20fc94b))
- **common/accordion:** more methods for accordion ([d24dabc](https://github.com/Quadrats/quadrats/commit/d24dabcea25edb0b227d1f82d5963195a2546a3e))
- **common/accordion:** normalizeNode ([452507a](https://github.com/Quadrats/quadrats/commit/452507a736d7061bc2811ae006551bfc50a3ca72))
- **common/align:** implement align common logic, [#86](https://github.com/Quadrats/quadrats/issues/86)eujua1g ([5515bb3](https://github.com/Quadrats/quadrats/commit/5515bb35229235f603cef3d84995d1e188605668)), closes [#86eujua1](https://github.com/Quadrats/quadrats/issues/86eujua1)
- **common/card:** card common ([a8e699b](https://github.com/Quadrats/quadrats/commit/a8e699bcab67ad687e70a13b1833564466ad55c4))
- **common/card:** card typings ([4d5e4d7](https://github.com/Quadrats/quadrats/commit/4d5e4d7ccd548c28245aada74dd4eb9fb1c0e30a))
- **common/card:** card typings ([cef2e44](https://github.com/Quadrats/quadrats/commit/cef2e4430a04be857640dd735cdac25d81bb287d))
- **common/card:** creat card ([49c7ca0](https://github.com/Quadrats/quadrats/commit/49c7ca0c1b920d4ba206d3b810b085c0eaff0308))
- **common/carousel:** block over limit files ([286def9](https://github.com/Quadrats/quadrats/commit/286def988852d4b7abffceabeb8bf68dfe70bc15))
- **common/carousel:** carousel config ([33f4b71](https://github.com/Quadrats/quadrats/commit/33f4b71febd2f363efd2b8630fd5c34eda676072))
- **common/carousel:** carousel config ([5612aec](https://github.com/Quadrats/quadrats/commit/5612aec097ac74c0de99119faf448df87bd46496))
- **common/carousel:** carousel uploader typings ([0f5dc82](https://github.com/Quadrats/quadrats/commit/0f5dc82e6a9b85d1cb26f2d12a491ba9b02acc1d))
- **common/carousel:** click dot and set active index ([28dccfc](https://github.com/Quadrats/quadrats/commit/28dccfc413bc60194292c0ce6bf2b67409f01ab6))
- **common/carousel:** creaet carousel element ([bf30e70](https://github.com/Quadrats/quadrats/commit/bf30e70a06e71e30dc28ceff12df677aa10f355e))
- **common/carousel:** createCarousel ([ee217c7](https://github.com/Quadrats/quadrats/commit/ee217c716ee23c8a5361e9bb43134625e6e7b1eb))
- **common/carousel:** defined typings and constants ([2104014](https://github.com/Quadrats/quadrats/commit/21040143e59bb9e413c475de90a513a826876ed3))
- **common/carousel:** export createCarousel ([a5a090d](https://github.com/Quadrats/quadrats/commit/a5a090d3870fbc2b5412baaa638aef3ef71e93e0))
- **common/carousel:** give ratio to images component ([71e1c66](https://github.com/Quadrats/quadrats/commit/71e1c66b8407668589e7af789acd32889c3e7cd9))
- **common/carousel:** give ratio to placeholder ([3395745](https://github.com/Quadrats/quadrats/commit/33957459b48154cb5e845ad267326194c88223aa))
- **common/carousel:** insert carousel ([7791925](https://github.com/Quadrats/quadrats/commit/7791925c64563b25da9df3df9700c4fb2f86b895))
- **common/carousel:** show carousel current image ([1e91fdf](https://github.com/Quadrats/quadrats/commit/1e91fdf8d96561801144f83ca2a2b866a0f73167))
- **common/carousel:** slider feature ([28088a9](https://github.com/Quadrats/quadrats/commit/28088a97e4e0c9b9b8f556fbbeadb63d0289f662))
- **common/carousel:** update carousel ([8b7e861](https://github.com/Quadrats/quadrats/commit/8b7e861cb8ae7bf9061e0be3d45a7baa94a39eb4))
- **common/embed:** add align type ([4b5e504](https://github.com/Quadrats/quadrats/commit/4b5e504890aa84b71dc5fb723f2fa32d4087fb36))
- **common/embed:** insert embed placeholder ([8f500e1](https://github.com/Quadrats/quadrats/commit/8f500e15876bd9fc185c8fd99449973462eda820))
- **common/file-uploader:** insert placeholder ([0c8f33c](https://github.com/Quadrats/quadrats/commit/0c8f33c4877c5ec5201a348b596ef8345e1ef153))
- **common/heading:** extended heading type to contain align property ([fe93044](https://github.com/Quadrats/quadrats/commit/fe93044075a76893414d29f727c0980bf838c4d9))
- **common/image:** add align props ([11fcdd3](https://github.com/Quadrats/quadrats/commit/11fcdd3b0a2284936c1b0be30efa313c5eb7c01a))
- **common/list:** add labels props to control list max level ([1703260](https://github.com/Quadrats/quadrats/commit/1703260abd8bd1dd3899e47311ffded336d4337c))
- **common/paragraph:** common paragraph ([640ecae](https://github.com/Quadrats/quadrats/commit/640ecae6457d50de9b5e62999920245dbdb928e4))
- **common/paragraph:** extended paragraph to contain align property ([424c224](https://github.com/Quadrats/quadrats/commit/424c2247d14f43887051eccebf5cc0499cdbff50))
- **icons:** add accordion icon ([9fea86e](https://github.com/Quadrats/quadrats/commit/9fea86e20a743cc87900cb5f791feef15a0bd15c))
- **icons:** add card icon ([19a8038](https://github.com/Quadrats/quadrats/commit/19a80382bc4c348cd9a64ca79d995dc2f082875e))
- **icons:** add carousel icon ([e4329f0](https://github.com/Quadrats/quadrats/commit/e4329f0c8ad535e32016bd2f5b0c59bab5dc4913))
- **icons:** add check icon ([8dab4a2](https://github.com/Quadrats/quadrats/commit/8dab4a22e60bdc1ef8442e7b28b2d759d48f3b70))
- **icons:** add chevron-right icon ([a44e58a](https://github.com/Quadrats/quadrats/commit/a44e58a82f76166ddfa1dc1ff61949cb8942b1cc))
- **icons:** add edit icon ([05182ab](https://github.com/Quadrats/quadrats/commit/05182ab39a3bd8307de2c45d0294e3a56201cac2))
- **icons:** add icon ([aee7f54](https://github.com/Quadrats/quadrats/commit/aee7f547f30c3b78ca369b9217640604c3885c8e))
- **icons:** add more icon and paragraph icon ([fcf9466](https://github.com/Quadrats/quadrats/commit/fcf946623b296d3e4786293c3ca684130df7bd3b))
- **icons:** add more icons ([c56dd0c](https://github.com/Quadrats/quadrats/commit/c56dd0c98077c5df6291f4d49337f67b55517271))
- **icons:** add plus icon ([27eebb6](https://github.com/Quadrats/quadrats/commit/27eebb6913c2e1aa4c1b2d9577f784e5d29a7dc7))
- **icons:** add trash icon / redesign aligh icons ([a617196](https://github.com/Quadrats/quadrats/commit/a61719632efc0e49cdd4ec9d26a511ec42d92381))
- **icons:** add upload icon ([9849b9d](https://github.com/Quadrats/quadrats/commit/9849b9d9765d74220ef5c445e8bd02bedce6b279))
- **icons:** fix naming of align icons / add arrow-down icon ([ec49f85](https://github.com/Quadrats/quadrats/commit/ec49f854ed1634487d91e60c57d80c275f7a0b37))
- **icons:** more icons ([27e9ef2](https://github.com/Quadrats/quadrats/commit/27e9ef2dba626bb206c8bef439c7c16046d24155))
- **locales:** accordion locales ([16cdb4c](https://github.com/Quadrats/quadrats/commit/16cdb4cf5e7cbcd12fe910ffcc13e8f5d95a557e))
- **locales:** add accordion and carousel icon name ([99a49b2](https://github.com/Quadrats/quadrats/commit/99a49b21e24ee1f32e340137b9bd18b6819220c0))
- **locales:** card icon name ([6753512](https://github.com/Quadrats/quadrats/commit/6753512cf54df0d6f0837c883a71800679e24d26))
- **locales:** embed i18n ([1490b55](https://github.com/Quadrats/quadrats/commit/1490b55c8f9801e23d4c40492bff404603b55146))
- **locales:** embed i18n ([8d6370c](https://github.com/Quadrats/quadrats/commit/8d6370ce3ab6ebe77d535285f9ecbfaab93a554a))
- **locales:** more i18n ([dbbf7a0](https://github.com/Quadrats/quadrats/commit/dbbf7a0b73111d47d4f453e100a597cf3053d781))
- **locales:** more i18n ([9298d79](https://github.com/Quadrats/quadrats/commit/9298d79ea719f6ee8adee7253d31bad74210a37b))
- **locales:** youtube locales ([ceb7bed](https://github.com/Quadrats/quadrats/commit/ceb7bed5c51782a86771c21964010061e827fa9e))
- **react/accordion:** accordion icon style ([94c68cd](https://github.com/Quadrats/quadrats/commit/94c68cd27417252ed0d9514614d0196a24f79543))
- **react/accordion:** accordion layout ([bdf9129](https://github.com/Quadrats/quadrats/commit/bdf9129e17d425e96454fbd2fe246389769ece97))
- **react/accordion:** accordion serializer can toggle expanded ([f5b8845](https://github.com/Quadrats/quadrats/commit/f5b88450539c6a17384fa9dc19df20d751fb1e27))
- **react/accordion:** accordion style ([f9fb18d](https://github.com/Quadrats/quadrats/commit/f9fb18dc111e3dbb205b0e02c1798fc95ab9d941))
- **react/accordion:** backspace behavior for accordion ([e809b0f](https://github.com/Quadrats/quadrats/commit/e809b0ff26feb71f222a7dbc14ddbf35a08e816e))
- **react/accordion:** create accordion components ([cd3b259](https://github.com/Quadrats/quadrats/commit/cd3b259793aae7455d07f853289d0dcb5bf3dd86))
- **react/accordion:** createHandlers for accordion ([017408e](https://github.com/Quadrats/quadrats/commit/017408e36a482596d855c20a6d257cab6e5e188a))
- **react/accordion:** enter behavior for accordion content ([e542d3b](https://github.com/Quadrats/quadrats/commit/e542d3b0434b8b387f82c2d240ea3b6e2082470f))
- **react/accordion:** export accordion contexts ([e8c157d](https://github.com/Quadrats/quadrats/commit/e8c157d9bcb2d0f85bd0712af4cc4ffeddf3bc45))
- **react/accordion:** hide placeholder when composing [#86](https://github.com/Quadrats/quadrats/issues/86)etwhp5c ([deee5c8](https://github.com/Quadrats/quadrats/commit/deee5c803dd9b3f2cd0e76ca0c630b0311937bfa)), closes [#86etwhp5](https://github.com/Quadrats/quadrats/issues/86etwhp5)
- **react/accordion:** keyboard behavior for accordion content ([a921cb8](https://github.com/Quadrats/quadrats/commit/a921cb8fd302ee0b080240ab6656ca8c3bddf275))
- **react/accordion:** keyboard behavior for accordion content ([40b7727](https://github.com/Quadrats/quadrats/commit/40b77270fac3368af43bd1eeecca0a85fe79e505))
- **react/accordion:** keyboard behavior for accordion content ([89f4c6e](https://github.com/Quadrats/quadrats/commit/89f4c6e21e8967010c3262eee8fbf84f55d9058d))
- **react/accordion:** render accordion base components ([8bd58cc](https://github.com/Quadrats/quadrats/commit/8bd58cc6e4362c3d329e650db2db1f126712c691))
- **react/accordion:** serializer and toolbar ([0b4cf01](https://github.com/Quadrats/quadrats/commit/0b4cf0101e7d2e71253a05f1a7d5590af8321fd6))
- **react/accordion:** use context to control expanded status ([5ccedcb](https://github.com/Quadrats/quadrats/commit/5ccedcb346b1ddfbc763b62fa40a2127f1c317fd))
- **react/align:** implement react align feature, [#86](https://github.com/Quadrats/quadrats/issues/86)eujua1g ([61db262](https://github.com/Quadrats/quadrats/commit/61db2621400a9acdaa8bc9245d04f878380b7e74)), closes [#86eujua1](https://github.com/Quadrats/quadrats/issues/86eujua1)
- **react/blockquote:** blockquote style ([320defa](https://github.com/Quadrats/quadrats/commit/320defae0967d8947861b34714121bd4b8931205))
- **react/blockquote:** remove custom blockquote from storbook ([4c9e73e](https://github.com/Quadrats/quadrats/commit/4c9e73e5c1aa922f957536a12254362e3d37750e))
- **react/card:** card inline toolbar actions ([9fb6741](https://github.com/Quadrats/quadrats/commit/9fb6741e4dc5b8585bc8bf02d62032568122e692))
- **react/card:** card jsx serializer ([1807bb6](https://github.com/Quadrats/quadrats/commit/1807bb639a57f3a00ed730994024d6c7d0553ecc))
- **react/card:** card keydown event ([a9dab5c](https://github.com/Quadrats/quadrats/commit/a9dab5cf940cbb776d22f54173c7d4ebc17ace79))
- **react/card:** card layout ([03ebc8f](https://github.com/Quadrats/quadrats/commit/03ebc8fadc50572d18b04570e99b40f7b532623e))
- **react/card:** card layout ([dc0031c](https://github.com/Quadrats/quadrats/commit/dc0031cf3b1491a60661ddc56954a1a11784592b))
- **react/card:** card layout ([0e69736](https://github.com/Quadrats/quadrats/commit/0e6973613d5d064f38e2c6ecdfc5c8a2cfcd6f79))
- **react/card:** card modal layout ([57b8dba](https://github.com/Quadrats/quadrats/commit/57b8dba6c0ebb6c957e8737eea047c18deb976eb))
- **react/card:** card modal use controller ([3a3c328](https://github.com/Quadrats/quadrats/commit/3a3c3281a3a5bbab094cdb600b1c0177b23e2f21))
- **react/card:** card package ([ce2c36b](https://github.com/Quadrats/quadrats/commit/ce2c36beac613938cc33739a32cd5a735f15e708))
- **react/card:** card placeholder ([512196b](https://github.com/Quadrats/quadrats/commit/512196bfcd32037d57904a2b8f19f0374937ca1b))
- **react/card:** card placeholder ([97ba3fe](https://github.com/Quadrats/quadrats/commit/97ba3fe6cb7843cba944a78834af4eb035872524))
- **react/card:** card toolbar icon ([8875f12](https://github.com/Quadrats/quadrats/commit/8875f127dabc71489ade9b2af91125f40a933ea9))
- **react/card:** card typings ([794a31f](https://github.com/Quadrats/quadrats/commit/794a31f9d7c3f9ce0fad620b28df8580500c2d56))
- **react/card:** creat react card ([0146e32](https://github.com/Quadrats/quadrats/commit/0146e32d12a8cb5fc850a13caf9e295f97488f11))
- **react/card:** export components ([cb373a0](https://github.com/Quadrats/quadrats/commit/cb373a0f958179b223e1409811967e2d166b8479))
- **react/card:** insert card element ([ac95921](https://github.com/Quadrats/quadrats/commit/ac95921a2a583d5fb47bf5309f8358bb86801b20))
- **react/card:** validate card modal form ([aa0a0a6](https://github.com/Quadrats/quadrats/commit/aa0a0a652790db55b279e4ccd85c3b0d3cbed8f0))
- **react/carousel:** better mock upload ([8a27b2d](https://github.com/Quadrats/quadrats/commit/8a27b2dce72ef1429de9446c15381b5fbc2ffe62))
- **react/carousel:** carousel components ([91a5e3c](https://github.com/Quadrats/quadrats/commit/91a5e3c26c6c6d7ec996a2023fe8b8ea3932e446))
- **react/carousel:** carousel context ([bcd23e6](https://github.com/Quadrats/quadrats/commit/bcd23e6dc84070dc739a541a79a078f28c0bed8d))
- **react/carousel:** carousel jsx serializer ([35fb4c9](https://github.com/Quadrats/quadrats/commit/35fb4c914c401ffa3f98dd81d33b569c0e5467b8))
- **react/carousel:** carousel placeholder layout ([ed16427](https://github.com/Quadrats/quadrats/commit/ed16427604cdbbbd603a305c3e378da58a44ec7e))
- **react/carousel:** carousel placeholder layout with ratio ([da7c00c](https://github.com/Quadrats/quadrats/commit/da7c00cfc6a911a9df8c512686dd3cb3ee6f749b))
- **react/carousel:** carousel toolbar icon ([d5581fa](https://github.com/Quadrats/quadrats/commit/d5581fa371878394b6850564c08da046effd07fd))
- **react/carousel:** createReactCarousel ([4b5a131](https://github.com/Quadrats/quadrats/commit/4b5a1317bdce8b2624d339cb4920c613c289804e))
- **react/carousel:** debounce input caption ([dc7feb4](https://github.com/Quadrats/quadrats/commit/dc7feb442f67134566356a73a8214a0582166628))
- **react/carousel:** defined typings and scss ([b7fb0f0](https://github.com/Quadrats/quadrats/commit/b7fb0f0cead81162c95a3997c7c931507d826539))
- **react/carousel:** defined upload function ([22ab794](https://github.com/Quadrats/quadrats/commit/22ab79491b7f8692fdaf2e6ae38ab8c667e91b8c))
- **react/carousel:** error case style ([251c8d8](https://github.com/Quadrats/quadrats/commit/251c8d8e19c51987fbdadf28704b78d0f2dbd378))
- **react/carousel:** error message ([721b066](https://github.com/Quadrats/quadrats/commit/721b0663a364b60b62b35de86cb342d373ff7274))
- **react/carousel:** export carousel components ([6a25c75](https://github.com/Quadrats/quadrats/commit/6a25c75342ae76e2a7e6b233a0d636a15a18b177))
- **react/carousel:** files drop zone ([03c2fa9](https://github.com/Quadrats/quadrats/commit/03c2fa97127a70d4f842ce6d35f442259d38c1d7))
- **react/carousel:** files drop zone ([9fd79e5](https://github.com/Quadrats/quadrats/commit/9fd79e588ac7e4e706be154410a7050ddfe0c493))
- **react/carousel:** init carousel modal value ([5c554a3](https://github.com/Quadrats/quadrats/commit/5c554a3a8aab94d570f642f15882b1c8dc666e6a))
- **react/carousel:** insert carousel ([ed292c1](https://github.com/Quadrats/quadrats/commit/ed292c130a8aacc46ca1ca0e59358bb00a5f6d6e))
- **react/carousel:** keyboard event ([e7793c2](https://github.com/Quadrats/quadrats/commit/e7793c2d3bbd52928208ab82d0a05d800d385e47))
- **react/carousel:** remove carousel ([a77f238](https://github.com/Quadrats/quadrats/commit/a77f238b29bb750daccfcbe773f3f2573d137269))
- **react/carousel:** remove message ([ec523ee](https://github.com/Quadrats/quadrats/commit/ec523ee5005dd33756948dc598d886961ef61b06))
- **react/carousel:** submit alert ([29cd7b5](https://github.com/Quadrats/quadrats/commit/29cd7b5e8c1162dfe8655b2c676eb2542d707c93))
- **react/carousel:** update carousel ([b3138f5](https://github.com/Quadrats/quadrats/commit/b3138f5be7661561f0a592ec13d1da7826eaa2f7))
- **react/carousel:** use confirm modal ([8de0514](https://github.com/Quadrats/quadrats/commit/8de05141d271d84a878c636c3d0705ed3da8b275))
- **react/carousel:** use message ([df9a617](https://github.com/Quadrats/quadrats/commit/df9a6172445ba44855aa60d2cebc00f981f93866))
- **react/carousel:** useCarouselTool ([9cdbe94](https://github.com/Quadrats/quadrats/commit/9cdbe94eeecea69d67ed52f819c9dcbcd99e2ab7))
- **react/common:** base config ([4696f6e](https://github.com/Quadrats/quadrats/commit/4696f6ef5e28dd2a08f5e68f916a123dfd276205))
- **react/component:** add cancel icon in modal ([be910d8](https://github.com/Quadrats/quadrats/commit/be910d88baca3fb0b0f49709d44450e436ab5965))
- **react/components:** add label in input and textarea ([ae8d20e](https://github.com/Quadrats/quadrats/commit/ae8d20e3b369dfae4ad8bdcc7e50f2a7aa90f02b))
- **react/components:** base modal component ([494513b](https://github.com/Quadrats/quadrats/commit/494513b3f6277e5bbc55c87e5d83cc83517376a8))
- **react/components:** button size props ([a0550c5](https://github.com/Quadrats/quadrats/commit/a0550c5ffa44101d7235a89785410c483021934b))
- **react/components:** button styles ([87086a2](https://github.com/Quadrats/quadrats/commit/87086a29658bd8838d08d7e9037b9ec98fa05837))
- **react/components:** components layout ([9115434](https://github.com/Quadrats/quadrats/commit/9115434a3c3dcd8ab567cc66b7334578e1529bce))
- **react/components:** confirm modal layout ([59c8025](https://github.com/Quadrats/quadrats/commit/59c80252427edaf3999e69398d37268c74eb11b4))
- **react/components:** create button component ([c8bc526](https://github.com/Quadrats/quadrats/commit/c8bc526d00355f6dab70e4c9e89ba68c00bbcfd0))
- **react/components:** create Message component ([4f2f10e](https://github.com/Quadrats/quadrats/commit/4f2f10efdabd87b68f327786dab6c5596ad13e6f))
- **react/components:** create more components ([0c3c6d6](https://github.com/Quadrats/quadrats/commit/0c3c6d6c05996c17bcf8511db476326589a7e715))
- **react/components:** danger button style ([ee6025c](https://github.com/Quadrats/quadrats/commit/ee6025c3241aadc0ea3d1f25e562f696b46a05bc))
- **react/components:** hint styles ([1278c97](https://github.com/Quadrats/quadrats/commit/1278c976e3c95a2207d7cb1380e9d8fb2b1a80f6))
- **react/components:** hints component ([d526078](https://github.com/Quadrats/quadrats/commit/d526078e9a3172d098f7c278290f75547ea92ef1))
- **react/components:** image uploader drag feature ([51259cf](https://github.com/Quadrats/quadrats/commit/51259cfb1079cb31322871447c3ff3d195f3a3d5))
- **react/components:** image uploader dragging style ([1234d4c](https://github.com/Quadrats/quadrats/commit/1234d4c764a64c7ab79056840ef8ac00f3121332))
- **react/components:** image uploader error style ([bb3883f](https://github.com/Quadrats/quadrats/commit/bb3883feb698e2926715e36cacfb88d66896ef82))
- **react/components:** image uploader layout ([17a705b](https://github.com/Quadrats/quadrats/commit/17a705b5489a9b293fa9bdf845431da22a67a083))
- **react/components:** image uploader select file ([506e790](https://github.com/Quadrats/quadrats/commit/506e7906ee92b3f9f009f343e5360f122004149e))
- **react/components:** image uploader upload file ([99b686c](https://github.com/Quadrats/quadrats/commit/99b686c8bfe1c65446ca67253da271299ea7d5e7))
- **react/components:** image uploader use real upload function ([c179236](https://github.com/Quadrats/quadrats/commit/c1792361a70add3e1cd33d95aacfcdca565fd114))
- **react/components:** init card modal values ([c974983](https://github.com/Quadrats/quadrats/commit/c9749833aec6bf69893e71b4c0d26159532cf9e7))
- **react/components:** input and textarea required mark ([4a4cd49](https://github.com/Quadrats/quadrats/commit/4a4cd496b1357a0a91ad88a82ca818cc997c4af2))
- **react/components:** input behavior ([19f1cc9](https://github.com/Quadrats/quadrats/commit/19f1cc99ee88b6a98eee5dbfad12f9dbffe6c254))
- **react/components:** input styles ([e44a1d1](https://github.com/Quadrats/quadrats/commit/e44a1d13541361f649869bd8beb5be42d50e135c))
- **react/components:** let modal get css varables ([036ae2f](https://github.com/Quadrats/quadrats/commit/036ae2f5760fe0b77cb07488a14255d8da5109a7))
- **react/components:** message style ([5fe1038](https://github.com/Quadrats/quadrats/commit/5fe10382e6849c950c9c717cae51165f2697055a))
- **react/components:** modal actions disabled props ([2472f12](https://github.com/Quadrats/quadrats/commit/2472f1293fc0c031636712f68d3735600abdb580))
- **react/components:** modal basic layout ([b6089bc](https://github.com/Quadrats/quadrats/commit/b6089bccdb8e5212a1bbfccca274690da6da312a))
- **react/components:** modal cancel and confirm text from props ([288f00d](https://github.com/Quadrats/quadrats/commit/288f00db0ab2fb0522fa60427f97f150253678bb))
- **react/components:** modal cancel button effect ([cf90e14](https://github.com/Quadrats/quadrats/commit/cf90e142725c08f2b07b7ebe1cb8891b13952ec0))
- **react/components:** modal footer customized element ([2ff5077](https://github.com/Quadrats/quadrats/commit/2ff5077b2671d87a200d6c44715c72e4132e8f1b))
- **react/components:** modal provider ([4b87317](https://github.com/Quadrats/quadrats/commit/4b87317413a8edd0afcf300e7f01a4421fe2607e))
- **react/components:** modal side area config ([d7c2096](https://github.com/Quadrats/quadrats/commit/d7c2096ceeeaa980b83989bb59369370d93a30ce))
- **react/components:** modal size config ([cb110f2](https://github.com/Quadrats/quadrats/commit/cb110f2c8f007a0ef01e6c64f4f8d6982f027bda))
- **react/components:** modal transition style ([00b320d](https://github.com/Quadrats/quadrats/commit/00b320dc85cebb739819f2ae40e8f05194a3362d))
- **react/components:** onClose props to modal ([6ec40a0](https://github.com/Quadrats/quadrats/commit/6ec40a09c9d9f15c9c9150ec80f56fdae023b67d))
- **react/components:** segmented control ([835e428](https://github.com/Quadrats/quadrats/commit/835e4285dc43c41d9b9a4050db031dc05e3084b7))
- **react/components:** textarea behavior ([6b15eda](https://github.com/Quadrats/quadrats/commit/6b15eda73b91a3cf0edbd2ba6f7fea2c195fa1bc))
- **react/components:** textarea styles ([767f718](https://github.com/Quadrats/quadrats/commit/767f71869290e1bb484c8e53a5029ce43f8e86ff))
- **react/components:** toggle ([cc67cba](https://github.com/Quadrats/quadrats/commit/cc67cba6965768bc5abd638243fc19780e46680f))
- **react/components:** transition and message behavior ([7f37146](https://github.com/Quadrats/quadrats/commit/7f371460b379769ffce3c64d3f892974ea199eca))
- **react/divider:** divider style ([a9f4d70](https://github.com/Quadrats/quadrats/commit/a9f4d70c1d91c952de076100871b137852dc70a8))
- **react/embed:** auto focus embed modal ([0b943fc](https://github.com/Quadrats/quadrats/commit/0b943fc625db4a50aa10c057351e252393cda71a))
- **react/embed:** base embed component ([72bb3ca](https://github.com/Quadrats/quadrats/commit/72bb3ca9b251866a84e3fe8d1ba4f6361b742c3c))
- **react/embed:** change align by toolbar ([89fe499](https://github.com/Quadrats/quadrats/commit/89fe49960d3bae132761be8379c53319cd9fb6cb))
- **react/embed:** click embed toolbar icon and open modal to set embed link ([126f186](https://github.com/Quadrats/quadrats/commit/126f186aa5d711bbcec968f14df48995b3459a77))
- **react/embed:** edit youtube link by modal ([b8f0937](https://github.com/Quadrats/quadrats/commit/b8f0937a5f2fdae08d2296b97026e7cb13127ef2))
- **react/embed:** embed modal component ([c7b21b1](https://github.com/Quadrats/quadrats/commit/c7b21b1c7074b6c74665c25f3e5430da573a5ea8))
- **react/embed:** embed style ([0e39304](https://github.com/Quadrats/quadrats/commit/0e393041712dcb2617b0c9fe7f6d5bb03981b534))
- **react/embed:** facebook and ig placeholder style ([9045568](https://github.com/Quadrats/quadrats/commit/9045568a94297ad93f245658458ff0d0d97900b0))
- **react/embed:** insert embed placeholder when click toolbar icon ([2905665](https://github.com/Quadrats/quadrats/commit/290566547256dbe3380f8e1f791f1e4b9064fcfb))
- **react/embed:** podcast apple placeholder style ([2f7a65e](https://github.com/Quadrats/quadrats/commit/2f7a65e5fe09a941e7040dccc1cfec4c94b7afc4))
- **react/embed:** spotify placeholder style ([9424736](https://github.com/Quadrats/quadrats/commit/9424736af0d5aaac4555e08c86530455e6c7ac83))
- **react/embed:** twitter placeholder style ([e79921f](https://github.com/Quadrats/quadrats/commit/e79921ff2ada49b2f9d1fbafa38198dfe6ea63b5))
- **react/embed:** use locale for defaultRenderYoutubeEmbedElement ([abd8aac](https://github.com/Quadrats/quadrats/commit/abd8aac32bdee04d766aaaacce2250282e522de4))
- **react/embed:** youtube placeholder style ([07a4ef6](https://github.com/Quadrats/quadrats/commit/07a4ef662e4ca882e95843047af1a7aa60df1131))
- **react/file-uploader:** file-uploader style ([3dd7fa9](https://github.com/Quadrats/quadrats/commit/3dd7fa9452c790aa9685966adcd355bf4307e52d))
- **react/file-uploader:** insert placeholder ([4636de8](https://github.com/Quadrats/quadrats/commit/4636de8db93e3c810d9747cf199c8312516e9c29))
- **react/heading:** add heading scss file ([5779bcf](https://github.com/Quadrats/quadrats/commit/5779bcf3b465bd1b83eb6b03383f5233030635e4))
- **react/heading:** apply align style when receive align props in heading ([61f1050](https://github.com/Quadrats/quadrats/commit/61f1050eeea11e4face9df3528b7979576b870d2))
- **react/heading:** heading style ([a1d65a1](https://github.com/Quadrats/quadrats/commit/a1d65a19474090d740b5830c8aca7fc33ab73674))
- **react/image:** hide placeholder when caption composing ([9c45a11](https://github.com/Quadrats/quadrats/commit/9c45a11146658e1db547761e66de8c2d0752b582))
- **react/image:** image placegolder layout ([3512dbd](https://github.com/Quadrats/quadrats/commit/3512dbd6399cc9d7ee0f26cb5abd290e1e63d446))
- **react/image:** image style ([05af3ac](https://github.com/Quadrats/quadrats/commit/05af3ac939d63f971f2dcdd051d7520e9ca21e6f))
- **react/input-block:** create scss file ([5ea1163](https://github.com/Quadrats/quadrats/commit/5ea1163a4ad9b462c1b48ed0dcbaede2da86a428))
- **react/input-block:** input block behavior ([79650b5](https://github.com/Quadrats/quadrats/commit/79650b56afc0c8357847668b26bc5772056ae91b))
- **react/input-block:** input-block style ([7e2f1bd](https://github.com/Quadrats/quadrats/commit/7e2f1bd062fe98540400719bbd82a1b910e57237))
- **react/list:** list style and behavior ([ef534f3](https://github.com/Quadrats/quadrats/commit/ef534f3b0fa41dc0b064969fccc874a99d13aed4))
- **react/paragraph:** apply align style when receive align props in paragraph ([1ef7480](https://github.com/Quadrats/quadrats/commit/1ef74800f359bde5b244b7386e3e8ccaead024e0))
- **react/paragraph:** paragraph article format ([94dc91d](https://github.com/Quadrats/quadrats/commit/94dc91ddf41eb97a5f54f938db033531c68e2885))
- **react/paragraph:** paragraph toolbar icon ([90831f7](https://github.com/Quadrats/quadrats/commit/90831f760dedd441653f9f15eaa72db89602134d))
- **react/progress:** progress style ([2836f05](https://github.com/Quadrats/quadrats/commit/2836f05e187c5cc7242c07ac36ae369569f7831e))
- **react/read-more:** read-more style ([519e58a](https://github.com/Quadrats/quadrats/commit/519e58a413a059e80785f2b57e790aa8de778154))
- **react/theme:** more spacing variables ([e08ef89](https://github.com/Quadrats/quadrats/commit/e08ef89728de89a6292afbc30401f97db278010e))
- **react/toolbar:** add ToolbarGroupIcon ([95c84ed](https://github.com/Quadrats/quadrats/commit/95c84ed82bf089e56b310237a4bc0e41709216cf))
- **react/toolbar:** auto group toolbar icons ([a4f7891](https://github.com/Quadrats/quadrats/commit/a4f78911f2a90aab9d22eb989a6545fec0c11c93))
- **react/toolbar:** calc menu position ([facdb1b](https://github.com/Quadrats/quadrats/commit/facdb1b946b85b832ea9f25efc1291a736163787))
- **react/toolbar:** inline toolbar component ([a5555e1](https://github.com/Quadrats/quadrats/commit/a5555e146527a7bc46cf44f5ff6cd90866c9f964))
- **react/toolbar:** show toolbar icon name in group ([e2e9c21](https://github.com/Quadrats/quadrats/commit/e2e9c21e6e01dfba3eecddb80d00110fc3bf1c48))
- **react/toolbar:** toolbar icon can expand menu ([33eb45d](https://github.com/Quadrats/quadrats/commit/33eb45d0d5e294409e62c33ddf9a5c3a3162b11c))
- **react/toolbar:** toolbar icon name ([8af9505](https://github.com/Quadrats/quadrats/commit/8af95052713923609d42880400f2a671a2369ec2))
- **react/toolbar:** toolbar icon style ([f05c143](https://github.com/Quadrats/quadrats/commit/f05c143290b39d03a97f55b32eac6a1928843f14))
- **react/toolbar:** toolbar icon with arrow ([a32bbd8](https://github.com/Quadrats/quadrats/commit/a32bbd8807bec442805768ddf486260e9c58f2e4))
- **react/toolbar:** toolbar icon with name ([a45aab3](https://github.com/Quadrats/quadrats/commit/a45aab3849449a505c6ebba29dcc37f852223175))
- **react/toolbar:** toolbar menu click away ([28009cb](https://github.com/Quadrats/quadrats/commit/28009cb7abefad39bc2f64e9cf94d882057d46ac))
- **react/utils:** upload function ([2bbb676](https://github.com/Quadrats/quadrats/commit/2bbb67657f27b0883c90fb4994eb834ea70db6cd))
- **react:** add inlint-toolbar in carousel modal ([d965104](https://github.com/Quadrats/quadrats/commit/d9651049f19abc6793e66eee3f45839efe5f8cef))
- **react:** card modal ([827236a](https://github.com/Quadrats/quadrats/commit/827236aa17246a8fd7aa97e4f0c5e27da137572e))
- **react:** carousel modal dnd feature ([5590df9](https://github.com/Quadrats/quadrats/commit/5590df97f3146b4b5a9b63a036425e34fd808551))
- **react:** carousel modal field array ([300550e](https://github.com/Quadrats/quadrats/commit/300550ec050f557eba75f23230b123a57b154708))
- **react:** carousel modal layout ([d504c71](https://github.com/Quadrats/quadrats/commit/d504c712b224a97f64abe0ed9ce89417834665a8))
- **react:** carousel modal layout ([d413c06](https://github.com/Quadrats/quadrats/commit/d413c062c6329a4819bb346f0bdfa84d51f6fb90))
- **react:** composition context ([fc91805](https://github.com/Quadrats/quadrats/commit/fc91805000b9b6205b7c67e76228c4ee51b8c37e))
- **react:** input and textarea in card modal ([ab29313](https://github.com/Quadrats/quadrats/commit/ab29313a2b6bae0ceb08c36b8df7fd8df2dbc021))
- **react:** message provider ([b41317c](https://github.com/Quadrats/quadrats/commit/b41317cb7e35a4d25a6c454d8e627ce568f2e030))
- **react:** mock upload ([371ddcd](https://github.com/Quadrats/quadrats/commit/371ddcd4e9c5f328844125837311c63defabc22d))
- **stories:** accordion feature in storybook ([64677d2](https://github.com/Quadrats/quadrats/commit/64677d2f954eb7f2f3bb1a9f9bf697d67124aa93))
- **stories:** add align example ([ffda9d8](https://github.com/Quadrats/quadrats/commit/ffda9d8517e797f13edb17225a960b1a6e7310c0))
- **stories:** card storybook ([95aa125](https://github.com/Quadrats/quadrats/commit/95aa1253ba3f87c5eb603895857e125165c5c6ae))
- **theme:** add spacing variable ([759869f](https://github.com/Quadrats/quadrats/commit/759869fdce1a49ca8cc0f6e5ed2bcd11664d7b08))
- **theme:** effect css variables ([ab91467](https://github.com/Quadrats/quadrats/commit/ab914674e54e02b7f0294231174d52c82834da85))
- **theme:** modal size css variables ([b52fae3](https://github.com/Quadrats/quadrats/commit/b52fae374897e2fbbdbfa794e31a29be0a0f1b14))
- **theme:** more spacing config ([ef7f9e4](https://github.com/Quadrats/quadrats/commit/ef7f9e4ad1ac2cd5449d954337023701458e39d6))
- **theme:** more spacing variable ([eff715d](https://github.com/Quadrats/quadrats/commit/eff715d6cc9acaa4b4501bfae1a6e2756180712e))
- **theme:** more spacing variable ([7f3fdce](https://github.com/Quadrats/quadrats/commit/7f3fdce972e0eef7ab99124c3db0ed98f685a083))
- **theme:** more spacing variable ([b5b7cf2](https://github.com/Quadrats/quadrats/commit/b5b7cf2afc33285d54fa4354ec49167620aec666))
- **theme:** more spacing variable ([2fa5de4](https://github.com/Quadrats/quadrats/commit/2fa5de46d69e44816a1a45e6ba9c020d1656eb65))
- **theme:** more spacing variables ([e84900b](https://github.com/Quadrats/quadrats/commit/e84900bf0fddf0b75ff076a2295507fa1bcfc470))
- **theme:** more variables ([6f914ce](https://github.com/Quadrats/quadrats/commit/6f914ce38a4a920bc710bb755deffa21d28d361c))
- **theme:** more variables ([10abc9d](https://github.com/Quadrats/quadrats/commit/10abc9d3c50847bc07d7c695812023c839c5be00))
- **theme:** more variables ([f74cc30](https://github.com/Quadrats/quadrats/commit/f74cc3002923bca8b0f2f78d9e02ce4998ae7af0))
- **theme:** spacing css variable ([c04ccc7](https://github.com/Quadrats/quadrats/commit/c04ccc7098caf1a97c8a14ac238fddf0cc93e67a))
- **theme:** typography css variables ([e08b00c](https://github.com/Quadrats/quadrats/commit/e08b00cdf1f81fddb3fabebce3f2d795ad4988bd))

## [0.7.8](https://github.com/Quadrats/quadrats/compare/v0.7.7...v0.7.8) (2025-07-15)

### Bug Fixes

- **react/image:** fix editor paste behavior when have uploadOptions ([94fe5f2](https://github.com/Quadrats/quadrats/commit/94fe5f252e298efb1add2c0a7754d11999c5d24b))

## [0.7.7](https://github.com/Quadrats/quadrats/compare/v0.7.6...v0.7.7) (2025-06-30)

### Bug Fixes

- **common/embed:** fix twitter/X embed ([b90dff1](https://github.com/Quadrats/quadrats/commit/b90dff132e50470c263270d31c5865e378ef3e6f))
- **common/embed:** remove above empty section when embed ([da95330](https://github.com/Quadrats/quadrats/commit/da95330e0b5f921334f6c0811e8649417760e99f))
- import JSX from react ([ddc7262](https://github.com/Quadrats/quadrats/commit/ddc7262d2b379fb6408a23c357bb2d0f086d3793))
- **react/embed:** append script to add title of ig iframe ([e4d42dd](https://github.com/Quadrats/quadrats/commit/e4d42dddf8ac4679bdc2327852c984bf26864a10))
- **react/footnote:** add Tooltip in defaultRenderFootnoteElement ([1df44cc](https://github.com/Quadrats/quadrats/commit/1df44ccb4acc933dcc949a57e81127b32e415915))
- **react/link:** validate url ([f79e84b](https://github.com/Quadrats/quadrats/commit/f79e84bba196220601d2d0ca1a77ef1fa93d1540))
- **react/tooltip:** fix CSSTransition issue in React 19 ([ce94e15](https://github.com/Quadrats/quadrats/commit/ce94e15023e4f8e5f20ad552e9b114c214d2e424))

### Features

- **locales:** toolbar locales ([bbdc190](https://github.com/Quadrats/quadrats/commit/bbdc1905e4b2d2c24fcee620ef6f4abf0f20a61b))
- **react/image:** drop image and then upload ([d9a0c10](https://github.com/Quadrats/quadrats/commit/d9a0c10038030355aadab771be42dcb8e79f76d2))
- **react/toolbar:** toolbar fixed and float style ([b56bbe2](https://github.com/Quadrats/quadrats/commit/b56bbe29845e112cf29be42befaea1a4059ca155))
- upgrade react ([617526f](https://github.com/Quadrats/quadrats/commit/617526f1ebf425acfec4bf8ee9466241de9ac505))
- upgrade slate ([22ea4a5](https://github.com/Quadrats/quadrats/commit/22ea4a5c5f97aca15f98d94df4548ef00a53772c))
- upgrade storybook ([07f31ba](https://github.com/Quadrats/quadrats/commit/07f31babbef230bf97a0e3d8f1f031ece893f356))

## [0.7.6](https://github.com/Quadrats/quadrats/compare/v0.7.5...v0.7.6) (2025-04-09)

### Bug Fixes

- **react:** soft break behavior ([bbdfb61](https://github.com/Quadrats/quadrats/commit/bbdfb618cff648cf9d1ddd473fbefd8f37983f4e))

## [0.7.5](https://github.com/Quadrats/quadrats/compare/v0.7.4...v0.7.5) (2024-11-12)

### Bug Fixes

- **react:** file uploader render error ([d91d301](https://github.com/Quadrats/quadrats/commit/d91d30110244fa223e36cdbf49e53520375aad90))

## [0.7.4](https://github.com/Quadrats/quadrats/compare/v0.7.3...v0.7.4) (2024-10-22)

### Bug Fixes

- scss build-in function deprecated issue ([97b8e1f](https://github.com/Quadrats/quadrats/commit/97b8e1f903b655136dacd22cc83742616f96575f))

## [0.7.3](https://github.com/Quadrats/quadrats/compare/v0.7.2...v0.7.3) (2024-08-29)

### Bug Fixes

- **common:** prevent empty paragraph line before uploaded image ([40cd44a](https://github.com/Quadrats/quadrats/commit/40cd44a3f6bd631124fe4555edb316beb688fe13))

## [0.7.2](https://github.com/Quadrats/quadrats/compare/v0.7.1...v0.7.2) (2023-11-18)

### Bug Fixes

- add missing jsx serielizer default class name to resolve [#26](https://github.com/Quadrats/quadrats/issues/26) ([50bec1f](https://github.com/Quadrats/quadrats/commit/50bec1f8b89fcbd2e5213ff786dad2f0d0164ab9))
- **footnote:** composition issue when text replacement to resolve [#27](https://github.com/Quadrats/quadrats/issues/27) ([77c6f49](https://github.com/Quadrats/quadrats/commit/77c6f49f1e273fa7d09cbfabf8b17edcf3cdfcfd))
- **react:** on change update stored value ([8172930](https://github.com/Quadrats/quadrats/commit/8172930b3141d0131412b936c10bdce2613dbd6e))
- **storybook:** import path ([e96c07e](https://github.com/Quadrats/quadrats/commit/e96c07ee1d818cffe9a82abe383d4511b388ded8))

## [0.7.1](https://github.com/Quadrats/quadrats/compare/v0.7.0...v0.7.1) (2023-07-24)

### Bug Fixes

- **utils:** correct isImageUrl regex ([927912e](https://github.com/Quadrats/quadrats/commit/927912eecda5c32b7455c127cac7f6940d66fc03))

### Features

- **storybook:** update playground preview, add json preview and html preview ([6436cf4](https://github.com/Quadrats/quadrats/commit/6436cf49a1c9245454e51b8e64352d9ca9d3d83f))

# [0.7.0](https://github.com/Quadrats/quadrats/compare/v0.6.7...v0.7.0) (2023-05-29)

**Note:** Version bump only for package quadrats

## [0.6.7](https://github.com/Quadrats/quadrats/compare/v0.6.6...v0.6.7) (2022-03-31)

### Features

- **link:** trim url space ([40f9a06](https://github.com/Quadrats/quadrats/commit/40f9a06c9cd359953de98239d4043c5e9edb834d))

## [0.6.6](https://github.com/Quadrats/quadrats/compare/v0.6.5...v0.6.6) (2022-03-22)

### Bug Fixes

- **typings:** prevent typing definition issue ([c19aaf3](https://github.com/Quadrats/quadrats/commit/c19aaf3065816171fd826c5330c1e1ed40b9acc3))

## [0.6.5](https://github.com/Quadrats/quadrats/compare/v0.6.4...v0.6.5) (2022-03-21)

### Bug Fixes

- **image:** add paragraph if insert break in the image caption ([e2e376a](https://github.com/Quadrats/quadrats/commit/e2e376a125139e0c19cf7e3f06aad15ad4b20a13))
- **image:** remove image element when backwards from external ([808c865](https://github.com/Quadrats/quadrats/commit/808c865f24b8b2e95a1b3206e77c20b9d9c77d0d))
- **images:** prevent image caption remove by backwards ([224a8af](https://github.com/Quadrats/quadrats/commit/224a8afe5210e671f813cc1b94fef19033ef0674))
- **images:** prevent multiline data paste into image caption ([547dada](https://github.com/Quadrats/quadrats/commit/547dada90d626254e5d2f823cda1de377542dd2c))

## [0.6.4](https://github.com/Quadrats/quadrats/compare/v0.6.3...v0.6.4) (2022-03-18)

### Features

- **slate:** update slate versions ([c162f3a](https://github.com/Quadrats/quadrats/commit/c162f3ad1c4534b6e70b7bdeb6ad70dab116fcba))

## [0.6.3](https://github.com/Quadrats/quadrats/compare/v0.6.2...v0.6.3) (2022-03-03)

### Bug Fixes

- **react:** editor replace type ([0433d39](https://github.com/Quadrats/quadrats/commit/0433d39f52e5b1efeef2f0bb200a92a125596f84))

## [0.6.2](https://github.com/Quadrats/quadrats/compare/v0.6.1...v0.6.2) (2022-03-02)

### Bug Fixes

- **typings:** quadrats type extends ([619c879](https://github.com/Quadrats/quadrats/commit/619c879fad085ed966d9b17c75c802feda080f8c))

## [0.6.1](https://github.com/Quadrats/quadrats/compare/v0.6.0...v0.6.1) (2022-03-01)

### Bug Fixes

- **core:** QuadratsEditor type ([59cb642](https://github.com/Quadrats/quadrats/commit/59cb6426b6c587e07727f217fae90b7ac70bb032))
- **react:** QuadratsReactEditor type ([7167dd3](https://github.com/Quadrats/quadrats/commit/7167dd3b8935f7d5c79d20adeccefb635daad635))

# [0.6.0](https://github.com/Quadrats/quadrats/compare/v0.5.10...v0.6.0) (2022-02-26)

### Bug Fixes

- **common/file-uploader:** revert undo feature ([d8f638c](https://github.com/Quadrats/quadrats/commit/d8f638c9588654cb5c985dbbda6edd678e55dbf6))
- **core:** enable slate history ([95ee0fd](https://github.com/Quadrats/quadrats/commit/95ee0fd491cb8da6c0be1db6a7cebcc4628e0268))

### Features

- **common/block-quote:** support line-break in quote ([245420f](https://github.com/Quadrats/quadrats/commit/245420fefb4163e8bd127992b80fa2238756953c))
- **core/link:** move selection after insertLink ([8e37529](https://github.com/Quadrats/quadrats/commit/8e37529c5167e127125cd310e75bd01e725175b0))
- **core/link:** move selection after insertLink ([4b4aa7f](https://github.com/Quadrats/quadrats/commit/4b4aa7ff38d560475210d0818e2c06f12e87d420))
- **react/block-quote:** support line-break in quote ([d9f5ed9](https://github.com/Quadrats/quadrats/commit/d9f5ed9846ccd5f81cd8181680b4a6c429eb34cf))
- **react:** support HistoryEditor ([6c25055](https://github.com/Quadrats/quadrats/commit/6c250553d92498f8061baeda49cfdd61d61d8724))

## [0.5.10](https://github.com/Quadrats/quadrats/compare/v0.5.9...v0.5.10) (2022-01-28)

### Bug Fixes

- podcast language use same as input language ([12e42b0](https://github.com/Quadrats/quadrats/commit/12e42b0d82f7d3fb35b20619df8fd2f5ca2a8cf5))

### Features

- add className to all plugins ([fde11ea](https://github.com/Quadrats/quadrats/commit/fde11ea75c7b792b5135402ead1d271fb1a0696b))

## [0.5.9](https://github.com/Quadrats/quadrats/compare/v0.5.8...v0.5.9) (2022-01-25)

### Bug Fixes

- line-break null child issue ([17c299a](https://github.com/Quadrats/quadrats/commit/17c299a0616b9228bcd683f73f6513e700055bdb))

## [0.5.8](https://github.com/Quadrats/quadrats/compare/v0.5.7...v0.5.8) (2022-01-06)

### Bug Fixes

- **line-break:** add serializer ([d5126ae](https://github.com/Quadrats/quadrats/commit/d5126ae1f33728dc045ea7f7e6a24655ea5b8915))

## [0.5.7](https://github.com/Quadrats/quadrats/compare/v0.5.6...v0.5.7) (2021-12-27)

### Features

- **toolbar:** add containerRef to limitation toolbar portal container ([fddd63f](https://github.com/Quadrats/quadrats/commit/fddd63f0d8dc0c7db0318ec85609cff743c70494))

## [0.5.6](https://github.com/Quadrats/quadrats/compare/v0.5.5...v0.5.6) (2021-12-26)

### Bug Fixes

- **typescript:** typings of Editor ([f31a4a2](https://github.com/Quadrats/quadrats/commit/f31a4a27f1fcd0224b4868ee1ce976cefa6751bc))

## [0.5.5](https://github.com/Quadrats/quadrats/compare/v0.5.4...v0.5.5) (2021-12-26)

### Bug Fixes

- **component:** quadratsProps type ([2c3b563](https://github.com/Quadrats/quadrats/commit/2c3b5637d477e2aa9e4290463c3586d82e9f5c4d))

## [0.5.4](https://github.com/Quadrats/quadrats/compare/v0.5.3...v0.5.4) (2021-12-26)

### Bug Fixes

- **typescript:** correct declare ([e6f21b0](https://github.com/Quadrats/quadrats/commit/e6f21b03784435e4c7aaa01539e9d4a0da1680fe))

## [0.5.3](https://github.com/Quadrats/quadrats/compare/v0.5.2...v0.5.3) (2021-12-26)

### Bug Fixes

- **typescript:** allow T for editor ([5a8e76a](https://github.com/Quadrats/quadrats/commit/5a8e76a44c9326bae17790cc946f1748b1520f7b))

## [0.5.2](https://github.com/Quadrats/quadrats/compare/v0.5.1...v0.5.2) (2021-12-26)

### Features

- **blockquote:** auto add new paragraph when create a blockquote element at end of editor ([5a2cf9f](https://github.com/Quadrats/quadrats/commit/5a2cf9ff2f4da24a418625b5a29a97987727756e))

## [0.5.1](https://github.com/Quadrats/quadrats/compare/v0.5.0...v0.5.1) (2021-12-26)

### Bug Fixes

- typings for new version ([5ac133c](https://github.com/Quadrats/quadrats/commit/5ac133c9f5911bbc625690e312a0ba70292ac9df))

# [0.5.0](https://github.com/Quadrats/quadrats/compare/v0.4.5...v0.5.0) (2021-12-25)

### Features

- upgrade deps and replace storybook-knobs to controls ([76ab9d9](https://github.com/Quadrats/quadrats/commit/76ab9d920e00bf2138a23fb3ffbfedf4e82e62ad))
- upgrade dev dependencies ([03d61a9](https://github.com/Quadrats/quadrats/commit/03d61a9f412dd9df47e21af8942cc76a31bc7023))

## [0.4.5](https://github.com/Quadrats/quadrats/compare/v0.4.4...v0.4.5) (2021-12-13)

### Bug Fixes

- **input_block:** invalidate unfinished stored input_block element crash the editor ([a002e78](https://github.com/Quadrats/quadrats/commit/a002e783c16d68cb9a57e07d62a3e73e3ba03146))
- **link:** empty link paste issue ([4a107fd](https://github.com/Quadrats/quadrats/commit/4a107fdda2dedc4e0f4b06e0cc2268054a29363f))

### Features

- add useFootnotes and useFootnotesFromNodes for get all footnotes ([9f2e4ee](https://github.com/Quadrats/quadrats/commit/9f2e4eebc2b3b612d9f3e67cbc4b1c7342659679))

## [0.4.4](https://github.com/Quadrats/quadrats/compare/v0.4.3...v0.4.4) (2021-12-04)

### Bug Fixes

- **link:** prevent empty link wrap caused crash with cjk input method ([268efad](https://github.com/Quadrats/quadrats/commit/268efadc1dafe078b3cb3247e701576bda7de909))
- **stories:** break import path ([1936c4c](https://github.com/Quadrats/quadrats/commit/1936c4c1e2ffe1b1c8bd66ddea5c8a2f08c563e3))

## [0.4.3](https://github.com/Quadrats/quadrats/compare/v0.4.2...v0.4.3) (2021-11-30)

### Bug Fixes

- **heading:** build issue for line-break ([49e6f19](https://github.com/Quadrats/quadrats/commit/49e6f19bb0d25de725aeb8e484683e8d4ea9992e))

## [0.4.2](https://github.com/Quadrats/quadrats/compare/v0.4.0...v0.4.2) (2021-11-30)

### Bug Fixes

- **footnote:** add missing footnote toolbar package ([14a2491](https://github.com/Quadrats/quadrats/commit/14a2491ea1b51fa929fc3a02715dc797046da6f4))
- **line-break:** correct deps name for missing components ([9f3f7a6](https://github.com/Quadrats/quadrats/commit/9f3f7a6fcbf86f44355e79c7cfe029255ac04ffa))

## [0.4.1](https://github.com/Quadrats/quadrats/compare/v0.4.0...v0.4.1) (2021-11-30)

### Bug Fixes

- **line-break:** correct deps name for missing components ([9f3f7a6](https://github.com/Quadrats/quadrats/commit/9f3f7a6fcbf86f44355e79c7cfe029255ac04ffa))

# [0.4.0](https://github.com/Quadrats/quadrats/compare/v0.2.0...v0.4.0) (2021-11-30)

### Features

- **line-break:** refactor line break implement on paragraph element ([4dc544e](https://github.com/Quadrats/quadrats/commit/4dc544ebb4181720e985905abd8d77f3bb3abf70))

# [0.3.0](https://github.com/Quadrats/quadrats/compare/v0.2.0...v0.3.0) (2021-11-30)

### Features

- **line-break:** refactor line break implement on paragraph element ([4dc544e](https://github.com/Quadrats/quadrats/commit/4dc544ebb4181720e985905abd8d77f3bb3abf70))

# [0.2.0](https://github.com/Quadrats/quadrats/compare/v0.1.0...v0.2.0) (2021-11-30)

### Bug Fixes

- **create-line-break:** fixed toggle-line-break path given ([63cdaeb](https://github.com/Quadrats/quadrats/commit/63cdaeb85d2ed05f026bb213b9385312ad85e38b))
- **lin-break:** fixed line-break logic ([10eb6e2](https://github.com/Quadrats/quadrats/commit/10eb6e271192f5d015d2ae96d91f3b65c984aeb8))
- **line-break-icon:** append enter-line-break margin initializing logic ([21e2c45](https://github.com/Quadrats/quadrats/commit/21e2c4565a94f2ddccd88ec45b6aefda700cbf4c))
- **line-break-shift:** completed lin-break-shift logic ([47da0ea](https://github.com/Quadrats/quadrats/commit/47da0ea3d67a3c7616dc26e2ec7af7105779b68e))
- resolve merge conflicts ([c7c52f9](https://github.com/Quadrats/quadrats/commit/c7c52f9bbc6f0a6421263a7861c17817936cae0f))

### Features

- add footnote i18n ([1fd7168](https://github.com/Quadrats/quadrats/commit/1fd7168d777cfefcaba84087354ad5ba13076bbf))
- add podcast-apple embed ([7a7098e](https://github.com/Quadrats/quadrats/commit/7a7098e1d9167cf3113afe2e4961e7a7968734a5))
- add podcast, fn icon ([d83235e](https://github.com/Quadrats/quadrats/commit/d83235ec6af38bc2b3f1864bbdfa42159bb17284))
- **bold:** append bold variant logic ([510b169](https://github.com/Quadrats/quadrats/commit/510b169c29cc45954394a5f04cd2465c5229e192))
- **core/\*:** append some mark and variant shared logic ([cf7b071](https://github.com/Quadrats/quadrats/commit/cf7b071bf7ff7c3da15bdf9065abe7d73a5e58b3))
- **create-line-break:** fixed back-space inserting logic ([2e5402c](https://github.com/Quadrats/quadrats/commit/2e5402ca4df7e9b8ee144beb34baea54da09d83b))
- **create-toggle-mark-creator:** append same-type disjoin logic ([12fabc1](https://github.com/Quadrats/quadrats/commit/12fabc1d5bec87989e72593ac4c7f334ab146529))
- footnote implement ([475c726](https://github.com/Quadrats/quadrats/commit/475c726e6b2c7f667fbb14f76e7f3d5f6ae72a89))
- footnote jsx render ([925a7d2](https://github.com/Quadrats/quadrats/commit/925a7d2150a0d1c0b71228ca4fd7782b756e92e3))
- footnote underscore ([589c2b3](https://github.com/Quadrats/quadrats/commit/589c2b3fa9b37b5bd88a23d5b81c85ecf1199896))
- **highlight:** append highlight variant logic ([df8b294](https://github.com/Quadrats/quadrats/commit/df8b294036730e528c8b4c79f5b5bc0b463efac6))
- **icons/\*:** append some icon definitions ([eb16dc8](https://github.com/Quadrats/quadrats/commit/eb16dc831fb1987ae1a736afd118a4c562c48cf4))
- **italic:** append italic variant logic ([8eb66ed](https://github.com/Quadrats/quadrats/commit/8eb66edef82e7c8bd19054d29016c698247eb55c))
- **line-break-shift-enter:** append shift+enter line-break logic and displaying ([9a3378f](https://github.com/Quadrats/quadrats/commit/9a3378f3b5e598f7e535430c36b177cefb687467))
- **line-break:** append line-break draft ([12266a7](https://github.com/Quadrats/quadrats/commit/12266a7da4909384044ed748c2063d2d89d4f103))
- **line-break:** completed line-break feature ([b86c0e4](https://github.com/Quadrats/quadrats/commit/b86c0e450bed8f65ad8bd6f4e08946e1855d01e4))
- **playground-editor:** applied modifications ([a12c1fd](https://github.com/Quadrats/quadrats/commit/a12c1fd2d05b61c720a56dfb401c45c409dc482f))
- podcast locales text ([70ee9df](https://github.com/Quadrats/quadrats/commit/70ee9df6107ac097e56521d20ed76dc683b0b95a))
- podcast, spotify embed stories ([61a1905](https://github.com/Quadrats/quadrats/commit/61a190579bb6c447b623ba3295517f64bea68e25))
- restore footnote text when editing ([4392598](https://github.com/Quadrats/quadrats/commit/43925984e5ccf0a3e3ab238700276e9c21a2571a))
- **spotify:** completed spotify embed feature ([09db40e](https://github.com/Quadrats/quadrats/commit/09db40edba7cf44cb778069a057b278438e3ccc9))
- **spotify:** renaming spotify naming ([21037a3](https://github.com/Quadrats/quadrats/commit/21037a3882e094fa1b9436293dceac463cdc8262))
- stories ([73bbdfb](https://github.com/Quadrats/quadrats/commit/73bbdfb9c448440ee2c4ddceef39308ad65c3710))
- **strikethrough:** append strikethrough variant logic ([545bf2d](https://github.com/Quadrats/quadrats/commit/545bf2db1252c14cf251d20b97061d43165fd16e))
- **underline:** append unserline variant logic ([80a3c46](https://github.com/Quadrats/quadrats/commit/80a3c46a4f37bbc974d7e999f25201cf71b63ac2))
- upgrade dependencies and fix type error ([93d4fab](https://github.com/Quadrats/quadrats/commit/93d4fab460d0939f2f3bceef40015580140ba168))

# [0.1.0](https://github.com/Quadrats/quadrats/compare/v0.0.2...v0.1.0) (2021-01-05)

### Code Refactoring

- **common/embed/twitter:** only need tweetId for embeding twitter tweet ([815b219](https://github.com/Quadrats/quadrats/commit/815b219a25ee02eec63ffafece0e626884c7d9d3))
- **react:** extract css files instead of auto injecting ([e5943b3](https://github.com/Quadrats/quadrats/commit/e5943b3715099476d2455ae3cb2f611389d0feaf))

### BREAKING CHANGES

- **react:** Please import css or scss files from each packages
- **common/embed/twitter:** The TwitterEmbedStrategy only record tweetId, remove account and rename hash to
  tweetId

## [0.0.2](https://github.com/Quadrats/quadrats/compare/v0.0.1...v0.0.2) (2020-12-21)

### Bug Fixes

- **react:** add sideEffects about style ([89138b4](https://github.com/Quadrats/quadrats/commit/89138b4f424f6ab071f24154a83efc051907d7da))

## 0.0.1 (2020-12-18)

**Note:** Version bump only for package quadrats
