## [1.0.2](https://github.com/icco/videos/compare/v1.0.1...v1.0.2) (2027-01-02)

### Miscellaneous Chores

* **deps:** bump minimatch from 11.0.23 to 11.0.31 ([#68](https://github.com/icco/videos/issues/68)) ([58bd23b](https://github.com/icco/videos/commit/58bd23b072da6c5095a7bedaea3ac31cf7b608f5))

## [1.0.1](https://github.com/icco/videos/compare/v1.0.0...v1.0.1) (2026-12-30)

### Miscellaneous Chores

* **deps:** bump the github-actions group with 2 updates ([#67](https://github.com/icco/videos/issues/67)) ([ef48b88](https://github.com/icco/videos/commit/ef48b8824c0f11f4ca7df6a6f92d321afbeb6cda))

## 1.0.0 (2026-12-28)

### Features

* add video uploader and gallery ([#1](https://github.com/icco/videos/issues/1)) ([7295f69](https://github.com/icco/videos/commit/7295f69a02fd5702b7c7b856bb3de967af1f1d1f))
* add video watch pages and align footer ([#6](https://github.com/icco/videos/issues/6)) ([2752eea](https://github.com/icco/videos/commit/2752eea3140da5712e921e55d40007a67de9226c))
* generate social thumbnail images for videos ([#35](https://github.com/icco/videos/issues/35)) ([84c043a](https://github.com/icco/videos/commit/84c043a59db29db227aaa462dca70b1be9e6974b))
* summarize videos with gemini and display metadata ([#36](https://github.com/icco/videos/issues/36)) ([974fd66](https://github.com/icco/videos/commit/974fd6611044b3033b02d23bc1950a6634f7495c))
* support mkv uploads ([#11](https://github.com/icco/videos/issues/11)) ([fc2c8cb](https://github.com/icco/videos/commit/fc2c8cb6f474ffce3f6f2fedeed8f90c5cae411a))
* support streaming video uploads up to 2 gib ([#13](https://github.com/icco/videos/issues/13)) ([f76344d](https://github.com/icco/videos/commit/f76344d02b6dc1bea31983ada35cef0b5ee28d0f))
* transcode all video uploads to av1 webm ([#12](https://github.com/icco/videos/issues/12)) ([8d6b7ba](https://github.com/icco/videos/commit/8d6b7ba2177d77f42f798dbe532187b55cab2270))
* use a filename index and stream watch pages ([#7](https://github.com/icco/videos/issues/7)) ([019ce8e](https://github.com/icco/videos/commit/019ce8ed99274381fd73aa051d1de2d7c38d5874))

### Bug Fixes

* align videos with shared site ui ([#5](https://github.com/icco/videos/issues/5)) ([3513d8f](https://github.com/icco/videos/commit/3513d8f98315afe5d6610b89304b4d9361845c11))
* **ci:** cut a daily release with semantic-release ([#65](https://github.com/icco/videos/issues/65)) ([f580fd1](https://github.com/icco/videos/commit/f580fd10881104ed660cb950313898609a6b4ee6))
* **ci:** cut a major release for untyped breaking commits ([#66](https://github.com/icco/videos/issues/66)) ([ecbb39c](https://github.com/icco/videos/commit/ecbb39cd53b32e06004dc894c9dcb916a46cfddb))
* **ci:** pin actions and match production versions ([#43](https://github.com/icco/videos/issues/43)) ([b17d3a3](https://github.com/icco/videos/commit/b17d3a34b3b0340f887d445742b439a10844075a))
* **ci:** rebuild the runner stage so apt picks up ffmpeg fixes ([#55](https://github.com/icco/videos/issues/55)) ([dad90b8](https://github.com/icco/videos/commit/dad90b8002fb5638a045cfe28d1a9448c228d374))
* **deps:** pin typescript to 6.0 and upgrade dependencies ([#42](https://github.com/icco/videos/issues/42)) ([fec6265](https://github.com/icco/videos/commit/fec62653eb85b6647d9ed2201c6fbde43434e204))
* drop the openssl ca workaround now that node 26.12.1 ships ([#34](https://github.com/icco/videos/issues/34)) ([85c26e2](https://github.com/icco/videos/commit/85c26e2cda0753836baa52c73013e6c54aae7a7f)), closes [#33](https://github.com/icco/videos/issues/33)
* drop unsafe-inline from script-src ([#61](https://github.com/icco/videos/issues/61)) ([97ef759](https://github.com/icco/videos/commit/97ef75972c6f06d0bdd2e191a08ae4d713fbb1f6)), closes [icco/nextjs-template#21](https://github.com/icco/nextjs-template/issues/21)
* inherit local github packages credentials ([#23](https://github.com/icco/videos/issues/23)) ([d3eb99c](https://github.com/icco/videos/commit/d3eb99c6a2d8a120360f2f5192ac59278766c919))
* keep codeql action versions in sync ([#4](https://github.com/icco/videos/issues/4)) ([2d6db0f](https://github.com/icco/videos/commit/2d6db0fce38345c8b527bde317b587118328d450)), closes [#2](https://github.com/icco/videos/issues/2) [#3](https://github.com/icco/videos/issues/3)
* Modify gaxios uuid version and clean up exclusions ([7219d5a](https://github.com/icco/videos/commit/7219d5a144c79f4d849d16895d8c888080065c5e))
* patch uuid and restore dependabot authentication ([#9](https://github.com/icco/videos/issues/9)) ([36baa9f](https://github.com/icco/videos/commit/36baa9fe16475253d5b548b9de498b5efc9451ec))
* process uploaded videos in the background ([#14](https://github.com/icco/videos/issues/14)) ([9a39c31](https://github.com/icco/videos/commit/9a39c31a7bbdc4ad53a4c3732a80e0e925555828))
* reject video uploads without filenames ([#24](https://github.com/icco/videos/issues/24)) ([bebf136](https://github.com/icco/videos/commit/bebf13633ed97fa4aa3dd3a496fe75a6e7cede55))
* use patched system ca store for node until emudhra fix ships ([#33](https://github.com/icco/videos/issues/33)) ([eaad185](https://github.com/icco/videos/commit/eaad1856d5646eebb39c9196dbd3df51b7d094a2))
* widen video pages to match footer ([#8](https://github.com/icco/videos/issues/8)) ([7c84417](https://github.com/icco/videos/commit/7c84417531e9ad5d868766bfd9cf10184d8fb6ab))

### Miscellaneous Chores

* **build:** exclude [@icco](https://github.com/icco) packages from pnpm minimum release age ([#50](https://github.com/icco/videos/issues/50)) ([b51ef92](https://github.com/icco/videos/commit/b51ef9280eb7525c44f12c995bb83f1c9c838464))
* bump @google-cloud/storage from 8.2.0 to 8.3.0 ([#17](https://github.com/icco/videos/issues/17)) ([e08f453](https://github.com/icco/videos/commit/e08f4535061e36ae593df405b22bb9a55b786a8a))
* bump @icco/react-common from 2026.11011.1 to 2026.11013.1 ([#30](https://github.com/icco/videos/issues/30)) ([abdaeb2](https://github.com/icco/videos/commit/abdaeb238e5322f38bbba4db55b80156e30cefec))
* bump @wrksz/themes from 1.2.0 to 2.0.2 ([#10](https://github.com/icco/videos/issues/10)) ([32070c8](https://github.com/icco/videos/commit/32070c8391594bf3d7f91f026970afa370ec6cae))
* bump actions/setup-node from 7.0.0 to 7.1.0 ([#19](https://github.com/icco/videos/issues/19)) ([4a0a513](https://github.com/icco/videos/commit/4a0a5131cc2f0615211dc412a5a6baea55bf7d28))
* bump github/codeql-action/analyze from 4.38.1 to 4.38.2 ([#2](https://github.com/icco/videos/issues/2)) ([773ab6e](https://github.com/icco/videos/commit/773ab6ed30644e00740cb54f53e7c2fdc7d56f84))
* bump github/codeql-action/init from 4.38.1 to 4.38.2 ([#3](https://github.com/icco/videos/issues/3)) ([2d8e492](https://github.com/icco/videos/commit/2d8e4929f60f51a3e3ffcc805ddce287e352164a))
* bump the codeql group with 2 updates ([#18](https://github.com/icco/videos/issues/18)) ([6df3204](https://github.com/icco/videos/commit/6df3204319109c5461bc3f548994a709685cd846))
* **deps:** bump @icco/react-common from 2026.11017.2 to 2026.11019.1 in the npm group across 1 directory ([#40](https://github.com/icco/videos/issues/40)) ([afdff04](https://github.com/icco/videos/commit/afdff043460e9ec838efc29db2184d06a47b26dd))
* **deps:** bump actions/setup-node from 7.1.0 to 7.2.0 in the github-actions group ([#59](https://github.com/icco/videos/issues/59)) ([3b58205](https://github.com/icco/videos/commit/3b58205054e339d54874067258fc8a036ba2b317))
* **deps:** bump cross-spawn from 7.0.6 to 7.1.2 ([#54](https://github.com/icco/videos/issues/54)) ([29efabc](https://github.com/icco/videos/commit/29efabc07537e8fc608f54fdd86314aa3c4806b1))
* **deps:** bump docker/login-action from 4.7.0 to 4.8.0 in the github-actions group ([#44](https://github.com/icco/videos/issues/44)) ([7fcfaa0](https://github.com/icco/videos/commit/7fcfaa087d11fa5afc9ca701d4451614287e631f))
* **deps:** bump minimatch from 11.0.9 to 11.0.10 ([#56](https://github.com/icco/videos/issues/56)) ([d0dd2f9](https://github.com/icco/videos/commit/d0dd2f91f8b9593df4c83070c1e8b9312b011756))
* **deps:** bump the github-actions group with 2 updates ([#38](https://github.com/icco/videos/issues/38)) ([5cc0d94](https://github.com/icco/videos/commit/5cc0d947366de3e5cd7e3adcb073a4e573df09d1))
* **deps:** bump the github-actions group with 2 updates ([#62](https://github.com/icco/videos/issues/62)) ([154b894](https://github.com/icco/videos/commit/154b8947b03c28216d1f45046197aadf89299561))
* **deps:** bump the github-actions group with 3 updates ([#41](https://github.com/icco/videos/issues/41)) ([1b3cd3e](https://github.com/icco/videos/commit/1b3cd3ee1b716c43b4ba09ca825358e76c15dea1))
* **deps:** bump the github-actions group with 3 updates ([#53](https://github.com/icco/videos/issues/53)) ([a4035e0](https://github.com/icco/videos/commit/a4035e05b7a7b9b175bc1fbf68f6137d1d8b61a8))
* **deps:** bump the github-actions group with 3 updates ([#57](https://github.com/icco/videos/issues/57)) ([35d4edb](https://github.com/icco/videos/commit/35d4edb12ae6b27b02639ecf43af70632cd29ba0))
* **deps:** bump the npm group across 1 directory with 10 updates ([#49](https://github.com/icco/videos/issues/49)) ([7b759bf](https://github.com/icco/videos/commit/7b759bfe4416e067dc3683d0c1d753ac3a17dc18))
* **deps:** bump the npm group across 1 directory with 8 updates ([#39](https://github.com/icco/videos/issues/39)) ([6da55c2](https://github.com/icco/videos/commit/6da55c2a00396a2137502be88f65eed68d7b953c))
* **deps:** bump the npm group with 10 updates ([#63](https://github.com/icco/videos/issues/63)) ([64a5b80](https://github.com/icco/videos/commit/64a5b804ac897a987e47d195fddf29dd0dae8b7d))
* **deps:** bump the npm group with 3 updates ([#58](https://github.com/icco/videos/issues/58)) ([5809620](https://github.com/icco/videos/commit/58096200a7c08344f0a3c1799ea5877d74ac7120))
* **deps:** bump the npm group with 7 updates ([#60](https://github.com/icco/videos/issues/60)) ([bd01642](https://github.com/icco/videos/commit/bd01642632ad460270d2cb869332eebecb38ac7d))
* **deps:** bump the npm group with 8 updates ([#45](https://github.com/icco/videos/issues/45)) ([f28e20f](https://github.com/icco/videos/commit/f28e20f3cbf1e6ffcf01d6fbb3a39028fda6cfb0))
* **deps:** group dependabot updates with a 7 day cooldown ([#31](https://github.com/icco/videos/issues/31)) ([936b5da](https://github.com/icco/videos/commit/936b5dac92e9aecfb758435c026cfe175d718ee6))
* **deps:** replace heroicons with lucide-react ([#52](https://github.com/icco/videos/issues/52)) ([24c7285](https://github.com/icco/videos/commit/24c7285a6b6afcd34e477fd4143f3d56f82f270a))
* **deps:** upgrade dependencies ([#51](https://github.com/icco/videos/issues/51)) ([4ed3d1c](https://github.com/icco/videos/commit/4ed3d1c8fe4a184978b947fe045286089c524cde))
* **deps:** upgrade dependencies ([#64](https://github.com/icco/videos/issues/64)) ([44f34d5](https://github.com/icco/videos/commit/44f34d5e97d3ff392f607a3b7a5979334070187e))
* **deps:** upgrade next to 16.4.3 ([#37](https://github.com/icco/videos/issues/37)) ([030e6cd](https://github.com/icco/videos/commit/030e6cd9e0ba5545374ac2e44876b355c5735246))
* pnpm upgrade ([5fde496](https://github.com/icco/videos/commit/5fde496df81b0acdc342eccbbc36f04b3aeae127))
* pnpm upgrade ([7513534](https://github.com/icco/videos/commit/75135347917e9952e8cac3155452e37988597355))
* redeploy ([408786f](https://github.com/icco/videos/commit/408786f2c60b3687d156ef6f1609e582906d246e))
* redeploy ([ae54eb7](https://github.com/icco/videos/commit/ae54eb740b0f01de243f045da870e572c69b321f))
* **telemetry:** export opentelemetry traces ([#46](https://github.com/icco/videos/issues/46)) ([3e579e6](https://github.com/icco/videos/commit/3e579e6755c31d863eec495c8175020380c50269))
* update documents ([d6ecb8b](https://github.com/icco/videos/commit/d6ecb8bf21a4fc8904f8785795e4aa865594030f))

### Other Changes

* Initial commit ([4223506](https://github.com/icco/videos/commit/422350638cc2a70ca25582b545b4e8a4c6b07a25))
