import { Avatar, Style } from "@dicebear/core"
import definition from "@dicebear/styles/gaze.json"
import { ImageResponse } from "next/og"

export const alt = "ai-teammates: AI teammates with their own computers"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const gaze = new Style(definition)

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "#fcfcfc",
        color: "#111112",
      }}
    >
      <div style={{ display: "flex" }}>
        {["Ada", "Rex", "Mia", "Juno"].map((seed, i) => (
          <img
            key={seed}
            alt=""
            // Base64, not toDataUri()'s utf8 form, which the image renderer rejects
            src={`data:image/svg+xml;base64,${Buffer.from(new Avatar(gaze, { seed }).toString()).toString("base64")}`}
            width={120}
            height={120}
            style={{
              borderRadius: 999,
              border: "8px solid #fcfcfc",
              marginLeft: i ? -28 : 0,
            }}
          />
        ))}
      </div>
      <div
        style={{
          marginTop: 40,
          padding: "0 250px",
          textAlign: "center",
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        AI teammates with their own computers
      </div>
      <div style={{ marginTop: 20, fontSize: 32, color: "#676a6d" }}>
        They run code, handle files and pass work to each other.
      </div>
      <div
        style={{
          marginTop: 44,
          padding: "14px 36px",
          borderRadius: 999,
          background: "#0064d4",
          color: "white",
          fontSize: 28,
        }}
      >
        ai-teammates
      </div>
    </div>,
    size
  )
}
