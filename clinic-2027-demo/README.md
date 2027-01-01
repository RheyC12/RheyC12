# CLINIC 2027 · Public demo

[**Launch the live demo**](https://clinic-2027-demo.onrender.com/) · No sign-in or installation required.

[![CLINIC 2027 demo checks](https://github.com/RheyC12/RheyC12/actions/workflows/clinic-demo.yml/badge.svg?branch=main)](https://github.com/RheyC12/RheyC12/actions/workflows/clinic-demo.yml)

**What happens if a nurse saves a visit and never sees the confirmation?** Try it here. The app deliberately hides a successful response, then lets you retry and recover the original visit code. You can follow that visit through the task list, issue a supply and check the monthly totals.

I built this standalone demo to show selected workflows from my Excel-to-web clinic project. The live demo runs SQLite in your browser through WebAssembly. Changes stay in your tab and survive a refresh when session storage is available. Choose **Reset demo** for a fresh start. A local Node.js version uses the same workflow rules. All people, events and supplies at Juniper Bay Clinic are fictional. The original application and its history stay private.

[Run locally](#run-locally) · [Try the demo](#try-the-demo) · [Screenshots](#screenshots) · [Engineering notes](docs/engineering.md) · [Tests](#tests)

![Overview with 12 visits today, 169 in July, 9 open follow-ups and 3 stock alerts](docs/screenshots/overview.png)

## Run locally

For the [live demo](https://clinic-2027-demo.onrender.com/), skip to the [walkthrough](#try-the-demo). To run the local server, use **Node.js 24** and Git. The demo lives in a subfolder of my GitHub profile repository.

```sh
git clone https://github.com/RheyC12/RheyC12.git
cd RheyC12/clinic-2027-demo
npm ci
npm start
```

Open **[http://127.0.0.1:4270](http://127.0.0.1:4270)**. No sign-in, database setup, API keys or environment file required. The server accepts that loopback address only.

The demo clock is fixed at **21 July 2027**. Every start generates 48 employees, 409 visits and six supply lots. Local tabs share the same in-memory database. **Reset demo → Restore sample data** resets it for every tab. Refresh other tabs after resetting. Stopping the server discards all session changes.

## Try the demo

1. **Lose a receipt.** On a fresh start, choose **New visit**, select an employee, check **Follow up tomorrow** and **Simulate lost confirmation**, then choose **Save visit**.
2. **Recover it.** Choose **Retry same request** in the same tab. Open **View record** and look for `V-0410`. Today's count goes from 12 to 13 and July goes from 169 to 170. Search for the code in **Visit log** to verify that only one row exists.
3. **Finish the task.** Open **Follow-ups**, select the new visit and choose **Complete follow-up**. Open tasks drop from 10 to 9.
4. **Use the last unit.** In **Inventory**, issue the remaining paper tape to `V-0410`. Its lot becomes depleted. The expired adhesive strips still have a physical count but cannot be issued.
5. **Release a report.** Open **Reports → June**. Use **Switch demo role → Clinic lead**, then **Release report → Download CSV**. June has 240 visits and 30 sent home, or 12.5%. July stays provisional. The CSV includes aggregate measures only.

**Demo boundary** — Role switching illustrates workflow rules. Anyone running the demo can switch roles. Use fictional selections only. This is a local teaching app with no identity verification or durable records. It is unsuitable for clinical use.

## Screenshots

Playwright captured these screens from the running demo. Select an image for a larger view.

| Before saving | After retrying |
| --- | --- |
| [![New visit with simulated lost confirmation enabled](docs/screenshots/visit.png)](docs/screenshots/visit.png) | [![Recovered receipt for V-0410](docs/screenshots/receipt.png)](docs/screenshots/receipt.png) |

### Monthly reporting

![Released June report showing visits, unique visitors, reasons, outcomes and the CSV download](docs/screenshots/report.png)

### Mobile dashboard

<img src="docs/screenshots/phone.png" width="320" alt="Phone view with compact navigation, key counts and visit trends">

## Tests

Run the following from `clinic-2027-demo` after `npm ci`.

```sh
npm test
npx playwright install chromium --only-shell
npm run test:browser
npm run test:static
```

- [14 Node tests](tests/clinic.test.js) cover data generation, report calculations, replay conflicts, stock contention, expired lots, reset and HTTP validation.
- [Four browser journeys](tests/browser.js) exercise the lost receipt, follow-up and stock workflows, report download, reset and responsive navigation at 320, 390, 768 and 1366 pixels.
- `npm run test:static` builds the browser edition and repeats the journeys against its static assets. It also checks that a second tab starts fresh while the first retains its changes.
- `npm run screenshots` repeats the browser journeys and regenerates the five PNGs. Tests start their own temporary server, so a running demo is left alone.

[GitHub Actions](https://github.com/RheyC12/RheyC12/actions/workflows/clinic-demo.yml) runs all suites for changes to this folder and its workflow. [Read the engineering notes](docs/engineering.md) for the data model, API and limits of the simulation.

[Back to Rhey's profile](https://github.com/RheyC12)
