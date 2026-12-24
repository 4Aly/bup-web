BUP makes pictures with your own graphics card, through your browser. If the browser isn't allowed to use the card, BUP tells you when it opens.

## Turn on hardware acceleration

### Chrome

1. Copy `chrome://settings/system` into a new tab and press Enter.
2. Turn on **Use graphics acceleration when available**.
3. Click **Relaunch** next to it. Chrome reopens your tabs.

### Edge

1. Copy `edge://settings/system/manageSystem` into a new tab and press Enter.
2. Turn on **Use graphics acceleration when available**.
3. Click **Restart** next to it. Edge reopens your tabs.

### Brave

1. Copy `brave://settings/system` into a new tab and press Enter.
2. Turn on **Use graphics acceleration when available**.
3. Click **Relaunch** next to it.

### Opera

1. Copy `opera://settings/system` into a new tab and press Enter.
2. Turn on hardware acceleration.
3. Close every Opera window, then open BUP again.

### Firefox

1. Copy `about:preferences#general` into a new tab and press Enter.
2. Scroll down to **Performance** and untick **Use recommended performance settings**.
3. Tick **Use hardware acceleration when available**.
4. Close every Firefox window, then open BUP again.

> Some versions call it "hardware acceleration" and others "graphics acceleration". It is the same setting.

## Use the faster card in a laptop

Many laptops have two cards: a slow one inside the processor and a fast NVIDIA or AMD one. Windows decides which one your browser gets.

1. Open Windows **Settings**, then **System**, **Display**, **Graphics**.
2. Find your browser in the list and click it. If it is missing, use **Add desktop app** and choose it.
3. Set the graphics preference to **High performance**. It shows the name of the other card.
4. Close every browser window, then open BUP again.

In BUP, open **Settings** and look under **Rendering** to see which card is in use. If your browser offers both cards itself, you can choose one there.

## Still not working?

- Update your browser and your graphics driver, then restart the computer.
- Try the other browser: if Chrome has the problem, try Edge.
- A dedicated graphics card is recommended. Built-in graphics can work, but renders take longer.
- Ask on [Discord](https://discord.gg/BgYdYzz4uU) and say which card you have.
