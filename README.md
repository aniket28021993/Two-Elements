# TWO ELEMENTS

TWO ELEMENTS is split into an Angular storefront and a layered ASP.NET Core API.

## Project layout

- `01-angularapp` — Angular 20 standalone web application, split into `core`, `layout`, `pages`, and reusable `shared` components
- `02-dotnetcore-controller` — ASP.NET Core API host and HTTP controllers
- `03-dotnetcore-infrastructure` — application services and product repository
- `04-dotnetcore-dto` — request and response contracts shared by the API layers

The existing `apps/api/uploads` directory is retained only for the original image
assets. Keeping those files at their existing Git paths avoids introducing binary
file changes into pull requests; the ASP.NET Core host exposes them at `/uploads`.

## Run locally

The API requires the .NET 8 SDK:

```bash
dotnet run --project 02-dotnetcore-controller/TwoElements.Api.csproj
```

In another terminal, start Angular:

```bash
npm install --prefix 01-angularapp
npm start --prefix 01-angularapp
```

Open `http://localhost:4200`. Angular proxies `/api` and `/uploads` to the API at
`http://localhost:5000`, so no browser-specific API URL is required.

## Build and test

```bash
dotnet build TwoElements.sln
npm run build --prefix 01-angularapp
npm test --prefix 01-angularapp
```
