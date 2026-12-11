# Add your MeshCore project

Each project has its own JSON file in [`projects/`](projects/). If you're updating a listing, edit that file. If you're adding a project, copy [MeshCore Open's listing](projects/meshcore-open-zjs81.json) and rename it after your project. Use lowercase letters, numbers, and hyphens, like `my-app.json`.

Fill in your project's `name` and write a short `description` of what it does, ending with a period. For `category`, pick one from [`projects.schema.json`](projects.schema.json):

`Official Resources`, `Clients`, `Libraries and SDKs`, `Integrations and Bots`, `Self-Hosted Dashboards`, `Packet Analysis`, `Utilities`, `Firmware and Flashing`, `Hardware`, `Maps and Diagnostics`, `Guides and Learning`, or `Communities`.

Add a `subcategory` when the category is split into groups, and reuse an existing one:

- `Clients`: `Cross-Platform`, `Android`, `iOS and Apple`, `Desktop`, `Web`, `Terminal`, `Other Platforms`.
- `Firmware and Flashing`: `Forks and Custom Firmware`, `Flashing and Updating`.
- `Hardware`: `Supported Devices`, `Pre-built Devices`, `DIY Builds`, `Enclosures and Mounts`.
- `Maps and Diagnostics`: `Maps`, `Diagnostics and Dashboards`, `RF Planning`.
- `Official Resources`: `Social Media` for official accounts.
- `Communities`: the country in English (`Italy`, `United States`), `Europe` for continent-wide groups, or `Virtual`.

Proprietary projects set `"closed_source": true`. Leave it out for open source.

The catalog switches to Italian for Italian-language browsers. Add a `description_it` with the Italian translation if you can; a machine translation is fine. If you leave it out, a maintainer adds one, and until then the English description is shown.

## Where can people find it?

Include at least one of these links, or both if you have them:

- `repo_url`: Where the code lives. If your project shares a repo with others, link to its folder.
- `website_url`: Your project's homepage or the page you want people to visit.

The project name links to the repo if you include one. Otherwise, it links to the website. We use the GitHub repo to look up stars and recent activity.

You can also include an `icon` (a square logo) and a `screenshot` showing your project in use. Link directly to the image files somewhere they'll stay available. Use `https://` for all links and leave out any fields you don't need.

## Quality bar

An entry needs a reason to exist: firmware, client, library, tool, map, documentation or community that a MeshCore operator would actually use. It must be MeshCore-related, working and maintained. Marketing pages, link farms, empty repositories and affiliate links are rejected. Dead links and abandoned projects are removed. Duplicate URLs fail validation.

## Preview your listing

From the root of this repo, run these commands with [uv](https://docs.astral.sh/uv/):

```sh
uv run scripts/project_catalog.py
uv run scripts/build_catalog.py
uv run python -m http.server --bind 127.0.0.1 --directory dist 8000
```

Open the [local preview](http://127.0.0.1:8000/) and search for your project. Check that the description looks right, the links work, and any images load. You won't see stars or activity in this preview, so you don't need a GitHub token.

## Send us your change

Open a pull request with just your project's JSON file, titled like `Add MeshCore Foo`. We update the [catalog](https://meshcore-ita.github.io/awesome-meshcore/) twice a day, so it may take a few hours for your change to show up after we merge it.

Corrections, renames and removals of dead projects are welcome too. Explain the reason in the pull request description.
