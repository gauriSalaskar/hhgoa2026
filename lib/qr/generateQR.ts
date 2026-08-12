import QRCode from "qrcode";

/** Generates a real QR code as a data URL PNG for the given text/URL. */
export async function generateQRDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: "M",
    margin: 1,
    width: 256,
    color: {
      dark: "#0B1F16",
      light: "#00000000",
    },
  });
}

/** Loads a QR data URL into an HTMLImageElement, ready for Canvas drawing. */
export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
