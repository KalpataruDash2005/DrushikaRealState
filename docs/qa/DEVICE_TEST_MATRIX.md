# Drushika Real Estate — Device & Viewport Test Matrix

All automated checks below run on **GitHub-hosted `ubuntu-latest` runners**.  
Items marked `[Emulated]` use Playwright viewport/touch emulation and are **not** real physical devices.

| Viewport / Profile | Category | Orientation | Touch | Chromium (Cloud) | Firefox (Cloud) | WebKit Linux (Cloud) | Real Device Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `320x568` | Mobile (Small) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `344x882` | Foldable (Cover) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `360x800` | Mobile (Android) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `375x812` | Mobile (iPhone) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `390x844` | Mobile (Standard) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `412x915` | Mobile (Large) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `440x956` | Mobile (XL) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `673x841` | Foldable (Unfolded) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `768x1024` | Tablet | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `820x1180` | Tablet (iPad Air) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `1024x1366` | Tablet (iPad Pro) | Portrait | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `844x390` | Mobile `[Emulated]` | Landscape | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `841x673` | Foldable `[Emulated]` | Landscape | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `1024x768` | Tablet `[Emulated]` | Landscape | Yes (Emulated) | Pending | Pending | Pending | Untested (Real device required) |
| `1280x800` | Desktop / Laptop | Landscape | No | Pending | Pending | Pending | Untested |
| `1366x768` | Desktop / Laptop | Landscape | No | Pending | Pending | Pending | Untested |
| `1440x900` | Desktop | Landscape | No | Pending | Pending | Pending | Untested |
| `1920x1080` | Desktop (FHD) | Landscape | No | Pending | Pending | Pending | Untested |
| `2560x1440` | Desktop (QHD) | Landscape | No | Pending | Pending | Pending | Untested |
| `Pixel 5` / `iPhone 13` | `[Emulated]` Device Descriptor | Portrait | Yes | Pending | Pending (viewport+touch) | Pending | Untested (Real iOS/Android required) |

## Real-Device Testing Limitations
- **macOS / iOS Safari:** Linux WebKit does not replicate Safari on macOS or iOS. Real Apple hardware (or a cloud device farm such as BrowserStack/Sauce Labs) is required for Safari sign-off.
- **Physical Touch & Video Decoding:** Hardware-accelerated `<video>` playback, low-power mode throttling, and foldable hinge transitions cannot be verified in headless Linux runners.
