import type { CSSProperties, ReactNode } from "react";
import type { ShotArt } from "@/content/services";

// Illustrative screens for the shelf, drawn in plain boxes (no real client work). Everything is sized in cqw, so a composition scales
// as one picture with its frame. The frame is 16:10, so its height is 62.5cqw.

const u = (n: number) => `${n}cqw`;
const line = "#e6e8ee";
const soft = "#f4f5f7";
const cobalt = "#2a47e8";
const ink = "#0d1430";

function Box({
  style,
  children,
}: {
  style: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className="absolute" style={style}>
      {children}
    </div>
  );
}

function Bar({
  w,
  h = 0.7,
  c = line,
  mt = 0,
}: {
  w: string;
  h?: number;
  c?: string;
  mt?: number;
}) {
  return (
    <div
      style={{
        width: w,
        height: u(h),
        marginTop: u(mt),
        borderRadius: u(h),
        background: c,
      }}
    />
  );
}

/** A browser-like window with a title bar. */
function Window({
  style,
  children,
}: {
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Box
      style={{
        background: "#fff",
        borderRadius: u(1.2),
        boxShadow:
          "0 1px 2px rgb(13 20 48 / 0.08), 0 24px 48px -20px rgb(13 20 48 / 0.35)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      <div
        className="flex shrink-0 items-center"
        style={{
          height: u(3),
          gap: u(0.6),
          paddingInline: u(1.4),
          borderBottom: `1px solid ${line}`,
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: u(0.8),
              height: u(0.8),
              borderRadius: "50%",
              background: line,
            }}
          />
        ))}
      </div>
      <div className="flex min-h-0 flex-1">{children}</div>
    </Box>
  );
}

/** A phone in an ink frame with a dynamic-island notch. */
function Phone({
  style,
  children,
}: {
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Box
      style={{
        background: ink,
        padding: u(0.6),
        borderRadius: u(3),
        boxShadow: "0 30px 50px -20px rgb(13 20 48 / 0.45)",
        ...style,
      }}
    >
      <div
        className="relative flex h-full flex-col overflow-hidden"
        style={{
          background: "#fff",
          borderRadius: u(2.4),
          padding: u(1.4),
          paddingTop: u(3.6),
        }}
      >
        <span
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            top: u(0.9),
            width: u(5),
            height: u(1.4),
            borderRadius: u(1),
            background: ink,
          }}
        />
        {children}
      </div>
    </Box>
  );
}

function Dashboard() {
  return (
    <>
      <Window style={{ left: u(14), top: u(7), width: u(76), height: u(50) }}>
        <div
          style={{
            width: "20%",
            padding: u(1.6),
            borderRight: `1px solid ${line}`,
          }}
        >
          <Bar w="60%" h={1} c={ink} />
          {[70, 55, 80, 50, 65].map((w, i) => (
            <Bar key={i} w={`${w}%`} mt={1.6} c={i === 1 ? cobalt : line} />
          ))}
        </div>
        <div
          className="flex flex-1 flex-col"
          style={{ padding: u(1.8), gap: u(1.4) }}
        >
          <div className="grid grid-cols-3" style={{ gap: u(1.2) }}>
            {["#e8ecfd", soft, soft].map((bg, i) => (
              <div
                key={i}
                style={{
                  background: bg,
                  borderRadius: u(0.8),
                  padding: u(1.2),
                }}
              >
                <Bar w="50%" h={0.6} />
                <Bar w="35%" h={1.6} mt={1} c={i === 0 ? cobalt : ink} />
              </div>
            ))}
          </div>
          <div
            className="relative flex-1 overflow-hidden"
            style={{ background: "#eef1fb", borderRadius: u(0.8) }}
          >
            {/* Routes and trucks on a map. */}
            <svg
              viewBox="0 0 100 40"
              preserveAspectRatio="none"
              className="absolute inset-0 size-full"
            >
              <path
                d="M0 30 C 20 10, 40 35, 60 18 S 90 8, 100 14"
                fill="none"
                stroke="#c9d1f6"
                strokeWidth="1.2"
              />
              <path
                d="M0 12 C 25 20, 45 5, 70 26 S 95 32, 100 28"
                fill="none"
                stroke="#c9d1f6"
                strokeWidth="1.2"
              />
            </svg>
            {[
              [18, 40, cobalt],
              [44, 62, cobalt],
              [63, 30, "#f04438"],
              [82, 52, cobalt],
            ].map(([x, y, c], i) => (
              <span
                key={i}
                className="absolute"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: u(1.1),
                  height: u(1.1),
                  borderRadius: "50%",
                  background: c as string,
                  boxShadow: `0 0 0 ${u(0.6)} rgb(42 71 232 / 0.15)`,
                }}
              />
            ))}
          </div>
        </div>
      </Window>
      <Phone style={{ left: u(7), top: u(23), width: u(17), height: u(36) }}>
        <Bar w="55%" h={1} c={ink} />
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              marginTop: u(1.2),
              padding: u(1),
              borderRadius: u(0.8),
              background: i === 1 ? "#fdecea" : soft,
            }}
          >
            <Bar w="70%" h={0.6} c={i === 1 ? "#f04438" : ink} />
            <Bar w="45%" h={0.5} mt={0.6} />
          </div>
        ))}
      </Phone>
    </>
  );
}

function Phones() {
  const slots = [true, false, true, true, false, true];
  return (
    <>
      <Phone style={{ left: u(25), top: u(6), width: u(23), height: u(50) }}>
        <Bar w="45%" h={0.6} />
        <Bar w="75%" h={1.4} mt={0.8} c={ink} />
        <div
          className="grid grid-cols-3"
          style={{ gap: u(0.8), marginTop: u(2) }}
        >
          {slots.map((free, i) => (
            <div
              key={i}
              className="flex items-center justify-center"
              style={{
                height: u(3.6),
                borderRadius: u(0.8),
                background: i === 2 ? cobalt : free ? soft : "transparent",
                border: free ? "none" : `1px dashed ${line}`,
              }}
            >
              <Bar
                w="50%"
                h={0.5}
                c={i === 2 ? "#fff" : free ? "#c3c7d3" : line}
              />
            </div>
          ))}
        </div>
        <Bar w="40%" h={0.6} mt={2.4} />
        {[0, 1].map((i) => (
          <div
            key={i}
            className="flex items-center"
            style={{ gap: u(1), marginTop: u(1.4) }}
          >
            <span
              style={{
                width: u(3),
                height: u(3),
                borderRadius: "50%",
                background: "#e8ecfd",
              }}
            />
            <div className="flex-1">
              <Bar w="70%" h={0.6} c={ink} />
              <Bar w="45%" h={0.5} mt={0.5} />
            </div>
          </div>
        ))}
        <div
          className="mt-auto flex items-center justify-center"
          style={{ height: u(3.6), borderRadius: u(2), background: cobalt }}
        >
          <Bar w="35%" h={0.6} c="#fff" />
        </div>
      </Phone>
      <Phone style={{ left: u(52), top: u(11), width: u(23), height: u(50) }}>
        <Bar w="60%" h={1.4} c={ink} />
        {/* A chat-like confirmation thread. */}
        {[
          ["start", 70],
          ["end", 55],
          ["start", 80],
          ["end", 45],
        ].map(([side, w], i) => (
          <div
            key={i}
            style={{
              alignSelf: side === "end" ? "flex-end" : "flex-start",
              width: `${w}%`,
              marginTop: u(1.4),
              padding: u(1),
              borderRadius: u(1.4),
              background: side === "end" ? cobalt : soft,
            }}
          >
            <Bar w="85%" h={0.55} c={side === "end" ? "#fff" : "#c3c7d3"} />
            <Bar
              w="55%"
              h={0.55}
              mt={0.5}
              c={side === "end" ? "#aab6f6" : line}
            />
          </div>
        ))}
      </Phone>
    </>
  );
}

function Document() {
  return (
    <Window style={{ left: u(10), top: u(7), width: u(80), height: u(50) }}>
      <div
        className="flex items-center justify-center"
        style={{ width: "46%", background: soft, padding: u(2) }}
      >
        <div
          style={{
            width: "78%",
            height: "100%",
            background: "#fff",
            borderRadius: u(0.6),
            padding: u(2),
            boxShadow: "0 4px 14px -6px rgb(13 20 48 / 0.2)",
          }}
        >
          <Bar w="40%" h={1} c={ink} />
          <Bar w="60%" h={0.5} mt={1.4} />
          <Bar w="50%" h={0.5} mt={0.6} />
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex justify-between"
              style={{ marginTop: u(1.4) }}
            >
              <Bar w="45%" h={0.55} c={i === 3 ? cobalt : line} />
              <Bar w="18%" h={0.55} c={i === 3 ? cobalt : line} />
            </div>
          ))}
        </div>
      </div>
      <div
        className="flex flex-1 flex-col"
        style={{ padding: u(2), gap: u(1.3) }}
      >
        <Bar w="45%" h={1} c={ink} />
        {[
          ["Supplier", 80, true],
          ["Invoice no.", 50, true],
          ["Due", 40, true],
          ["Total", 35, false],
        ].map(([, w, ok], i) => (
          <div
            key={i}
            className="flex items-center justify-between"
            style={{
              padding: u(1.1),
              borderRadius: u(0.8),
              border: `1px solid ${ok ? line : cobalt}`,
              background: ok ? "#fff" : "#eef1fd",
            }}
          >
            <div style={{ width: "70%" }}>
              <Bar w="35%" h={0.5} />
              <Bar w={`${w}%`} h={0.7} mt={0.6} c={ink} />
            </div>
            <span
              className="flex items-center justify-center"
              style={{
                width: u(2.2),
                height: u(2.2),
                borderRadius: "50%",
                background: ok ? "#dcfae6" : cobalt,
              }}
            >
              <Bar w="40%" h={0.4} c={ok ? "#1d7044" : "#fff"} />
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}

function Board() {
  // A release board: three columns of cards moving from planned to shipped.
  const columns = [
    { cards: [70, 55, 80], accent: line },
    { cards: [60, 75], accent: cobalt },
    { cards: [65, 50, 70, 45], accent: "#1d7044" },
  ];
  return (
    <Window style={{ left: u(12), top: u(7), width: u(76), height: u(50) }}>
      <div
        className="flex flex-1 flex-col"
        style={{ padding: u(2), gap: u(1.6) }}
      >
        <div className="flex items-center justify-between">
          <Bar w="22%" h={1} c={ink} />
          <span
            style={{
              width: u(9),
              height: u(2.4),
              borderRadius: u(2),
              background: cobalt,
            }}
          />
        </div>
        <div className="grid flex-1 grid-cols-3" style={{ gap: u(1.4) }}>
          {columns.map((column, i) => (
            <div
              key={i}
              className="flex flex-col"
              style={{
                background: soft,
                borderRadius: u(1),
                padding: u(1.2),
                gap: u(1),
              }}
            >
              <div className="flex items-center" style={{ gap: u(0.8) }}>
                <span
                  style={{
                    width: u(0.9),
                    height: u(0.9),
                    borderRadius: "50%",
                    background: column.accent,
                  }}
                />
                <Bar w="40%" h={0.6} c="#c3c7d3" />
              </div>
              {column.cards.map((w, j) => (
                <div
                  key={j}
                  style={{
                    background: "#fff",
                    borderRadius: u(0.8),
                    padding: u(1),
                    boxShadow: "0 1px 2px rgb(13 20 48 / 0.06)",
                    borderLeft:
                      i === 1 && j === 0 ? `2px solid ${cobalt}` : undefined,
                  }}
                >
                  <Bar w={`${w}%`} h={0.6} c={ink} />
                  <Bar w="40%" h={0.5} mt={0.6} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

const arts: Record<ShotArt, () => ReactNode> = {
  dashboard: Dashboard,
  phones: Phones,
  document: Document,
  board: Board,
};

/**
 * The picture in a shelf panel: a soft blue backdrop with an illustrative screen on it.
 * Decorative, so it's hidden from screen readers.
 */
export function MockShot({ art }: { art: ShotArt }) {
  const Art = arts[art];
  return (
    <div
      aria-hidden
      className="@container relative aspect-[16/10] overflow-hidden rounded-2xl shadow-shot md:rounded-3xl"
      style={{
        background:
          "radial-gradient(90% 80% at 20% 10%, #ffffff 0%, transparent 60%), radial-gradient(80% 90% at 90% 100%, #c7d0fb 0%, transparent 70%), #e4e8fb",
      }}
    >
      <Art />
    </div>
  );
}
