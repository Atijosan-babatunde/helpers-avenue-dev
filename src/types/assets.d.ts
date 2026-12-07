// Lets editors (VS Code, Claude Code, WebStorm) understand side-effect CSS and font imports
// such as `import "./globals.css"` and `import "@fontsource-variable/manrope"`.
declare module "*.css";
declare module "@fontsource-variable/*";
