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
│   ├── dev/
│   │   ├── index.tsx       Developer-menuen (den orange knap)
│   │   └── debug/index.ts  Listen over test-knapper
│   └── example/            Eksempel-progressbar (kan slettes)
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
2. Installer pakkerne
```bash
npm install
```
3. Start dev-serveren og åbn [http://localhost:3000](http://localhost:3000)
```bash
npm run dev
```

## 🧪 Prøv eksemplet

Boilerplatet kommer med en eksempel-progressbar, så du kan se, hvordan det hele hænger sammen, før du bygger dine egne UI'er.

1. Kør `npm run dev` og åbn [http://localhost:3000](http://localhost:3000)
2. Klik på den orange knap nede i højre hjørne
3. Klik på **Start progressbar** under **Eksempel**

Progressbaren dukker op nede i bunden i midten og fylder sig selv op på 5 sekunder.

Eksemplet ligger i `src/features/example/`:

| Fil | Hvad den gør |
| --- | --- |
| `Progressbar.tsx` | Selve UI'et. Lytter efter `progress` og `progressCancel` med `useNuiEvent` |
| `types.ts` | Typen for de data, Lua sender |
| `debug.ts` | Test-knapperne i developer-menuen |

### Brug progressbaren in-game

Start progressbaren fra Lua:

```lua
SendNUIMessage({
    action = 'progress',
    data = {
        label = 'Farmer Weed...',
        duration = 5000,
        cancelKey = 'E',
        cancelLabel = 'Stop farm'
    }
})
```

Når den er færdig, kalder den `progressComplete`:

```lua
RegisterNUICallback('progressComplete', function(_, cb)
    print('Progressbar færdig')
    cb('ok')
end)
```

Teksten "[E] Stop farm" er kun en hint. Selve tasten fanger du i Lua og stopper progressbaren sådan her:

```lua
SendNUIMessage({ action = 'progressCancel' })
```

### Fjern eksemplet

Når du er klar til at bygge din egen UI, fjerner du eksemplet i tre trin:

1. Slet mappen `src/features/example/`
2. Fjern disse to linjer i `src/App.tsx`:
```tsx
import Progressbar from './features/example/Progressbar';
<Progressbar />
```
3. Fjern eksemplet i `src/features/dev/debug/index.ts`:
```ts
import { exampleDebug } from '../../example/debug';

export const debugGroups: DebugGroup[] = [exampleDebug];
```
så den bliver til:
```ts
export const debugGroups: DebugGroup[] = [];
```

## ❔ Brug

### 1. Lav en ny UI

Opret en mappe under `src/features/`, fx `src/features/textui/TextUI.tsx`, og lyt efter en besked med `useNuiEvent`:

```tsx
import { useState } from 'react';
import { useNuiEvent } from '../../hooks/useNuiEvent';

interface TextUIData {
  text: string;
}

const TextUI: React.FC = () => {
  const [text, setText] = useState<string | null>(null);

  useNuiEvent<TextUIData>('showTextUI', (data) => setText(data.text));
  useNuiEvent('hideTextUI', () => setText(null));

  if (!text) return null;

  return (
    <div style={{ position: 'absolute', top: '50%', left: 20, color: 'white' }}>
      {text}
    </div>
  );
};

export default TextUI;
```

### 2. Tilføj den i `App.tsx`

```tsx
import TextUI from './features/textui/TextUI';

<MantineProvider withNormalizeCSS withGlobalStyles theme={{ ...theme, ...config }}>
  <TextUI />
  {isEnvBrowser() && <Dev />}
</MantineProvider>
```

### 3. Tilføj en test-knap i developer-menuen

Åbn `src/features/dev/debug/index.ts` og tilføj en gruppe til `debugGroups`:

```ts
export const debugGroups: DebugGroup[] = [
  {
    title: 'TextUI',
    actions: [
      {
        label: 'Vis TextUI',
        run: () => debugData([{ action: 'showTextUI', data: { text: '[E] Åbn døren' } }]),
      },
      {
        label: 'Skjul TextUI',
        run: () => debugData([{ action: 'hideTextUI', data: null }]),
      },
    ],
  },
];
```

Klik på den orange knap nede i højre hjørne, og dine knapper står nu under **TextUI**.

> `action` skal være det samme navn som i `useNuiEvent('showTextUI', ...)`.

Har du stadig eksemplet, så sæt din gruppe ind ved siden af: `[exampleDebug, { title: 'TextUI', ... }]`.

### 4. Send beskeden fra Lua

```lua
SendNUIMessage({
    action = 'showTextUI',
    data = { text = '[E] Åbn døren' }
})

SendNUIMessage({ action = 'hideTextUI' })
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
npm run build
```
Under udvikling in-game kan du bruge `npm run start:game`, som bygger automatisk, når du gemmer.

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
