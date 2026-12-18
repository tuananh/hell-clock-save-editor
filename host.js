// Browser-side host functions for the web build. The app has no DOM of its
// own, so saving a file on the web goes through this module in the page.
export function createHost() {
  return {
    call(name, args) {
      if (name !== "download") throw new Error(`Unknown host function: ${name}`);

      const { filename, content, mime } = args ?? {};
      if (typeof content !== "string") {
        throw new Error("download host function needs string content");
      }

      const safeName = String(filename || "PlayerSave0.json").replace(
        /[\\/:*?"<>|]/g,
        "_",
      );
      const blob = new Blob([content], { type: mime || "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = safeName;
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return { filename: safeName };
    },
  };
}
