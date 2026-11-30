// Vercel Serverless Function
// DLINK = Android APK URL
// WLINK = Windows Installer EXE URL

const FALLBACK = "https://github.com/Alshahriar-07/Musophone/releases";

module.exports = (req, res) => {
  const platform = req.query?.platform?.toLowerCase();

  const envVariable = platform === "windows" ? "WLINK" : "DLINK";

  let target = FALLBACK;

  try {
    const parsed = new URL(process.env[envVariable]);

    if (["https:", "http:"].includes(parsed.protocol)) {
      target = parsed.toString();
    } else {
      console.error(`${envVariable} must be an HTTP(S) URL.`);
    }
  } catch {
    console.error(`${envVariable} is missing or invalid.`);
  }

  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");

  return res.redirect(302, target);
};
