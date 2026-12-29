# PocketLedger

A lightweight, privacy-first expense tracker that runs entirely in your browser. No account, server, framework, or third-party dependency is required.

## Features

- Record expenses with a description, amount, category, and date.
- View the total and transaction count for a selected month.
- Remove individual entries or clear all saved entries.
- Stores data in browser `localStorage`; your entries are not sent to a server.
- Responsive layout and accessible form labels.

## Run locally

You need Python 3 or another static HTTP server.

```bash
git clone https://github.com/YOUR-GITHUB-USERNAME/pocketledger.git
cd pocketledger
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Run tests

Requires Node.js 18 or later.

```bash
npm test
```

## Privacy and limitations

Data stays in the browser profile where it was entered. Clearing browser site data or switching browsers/devices can remove or make entries unavailable. This starter version does not sync or back up data. Do not use it as accounting, tax, or financial advice.

## Contributing

Issues and pull requests are welcome. Please:
1. Describe the problem or proposed change.
2. Keep changes focused and include tests for logic changes.
3. Run `npm test` before opening a pull request.

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
