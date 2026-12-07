import * as cmacMod from "./cmac.js";
import * as utilMod from "./util.js";
import * as deviceMod from "./device.js";
import * as cdmMod from "./cdm.js";

const expose = (mod) => {
  for (const [key, val] of Object.entries(mod)) {
    if (key !== "default") window[key] = val;
  }
};

expose(cmacMod);
expose(utilMod);
expose(deviceMod);
expose(cdmMod);

// Fallback phòng trường hợp module dùng export default
if (!window.Util && utilMod.default) window.Util = utilMod.default;
if (!window.WidevineDevice && deviceMod.default) window.WidevineDevice = deviceMod.default;
if (!window.Session && cdmMod.default) window.Session = cdmMod.default;