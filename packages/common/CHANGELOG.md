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

### Features

- **embed:** accept embed map html for google map embeds ([e3b445d](https://github.com/Quadrats/quadrats/commit/e3b445d03c52af51f9d7b2891b7d0fb9698c6abd))
- **embed:** add google map embed strategy and renderers ([063b4b3](https://github.com/Quadrats/quadrats/commit/063b4b310b5fe04b28db0ea49724df4d364a5426))
- **html-deserializer:** deserialize pasted html into editor fragment ([baf112d](https://github.com/Quadrats/quadrats/commit/baf112dc0b0b0779269ed25740d61204409d05f4))
- **html-deserializer:** deserialize tables, captions and mark highlights ([34239a0](https://github.com/Quadrats/quadrats/commit/34239a04518a97846cae078186a6fb9704b23642))
- **list:** allow nested first list item to indent deeper on tab ([054fa87](https://github.com/Quadrats/quadrats/commit/054fa877d2ac6ed9306b4d5c7285bcf16bb4c3b0))

## [1.1.11](https://github.com/Quadrats/quadrats/compare/v1.1.10...v1.1.11) (2026-02-21)

### Bug Fixes

- **common/file-uploader:** handle non-success status by removing node instead of throwing ([d439729](https://github.com/Quadrats/quadrats/commit/d439729d62304950d8fe7141e2fde761a45b8743))

## [1.1.10](https://github.com/Quadrats/quadrats/compare/v1.1.9...v1.1.10) (2026-02-13)

### Features

- **common/file-uploader:** give onerror type ([f8aa22b](https://github.com/Quadrats/quadrats/commit/f8aa22be43a6464aea0199c2d991ac604b12d6de))
- **common/file-uploader:** remove element when upload failed ([ea817d2](https://github.com/Quadrats/quadrats/commit/ea817d23e179088f8bbeaf96eba34872da713653))
- **common/file-uploader:** trigger onerror ([bee482b](https://github.com/Quadrats/quadrats/commit/bee482ba329dedf364962e680369465216c09f9c))

## [1.1.9](https://github.com/Quadrats/quadrats/compare/v1.1.8...v1.1.9) (2025-12-26)

**Note:** Version bump only for package @quadrats/common

## [1.1.7](https://github.com/Quadrats/quadrats/compare/v1.1.6...v1.1.7) (2025-11-21)

### Bug Fixes

- **common/accordion:** with of accordion ([f9253a0](https://github.com/Quadrats/quadrats/commit/f9253a05945c1f09f6a49628cc6616e8f4b8aaf5))
- **common/table:** with of table ([106d50e](https://github.com/Quadrats/quadrats/commit/106d50eb8c3ff88aba715e602d2149f83a808c31))

### Features

- **common/blockquote:** normalizeNode ([bb99095](https://github.com/Quadrats/quadrats/commit/bb990956a1829652048321038098d60bb72cbcfa))

## [1.1.5](https://github.com/Quadrats/quadrats/compare/v1.1.4...v1.1.5) (2025-11-04)

### Bug Fixes

- **common/file-uploader:** insert file-uploader ([0def12f](https://github.com/Quadrats/quadrats/commit/0def12f170c9e39ce7d9bbd43e4e34cb962b842c))
- **common:** insert card/carousel/embed/file-uploader ([488588f](https://github.com/Quadrats/quadrats/commit/488588f317274730228d7bcb9f6cada72f4b93e9))

## [1.1.4](https://github.com/Quadrats/quadrats/compare/v1.1.3...v1.1.4) (2025-10-22)

### Bug Fixes

- **common/image:** remove figureType from image element ([814ae36](https://github.com/Quadrats/quadrats/commit/814ae36e1f3f2e7e2a43c2b3bc276433474cb74c))

## [1.1.1](https://github.com/Quadrats/quadrats/compare/v1.1.0...v1.1.1) (2025-10-17)

### Bug Fixes

- **common/table:** fix table backspace behavior ([2d1aef8](https://github.com/Quadrats/quadrats/commit/2d1aef83fce95a4a9e5d02d2fef4a447e4725269))

# [1.1.0](https://github.com/Quadrats/quadrats/compare/v1.0.0...v1.1.0) (2025-10-14)

### Bug Fixes

- **common/blockquote:** block invalid types ([5266805](https://github.com/Quadrats/quadrats/commit/52668056d641f97bc2140879be462de9ab551f9b))
- **common/file-uploader:** block file uploader when in invalid entry ([60183a5](https://github.com/Quadrats/quadrats/commit/60183a5b8dcf4643b0df00d7c65d7aee1c3dfd23))
- **common/table:** create paragraph after table ([747c2f2](https://github.com/Quadrats/quadrats/commit/747c2f2ad753474d47c6d4e75addb62ce7c1804a))
- **common/table:** fix copy & paste excel table content, [#86](https://github.com/Quadrats/quadrats/issues/86)ev1z1xh ([5a4b56c](https://github.com/Quadrats/quadrats/commit/5a4b56c5bf3c6a981a7f09c7a6bf3fe0c610988c)), closes [#86ev1z1](https://github.com/Quadrats/quadrats/issues/86ev1z1)
- **common/table:** fix copy & paste table cell text ([3ee7514](https://github.com/Quadrats/quadrats/commit/3ee751484c3f80902c14f23780248cc93ef68bf0))
- **common/table:** fix table build error ([bc87353](https://github.com/Quadrats/quadrats/commit/bc87353a1ecc64fd19be3604386c25814635a533))
- **common/table:** limit table cell children types, [#86](https://github.com/Quadrats/quadrats/issues/86)eux4g8e ([602585b](https://github.com/Quadrats/quadrats/commit/602585b73fb3dd5dbb836d0689f73843c2fd730e)), closes [#86eux4g8](https://github.com/Quadrats/quadrats/issues/86eux4g8)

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
- **icons:** add table set column/row title icons ([5a67c0d](https://github.com/Quadrats/quadrats/commit/5a67c0dd4f65d717b82823aa0a9851bef2768080))
- **react/table:** pinned/unpinned action icon ([c6b70c4](https://github.com/Quadrats/quadrats/commit/c6b70c43cc24c0fe640d3a461de4294e44fd8e6d))
- **react/table:** prevent selection toolbar collapse with focus toolbar ([19d5133](https://github.com/Quadrats/quadrats/commit/19d51337cea60a2797f2f0c6eb36b8b4faf07ddf))
- **react/table:** unlimit table rows ([16bc548](https://github.com/Quadrats/quadrats/commit/16bc5483043c21ba636954d21599e42acf5528fd))
- remove tanstack react table ([60130e7](https://github.com/Quadrats/quadrats/commit/60130e7d23e534d74741d5feb03444391b8ecd3b))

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
- **common/carousel:** creaet carousel element ([bf30e70](https://github.com/Quadrats/quadrats/commit/bf30e70a06e71e30dc28ceff12df677aa10f355e))
- **common/carousel:** createCarousel ([ee217c7](https://github.com/Quadrats/quadrats/commit/ee217c716ee23c8a5361e9bb43134625e6e7b1eb))
- **common/carousel:** defined typings and constants ([2104014](https://github.com/Quadrats/quadrats/commit/21040143e59bb9e413c475de90a513a826876ed3))
- **common/carousel:** export createCarousel ([a5a090d](https://github.com/Quadrats/quadrats/commit/a5a090d3870fbc2b5412baaa638aef3ef71e93e0))
- **common/carousel:** give ratio to images component ([71e1c66](https://github.com/Quadrats/quadrats/commit/71e1c66b8407668589e7af789acd32889c3e7cd9))
- **common/carousel:** give ratio to placeholder ([3395745](https://github.com/Quadrats/quadrats/commit/33957459b48154cb5e845ad267326194c88223aa))
- **common/carousel:** insert carousel ([7791925](https://github.com/Quadrats/quadrats/commit/7791925c64563b25da9df3df9700c4fb2f86b895))
- **common/carousel:** update carousel ([8b7e861](https://github.com/Quadrats/quadrats/commit/8b7e861cb8ae7bf9061e0be3d45a7baa94a39eb4))
- **common/embed:** add align type ([4b5e504](https://github.com/Quadrats/quadrats/commit/4b5e504890aa84b71dc5fb723f2fa32d4087fb36))
- **common/embed:** insert embed placeholder ([8f500e1](https://github.com/Quadrats/quadrats/commit/8f500e15876bd9fc185c8fd99449973462eda820))
- **common/file-uploader:** insert placeholder ([0c8f33c](https://github.com/Quadrats/quadrats/commit/0c8f33c4877c5ec5201a348b596ef8345e1ef153))
- **common/heading:** extended heading type to contain align property ([fe93044](https://github.com/Quadrats/quadrats/commit/fe93044075a76893414d29f727c0980bf838c4d9))
- **common/image:** add align props ([11fcdd3](https://github.com/Quadrats/quadrats/commit/11fcdd3b0a2284936c1b0be30efa313c5eb7c01a))
- **common/list:** add labels props to control list max level ([1703260](https://github.com/Quadrats/quadrats/commit/1703260abd8bd1dd3899e47311ffded336d4337c))
- **common/paragraph:** common paragraph ([640ecae](https://github.com/Quadrats/quadrats/commit/640ecae6457d50de9b5e62999920245dbdb928e4))
- **common/paragraph:** extended paragraph to contain align property ([424c224](https://github.com/Quadrats/quadrats/commit/424c2247d14f43887051eccebf5cc0499cdbff50))
- **react/card:** card layout ([dc0031c](https://github.com/Quadrats/quadrats/commit/dc0031cf3b1491a60661ddc56954a1a11784592b))
- **react/card:** insert card element ([ac95921](https://github.com/Quadrats/quadrats/commit/ac95921a2a583d5fb47bf5309f8358bb86801b20))
- **react/carousel:** error case style ([251c8d8](https://github.com/Quadrats/quadrats/commit/251c8d8e19c51987fbdadf28704b78d0f2dbd378))
- **react/components:** components layout ([9115434](https://github.com/Quadrats/quadrats/commit/9115434a3c3dcd8ab567cc66b7334578e1529bce))

## [0.7.7](https://github.com/Quadrats/quadrats/compare/v0.7.6...v0.7.7) (2025-06-30)

### Bug Fixes

- **common/embed:** fix twitter/X embed ([b90dff1](https://github.com/Quadrats/quadrats/commit/b90dff132e50470c263270d31c5865e378ef3e6f))
- **common/embed:** remove above empty section when embed ([da95330](https://github.com/Quadrats/quadrats/commit/da95330e0b5f921334f6c0811e8649417760e99f))
- import JSX from react ([ddc7262](https://github.com/Quadrats/quadrats/commit/ddc7262d2b379fb6408a23c357bb2d0f086d3793))

## [0.7.3](https://github.com/Quadrats/quadrats/compare/v0.7.2...v0.7.3) (2024-08-29)

### Bug Fixes

- **common:** prevent empty paragraph line before uploaded image ([40cd44a](https://github.com/Quadrats/quadrats/commit/40cd44a3f6bd631124fe4555edb316beb688fe13))

## [0.7.2](https://github.com/Quadrats/quadrats/compare/v0.7.1...v0.7.2) (2023-11-18)

**Note:** Version bump only for package @quadrats/common

## [0.7.1](https://github.com/Quadrats/quadrats/compare/v0.7.0...v0.7.1) (2023-07-24)

**Note:** Version bump only for package @quadrats/common

# [0.7.0](https://github.com/Quadrats/quadrats/compare/v0.6.7...v0.7.0) (2023-05-29)

**Note:** Version bump only for package @quadrats/common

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

**Note:** Version bump only for package @quadrats/common

## [0.6.2](https://github.com/Quadrats/quadrats/compare/v0.6.1...v0.6.2) (2022-03-02)

**Note:** Version bump only for package @quadrats/common

## [0.6.1](https://github.com/Quadrats/quadrats/compare/v0.6.0...v0.6.1) (2022-03-01)

### Bug Fixes

- **core:** QuadratsEditor type ([59cb642](https://github.com/Quadrats/quadrats/commit/59cb6426b6c587e07727f217fae90b7ac70bb032))

# [0.6.0](https://github.com/Quadrats/quadrats/compare/v0.5.10...v0.6.0) (2022-02-26)

### Bug Fixes

- **common/file-uploader:** revert undo feature ([d8f638c](https://github.com/Quadrats/quadrats/commit/d8f638c9588654cb5c985dbbda6edd678e55dbf6))

### Features

- **common/block-quote:** support line-break in quote ([245420f](https://github.com/Quadrats/quadrats/commit/245420fefb4163e8bd127992b80fa2238756953c))
- **core/link:** move selection after insertLink ([4b4aa7f](https://github.com/Quadrats/quadrats/commit/4b4aa7ff38d560475210d0818e2c06f12e87d420))

## [0.5.10](https://github.com/Quadrats/quadrats/compare/v0.5.9...v0.5.10) (2022-01-28)

### Bug Fixes

- podcast language use same as input language ([12e42b0](https://github.com/Quadrats/quadrats/commit/12e42b0d82f7d3fb35b20619df8fd2f5ca2a8cf5))

## [0.5.9](https://github.com/Quadrats/quadrats/compare/v0.5.8...v0.5.9) (2022-01-25)

**Note:** Version bump only for package @quadrats/common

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

**Note:** Version bump only for package @quadrats/common

## [0.4.5](https://github.com/Quadrats/quadrats/compare/v0.4.4...v0.4.5) (2021-12-13)

### Bug Fixes

- **input_block:** invalidate unfinished stored input_block element crash the editor ([a002e78](https://github.com/Quadrats/quadrats/commit/a002e783c16d68cb9a57e07d62a3e73e3ba03146))
- **link:** empty link paste issue ([4a107fd](https://github.com/Quadrats/quadrats/commit/4a107fdda2dedc4e0f4b06e0cc2268054a29363f))

### Features

- add useFootnotes and useFootnotesFromNodes for get all footnotes ([9f2e4ee](https://github.com/Quadrats/quadrats/commit/9f2e4eebc2b3b612d9f3e67cbc4b1c7342659679))

## [0.4.4](https://github.com/Quadrats/quadrats/compare/v0.4.3...v0.4.4) (2021-12-04)

### Bug Fixes

- **link:** prevent empty link wrap caused crash with cjk input method ([268efad](https://github.com/Quadrats/quadrats/commit/268efadc1dafe078b3cb3247e701576bda7de909))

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
- **line-break-shift:** completed lin-break-shift logic ([47da0ea](https://github.com/Quadrats/quadrats/commit/47da0ea3d67a3c7616dc26e2ec7af7105779b68e))

### Features

- add podcast-apple embed ([7a7098e](https://github.com/Quadrats/quadrats/commit/7a7098e1d9167cf3113afe2e4961e7a7968734a5))
- **bold:** append bold variant logic ([510b169](https://github.com/Quadrats/quadrats/commit/510b169c29cc45954394a5f04cd2465c5229e192))
- **create-line-break:** fixed back-space inserting logic ([2e5402c](https://github.com/Quadrats/quadrats/commit/2e5402ca4df7e9b8ee144beb34baea54da09d83b))
- **create-toggle-mark-creator:** append same-type disjoin logic ([12fabc1](https://github.com/Quadrats/quadrats/commit/12fabc1d5bec87989e72593ac4c7f334ab146529))
- footnote implement ([475c726](https://github.com/Quadrats/quadrats/commit/475c726e6b2c7f667fbb14f76e7f3d5f6ae72a89))
- **highlight:** append highlight variant logic ([df8b294](https://github.com/Quadrats/quadrats/commit/df8b294036730e528c8b4c79f5b5bc0b463efac6))
- **italic:** append italic variant logic ([8eb66ed](https://github.com/Quadrats/quadrats/commit/8eb66edef82e7c8bd19054d29016c698247eb55c))
- **line-break-shift-enter:** append shift+enter line-break logic and displaying ([9a3378f](https://github.com/Quadrats/quadrats/commit/9a3378f3b5e598f7e535430c36b177cefb687467))
- **line-break:** append line-break draft ([12266a7](https://github.com/Quadrats/quadrats/commit/12266a7da4909384044ed748c2063d2d89d4f103))
- **line-break:** completed line-break feature ([b86c0e4](https://github.com/Quadrats/quadrats/commit/b86c0e450bed8f65ad8bd6f4e08946e1855d01e4))
- restore footnote text when editing ([4392598](https://github.com/Quadrats/quadrats/commit/43925984e5ccf0a3e3ab238700276e9c21a2571a))
- **spotify:** completed spotify embed feature ([09db40e](https://github.com/Quadrats/quadrats/commit/09db40edba7cf44cb778069a057b278438e3ccc9))
- **strikethrough:** append strikethrough variant logic ([545bf2d](https://github.com/Quadrats/quadrats/commit/545bf2db1252c14cf251d20b97061d43165fd16e))
- **underline:** append unserline variant logic ([80a3c46](https://github.com/Quadrats/quadrats/commit/80a3c46a4f37bbc974d7e999f25201cf71b63ac2))
- upgrade dependencies and fix type error ([93d4fab](https://github.com/Quadrats/quadrats/commit/93d4fab460d0939f2f3bceef40015580140ba168))

# [0.1.0](https://github.com/Quadrats/quadrats/compare/v0.0.2...v0.1.0) (2021-01-05)

### Code Refactoring

- **common/embed/twitter:** only need tweetId for embeding twitter tweet ([815b219](https://github.com/Quadrats/quadrats/commit/815b219a25ee02eec63ffafece0e626884c7d9d3))

### BREAKING CHANGES

- **common/embed/twitter:** The TwitterEmbedStrategy only record tweetId, remove account and rename hash to
  tweetId

## [0.0.2](https://github.com/Quadrats/quadrats/compare/v0.0.1...v0.0.2) (2020-12-21)

**Note:** Version bump only for package @quadrats/common

## 0.0.1 (2020-12-18)

**Note:** Version bump only for package @quadrats/common
