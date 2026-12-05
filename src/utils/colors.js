import config from "../../config";

/**
 * The app's default main color. To change it for a deployment, set
 * PRIMARY_COLOR in config.dev/index.js and config.prod/index.js
 * (a hex color such as "#0f5c55"). Do not write this color by hand
 * anywhere else: use `colors.primary`.
 */
export const DEFAULT_PRIMARY_COLOR = "#24c38b";

const HEX_COLOR = /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i;

export function resolvePrimaryColor(value) {
  return typeof value === "string" && HEX_COLOR.test(value.trim())
    ? value.trim()
    : DEFAULT_PRIMARY_COLOR;
}

export const colors = {
  primary: resolvePrimaryColor(config?.PRIMARY_COLOR),
  disabled: "#eeeeee",
  inProgress: "#f5ba74",
  lightgray: "#dedede",
  error: "#ef6a78",
  secondary: "#707070",
  white: "#ffffff"
};
