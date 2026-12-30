# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who need a QR code fast and do not want to make an account. They may be on a phone or a
desktop, and they often want the image to keep or print.

## Product Purpose

qrgen turns a link or any text into a QR code that can be downloaded as a PNG image. It runs
fully in the browser. No text is sent to a server, so there is nothing to sign in to and no
upload limit.

## Capabilities and Constraints

- One screen, one job: enter a link or text, generate a 1024 x 1024 px PNG, download it.
- The QR code is drawn on the device with the `qrcode` package. There is no backend.
- A QR code holds a limited amount of data. Too long text shows a clear error with a way back.
- Very short messages such as "hello" are accepted. They do not have to be links.
- The site is a static Vite build hosted on Vercel. The live URL is
  <https://qrcode-gen-khaki-mu.vercel.app>.

## Brand Commitments

Quiet, practical, and plain-spoken. The page says what it does in the same words a user would
use. It makes no claims about speed, safety, or quality that the code cannot back.

## Evidence on Hand

- `README.md` covers local use, the build, and deployment.
- `src/` holds the form, the result panel, the panel swap, and the design tokens.
- `DESIGN.md` records the visual system that the code uses.
