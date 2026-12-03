<h1 align="center">NUI React Boilerplate</h1>

<p align="center">
  Et open source React + Vite boilerplate til FiveM NUI. Byg og test dine UI'er direkte i browseren med den indbyggede developer-menu.
</p>

<p align="center">
  <a href="https://github.com/tobiasjensen1234/nui-react-boilerplate/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/tobiasjensen1234/nui-react-boilerplate?logo=github"/></a>
  <a href="https://github.com/tobiasjensen1234/nui-react-boilerplate/releases"><img alt="Total download" src="https://img.shields.io/github/downloads/tobiasjensen1234/nui-react-boilerplate/total"/></a>
  <img alt="License" src="https://img.shields.io/github/license/tobiasjensen1234/nui-react-boilerplate"/>
</p>

---

## 💡 Inspiration

Stor tak til [Linden](https://github.com/overextended) for arbejdet på [ox_lib](https://github.com/overextended/ox_lib), som har været inspiration og fundament for strukturen i dette boilerplate.

## 🧷 Indhold

- **React 18 + Vite 5 + TypeScript**
- **Mantine 5** til UI-komponenter og tema
- **Font Awesome** ikoner via `LibIcon`
- **`useNuiEvent`** til at modtage beskeder fra Lua (`SendNUIMessage`)
- **`fetchNui`** til at sende data tilbage til Lua (`RegisterNUICallback`)
- **`debugData`** til at simulere Lua-beskeder i browseren
- **Developer-menu**: en orange knap nede i højre hjørne, som åbner en menu med test-knapper til dine UI'er (vises kun i browseren, ikke in-game)

## 📁 Struktur

```
src/
├── App.tsx                 Her tilføjer du dine UI-komponenter
├── main.tsx                Entry point og providers
├── components/             Delte komponenter (LibIcon)
├── features/
│   └── dev/
│       ├── index.tsx       Developer-menuen (den orange knap)
│       └── debug/index.ts  Listen over test-knapper
├── hooks/                  useNuiEvent, useKeyPress
├── providers/              Config, Locale og ErrorBoundary
├── theme/                  Mantine-tema
├── transitions/            Animationer (ScaleFade)
├── typings/                Dine typer
└── utils/                  fetchNui, debugData, setClipboard m.m.
```

## 🚀 Kom i gang

1. Klon repoet ind i `web`-mappen i dit resource
```bash
git clone https://github.com/tobiasjensen1234/nui-react-boilerplate.git web
cd web
```
2. Installer pakkerne med [pnpm](https://pnpm.io/installation) (har du det ikke, så kør `npm install -g pnpm` først)
```bash
pnpm install
```
3. Start dev-serveren og åbn [http://localhost:3000](http://localhost:3000)
```bash
pnpm dev
```

## ❔ Brug

### 1. Lav en ny UI

Opret en mappe under `src/features/`, fx `src/features/notifications/Notifications.tsx`, og lyt efter en besked med `useNuiEvent`:

```tsx
import { useState } from 'react';
import { useNuiEvent } from '../../hooks/useNuiEvent';

interface NotifyData {
  title: string;
  description?: string;
}

const Notifications: React.FC = () => {
  const [notify, setNotify] = useState<NotifyData | null>(null);

  useNuiEvent<NotifyData>('notify', (data) => {
    setNotify(data);
    setTimeout(() => setNotify(null), 3000);
  });

  if (!notify) return null;

  return (
    <div style={{ position: 'absolute', top: 20, right: 20, color: 'white' }}>
      <b>{notify.title}</b>
      <p>{notify.description}</p>
    </div>
  );
};

export default Notifications;
```

### 2. Tilføj den i `App.tsx`

```tsx
import Notifications from './features/notifications/Notifications';

<MantineProvider withNormalizeCSS withGlobalStyles theme={{ ...theme, ...config }}>
  <Notifications />
  {isEnvBrowser() && <Dev />}
</MantineProvider>
```

### 3. Tilføj en test-knap i developer-menuen

Åbn `src/features/dev/debug/index.ts` og tilføj en gruppe til `debugGroups`:

```ts
export const debugGroups: DebugGroup[] = [
  {
    title: 'Notifications',
    actions: [
      {
        label: 'Send notification',
        run: () =>
          debugData([
            { action: 'notify', data: { title: 'Test', description: 'Det virker!' } },
          ]),
      },
    ],
  },
];
```

Klik på den orange knap nede i højre hjørne, og din knap står nu under **Notifications**.

> `action` skal være det samme navn som i `useNuiEvent('notify', ...)`.

### 4. Send beskeden fra Lua

```lua
SendNUIMessage({
    action = 'notify',
    data = {
        title = 'Test',
        description = 'Det virker!'
    }
})
```

### 5. Send data tilbage til Lua

I React:
```ts
import { fetchNui } from '../../utils/fetchNui';

fetchNui('closeUI', { reason: 'done' });
```

I Lua:
```lua
RegisterNUICallback('closeUI', function(data, cb)
    SetNuiFocus(false, false)
    cb('ok')
end)
```

Boilerplatet kalder selv `init` og `getConfig` ved opstart. `getConfig` bruges til tema-farven:

```lua
RegisterNUICallback('init', function(_, cb)
    cb('ok')
end)

RegisterNUICallback('getConfig', function(_, cb)
    cb({ primaryColor = 'blue', primaryShade = 6 })
end)
```

## 📦 Byg til FiveM

1. Byg projektet
```bash
pnpm build
```
Under udvikling in-game kan du bruge `pnpm start:game`, som bygger automatisk, når du gemmer.

2. Peg på buildet i din **fxmanifest.lua**
```lua
ui_page 'web/build/index.html'

files {
    'web/build/index.html',
    'web/build/**/*'
}
```

## 👥 Community

Har du spørgsmål, eller vil du have hjælp? Opret et [issue](https://github.com/tobiasjensen1234/nui-react-boilerplate/issues).

## ➕ Bidrag

Vil du bidrage til boilerplatet, så åbn en [ny PR](https://github.com/tobiasjensen1234/nui-react-boilerplate/pulls).
