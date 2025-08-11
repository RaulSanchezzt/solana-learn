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

## Task Rewards Project

First, initialize a new project with anchor:

```zsh
❯ anchor init task_rewards
yarn install v1.22.22
info No lockfile found.
[1/4] 🔍  Resolving packages...
warning mocha > glob@7.2.0: Glob versions prior to v9 are no longer supported
warning mocha > glob > inflight@1.0.6: This module is not supported, and leaks memory. Do not use it. Check out lru-cache if you want a good and tested way to coalesce async requests by a key value, which is much more comprehensive and powerful.
[2/4] 🚚  Fetching packages...
[3/4] 🔗  Linking dependencies...
[4/4] 🔨  Building fresh packages...
success Saved lockfile.
✨  Done in 9.23s.
Failed to install node modules
Initialized empty Git repository in /Users/raul/Code/solana-learn/task_rewards/.git/
task_rewards initialized
```

Edit `programs/task_rewards/src/lib.rs` and try to build it:

```zsh
❯ anchor build
```

Once it's built, let's get our new Program ID and replace it on the main file _lib.rs_:

```zsh
❯ solana address -k target/deploy/task_rewards-keypair.json
gRKKy6KeUf7Z9LLveAokDPbg2ttPQCoPHazXx77jLt7
```

Compile the project again.
