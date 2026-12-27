<div align="center">

<img src="src/icons/icon128.png" width="96" alt="">

# Nafath Quick Login

Fills your ID on the Saudi National Single Sign-On (Nafath) page and continues the sign-in steps.

<a href="https://chromewebstore.google.com/detail/hnagnpbgdbifpdaamdjpjnjflldndgdh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="store/chrome-web-store-dark.png">
    <img src="store/chrome-web-store-light.png" width="280" alt="Available in the Chrome Web Store">
  </picture>
</a>

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-Support-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/ksa402)

</div>

> **بالعربية:** تعبئة رقم الهوية في صفحة النفاذ الوطني الموحد ومتابعة خطوات الدخول تلقائياً.

![Screenshot](store/screenshot1_1280x800.png)

## Features

- 18 languages: Arabic, English, Spanish, Portuguese, French, German, Italian, Turkish, Indonesian, Filipino, Russian, Chinese, Japanese, Korean, Hindi, Bengali, Urdu and Persian; light or dark with your system
- Fills the saved ID and presses **Login**
- Waits while you approve the request in the Nafath app
- Presses **Redirect** once the approval arrives
- Set the Nafath button of any site once, and it is pressed whenever you open that page
- Turn automatic sign-in off everywhere, or only on the site you have open

![Screenshot](store/screenshot2_1280x800.png)

## Install

Get it from the [Chrome Web Store](https://chromewebstore.google.com/detail/hnagnpbgdbifpdaamdjpjnjflldndgdh).

Or download the zip from the [latest release](https://github.com/ksa402/nafath-quick-login/releases/latest), extract it, and add the folder with **Load unpacked** in `chrome://extensions` (Developer mode).

To run it from source:

1. Clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Choose **Load unpacked** and select the `src` folder.

> The code here may be newer than the version in the store.

## Usage

1. Open the popup, enter your 10-digit ID and save.
2. Open a Nafath sign-in page and approve the request on your phone.

To go straight to Nafath from a site you use:

1. Open the site's sign-in page, open the popup and choose **Set the Nafath button on this site**.
2. Allow access to that site, click its Nafath button and save.

The button is recognised by its text, link, image and place in the page. If nothing on the page clearly matches, nothing is pressed. If the site sends you straight back, it waits a minute before pressing again, so a cancelled sign-in does not loop. Reloading the page presses it again.

![Screenshot](store/screenshot3_1280x800.png)

## Permissions and privacy

| Access | Why |
| --- | --- |
| `storage` | Keeps your ID and settings |
| `*.iam.gov.sa` | Fills the Nafath sign-in page |
| `activeTab`, `scripting` | Let you point to the Nafath button on the page you are on |
| Sites you add | Asked for one site at a time, and given back when you remove the site |

Your ID number is stored locally in the browser, **without encryption**, and is only entered into the Nafath page. No password is stored and the extension makes no network requests of its own. Do not use it on a shared computer.

## Project structure

```text
src/                 # the extension itself
├── manifest.json
├── _locales/        # store name and description translations
├── background/      # runs the button script on the sites the user added
├── content/         # scripts and styles that run on the page
├── icons/           # extension icons
├── popup/           # toolbar popup
├── sites/           # picking, finding and pressing a site's Nafath button
└── shared/          # the design and code every popup shares
tools/package.py     # builds the store upload
```

## Development

```sh
npm install
npm run lint
npm run format
npm run package    # creates dist/<name>-<version>.zip
```

## Support

If this saves you time, you can [buy me a coffee](https://buymeacoffee.com/ksa402).

This is an independent project, not affiliated with or endorsed by Nafath or any government entity.
