# AI Usage

I used Claude (Anthropic) throughout this project. It explained concepts, helped me debug,
and supplied most of the code I typed into the Model, ViewModel and View files, usually with
parts left blank for me to fill in. The business data, my wording, my predictions and
explanations, and my recording are mine.

| Date | Tool | What I asked for | What I kept or changed | How I checked it |
|------|------|------------------|------------------------|------------------|
| Nov 29 | Claude | Debugging a blank page, empty files, and a 401 "permission denied" error | Kept the fix to grant select and add a read policy for `anon` (now in `schema.sql`) | Reloaded and saw rows load; read the console and Network status |
| Dec 1 | Claude | Compare the tutorial's requirements with what I'd built and plan the rebuild | Made three tables, three screens, four states, `config.js`, files named per layer | Checked each item against sections 2 to 7 |
| Dec 1 | Claude | An `index.html` setup for React and Babel with `import`/`export`, since the guide link was broken | Used Claude's setup | A "Config loaded" test page, then each screen |
| Dec 2 | Claude | `Home.js`, `HomeViewModel.js`, `App.js`, `main.js` (hash routing, featured stations) | Wrote my own value-proposition line. Home reuses `fullyBooked` instead of adding a second computed field | Clicked through all three screens; console clean in Incognito |