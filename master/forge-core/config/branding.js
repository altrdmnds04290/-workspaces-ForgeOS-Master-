export const BRAND = {
  default: "ALT3R3D-PHO3NIX",
  alt: "Altered-Minds",
  toggle: () => {
    if (localStorage.getItem("brand") === "ALT3R3D-PHO3NIX") {
      localStorage.setItem("brand", "Altered-Minds");
    } else {
      localStorage.setItem("brand", "ALT3R3D-PHO3NIX");
    }
    return localStorage.getItem("brand");
  }
};
