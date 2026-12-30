import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export async function brandIcon(size: number) {
  const font = await readFile(
    path.join(
      process.cwd(),
      "node_modules/@fontsource/fraunces/files/fraunces-latin-500-normal.woff",
    ),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#faf7f2",
          color: "#445a48",
          fontFamily: "Fraunces",
          fontSize: size * 0.62,
          letterSpacing: -size * 0.02,
          paddingBottom: size * 0.04,
        }}
      >
        HS
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: [{ name: "Fraunces", data: font, weight: 500, style: "normal" }],
    },
  );
}
