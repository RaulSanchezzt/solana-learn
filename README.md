# Solana Learn

## Setup

First intall all this software in your computer requisites:

- https://www.rust-lang.org/tools/install
- https://solana.com/es/docs/intro/installation
- https://www.anchor-lang.com/docs/installation#install-anchor-cli
- https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating
- https://yarnpkg.com/getting-started/install

Once you have installed everything, we can continue:

```zsh
❯ rustc --version
rustc 1.88.0 (6b00bc388 2025-06-23)

❯ solana --version
solana-cli 2.2.21 (src:23e01995; feat:3073396398, client:Agave)

❯ anchor --version
anchor-cli 0.31.1

❯ npm --version
11.4.2

❯ node --version
v24.4.1

❯ yarn --version
1.22.2
```

Then, create a new solana wallet using this command. This wallet is must only be used for development purposes.

```
❯ solana-keygen new
Generating a new keypair

For added security, enter a BIP39 passphrase

NOTE! This passphrase improves security of the recovery seed phrase NOT the
keypair file itself, which is stored as insecure plain text

BIP39 Passphrase (empty for none):

Wrote new keypair to /Users/raul/.config/solana/id.json
====================================================================================
pubkey: 5UiyXra6oiNMzsF9qNgjwz3Ds3P3LuHfVpowMe6N9jtV
====================================================================================
Save this seed phrase and your BIP39 passphrase to recover your new keypair:
                            <PRIVATE PASSPHRASE>
====================================================================================
```

Once you have created your solana wallet, you can see your public address:

```zsh
❯ solana address
5UiyXra6oiNMzsF9qNgjwz3Ds3P3LuHfVpowMe6N9jtV
```

Change the URL RPC to devnet to start testing:

```zsh
❯ solana config set --url devnet
```

Check your current config:

```zsh
❯ solana config get
Config File: /Users/raul/.config/solana/cli/config.yml
RPC URL: https://api.devnet.solana.com
WebSocket URL: wss://api.devnet.solana.com/ (computed)
Keypair Path: /Users/raul/.config/solana/id.json
Commitment: confirmed
```

Request some SOL on the official Faucet of DevNet: https://faucet.solana.com/.
Once you have requested some SOL, check your current balance:

```zsh
❯ solana balance
5 SOL
```

## Wallet Demo

Install and run Next.js:

```zsh
❯ npx create-next-app solana-wallet-demo
Need to install the following packages:
create-next-app@15.4.6
Ok to proceed? (y) y

✔ Would you like to use TypeScript? … No / Yes
✔ Would you like to use ESLint? … No / Yes
✔ Would you like to use Tailwind CSS? … No / Yes
✔ Would you like your code inside a `src/` directory? … No / Yes
✔ Would you like to use App Router? (recommended) … No / Yes
✔ Would you like to use Turbopack for `next dev`? … No / Yes
✔ Would you like to customize the import alias (`@/*` by default)? … No / Yes
Creating a new Next.js app in /Users/raul/Code/solana-learn/solana-wallet-demo.

Using npm.

Initializing project with template: default-tw


Installing dependencies:
- react
- react-dom
- next

Installing devDependencies:
- @tailwindcss/postcss
- tailwindcss


added 100 packages, and audited 101 packages in 9s

40 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities
Success! Created solana-wallet-demo at /Users/raul/Code/solana-learn/solana-wallet-demo

npm notice
npm notice New minor version of npm available! 11.4.2 -> 11.5.2
npm notice Changelog: https://github.com/npm/cli/releases/tag/v11.5.2
npm notice To update run: npm install -g npm@11.5.2
npm notice
```

Enter the new project directory:

```zsh
❯ cd solana-wallet-demo
```

Install solana dependencies inside the project:

```zsh
❯ npm install @solana/web3.js @solana/wallet-adapter-base @solana/wallet-adapter-react @solana/wallet-adapter-react-ui @solana/wallet-adapter-wallets
⠋
```

Install Tailwind CSS:

```zsh
❯ npm install -D tailwindcss postcss autoprefixer
```
