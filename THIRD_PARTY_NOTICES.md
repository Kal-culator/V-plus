# Third-Party Notices

This extension incorporates code and model weights derived from third-party open-source software:

## vitap-mate (Offline VTOP Image CAPTCHA Model & Solver)

- **Origin:** Derived from [itsAster0/vitap-mate](https://github.com/itsAster0/vitap-mate) (`rust/vtop-proto/src/captcha.rs`, `rust/vtop-proto/assets/captcha_model.bin`, and MIT test CAPTCHA fixtures)
- **Used in:** `src/features/captcha-solver/` (`model.ts`, `modelData.ts`, `preprocess.ts`, `solver.ts`, `assets/captcha_model.bin`) and `tests/fixtures/captchas/`
- **License:** MIT License

```text
MIT License

Copyright (c) 2026 vitapmate contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
