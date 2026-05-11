"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import { SortableContext, arrayMove, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GlassCard } from "@/components/ui/glass-card";
import { Play, RotateCcw, Square, Trash2 } from "lucide-react";

type BlockKind = "forward" | "turn" | "jump" | "say_hi" | "wait";

type Block = { id: string; kind: BlockKind };

const PALETTE: { kind: BlockKind; label: string; hint: string }[] = [
  { kind: "forward", label: "Move", hint: "Move sprite 1 step" },
  { kind: "turn", label: "Turn", hint: "Turn right 90°" },
  { kind: "jump", label: "Jump", hint: "Jump up (no gravity yet)" },
  { kind: "say_hi", label: "Say hi", hint: "Bubble message" },
  { kind: "wait", label: "Wait", hint: "Pause 250ms" },
];

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function SortableBlock({ block }: { block: Block }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: block.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.55 : 1 };
  const label = PALETTE.find((p) => p.kind === block.kind)?.label ?? block.kind;
  return (
    <div ref={setNodeRef} style={style} className="touch-none">
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-left text-sm font-semibold dark:bg-white/5"
        {...attributes}
        {...listeners}
      >
        <span>{label}</span>
        <span className="text-xs font-normal text-[var(--muted)]">drag</span>
      </button>
    </div>
  );
}

export function BlockPlayground() {
  const [blocks, setBlocks] = useState<Block[]>([
    { id: uid(), kind: "forward" },
    { id: uid(), kind: "turn" },
    { id: uid(), kind: "forward" },
  ]);
  const [log, setLog] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [sprite, setSprite] = useState({ x: 4, y: 8, dir: 0, msg: "" as string });

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const grid = useMemo(() => {
    const cells = Array.from({ length: 11 * 11 }, (_, i) => i);
    return cells;
  }, []);

  function onDragEnd(e: DragEndEvent) {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const oldIndex = blocks.findIndex((b) => b.id === active.id);
    const newIndex = blocks.findIndex((b) => b.id === over.id);
    setBlocks((b) => arrayMove(b, oldIndex, newIndex));
  }

  async function run() {
    setRunning(true);
    setLog([]);
    let { x, y, dir } = { ...sprite, dir: sprite.dir % 4 };
    const trace: string[] = [];
    const vec = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ] as const;
    for (const b of blocks) {
      if (b.kind === "forward") {
        const [dx, dy] = vec[dir]!;
        x = Math.max(0, Math.min(10, x + dx));
        y = Math.max(0, Math.min(10, y + dy));
        trace.push(`forward → (${x},${y})`);
      } else if (b.kind === "turn") {
        dir = (dir + 1) % 4;
        trace.push(`turn → dir ${dir}`);
      } else if (b.kind === "jump") {
        y = Math.max(0, y - 1);
        trace.push(`jump → (${x},${y})`);
      } else if (b.kind === "say_hi") {
        trace.push("say: Hello from NovaLearn!");
        setSprite((s) => ({ ...s, x, y, dir, msg: "Hello!" }));
        await new Promise((r) => setTimeout(r, 350));
        setSprite((s) => ({ ...s, msg: "" }));
      } else {
        trace.push("wait…");
        await new Promise((r) => setTimeout(r, 250));
      }
      setSprite({ x, y, dir, msg: "" });
      setLog([...trace]);
      await new Promise((r) => setTimeout(r, 120));
    }
    setRunning(false);
  }

  function resetStage() {
    setSprite({ x: 4, y: 8, dir: 0, msg: "" });
    setLog([]);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr_320px]">
      <GlassCard className="p-4">
        <div className="text-sm font-semibold">Blocks</div>
        <div className="mt-3 grid gap-2">
          {PALETTE.map((p) => (
            <button
              key={p.kind}
              type="button"
              className="rounded-2xl border border-[var(--border)] bg-white/70 px-3 py-2 text-left text-sm hover:shadow-md dark:bg-white/5"
              onClick={() => setBlocks((b) => [...b, { id: uid(), kind: p.kind }])}
            >
              <div className="font-semibold">{p.label}</div>
              <div className="text-xs text-[var(--muted)]">{p.hint}</div>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[var(--border)] px-3 py-2 text-sm font-semibold"
          onClick={() => setBlocks([])}
        >
          <Trash2 className="h-4 w-4" />
          Clear
        </button>
      </GlassCard>

      <GlassCard className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-semibold">Workspace</div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={running}
              onClick={run}
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[var(--accent)] to-[var(--accent-2)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            >
              <Play className="h-4 w-4" />
              Run
            </button>
            <button
              type="button"
              onClick={() => setRunning(false)}
              className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] px-3 py-2 text-sm font-semibold"
            >
              <Square className="h-4 w-4" />
              Stop
            </button>
            <button type="button" onClick={resetStage} className="inline-flex items-center gap-2 rounded-2xl border border-[var(--border)] px-3 py-2 text-sm font-semibold">
              <RotateCcw className="h-4 w-4" />
              Reset
            </button>
          </div>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
          <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            <div className="mt-4 grid max-h-[420px] gap-2 overflow-auto pr-1">
              {blocks.map((b) => (
                <SortableBlock key={b.id} block={b} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </GlassCard>

      <GlassCard className="p-4">
        <div className="text-sm font-semibold">Preview</div>
        <div className="mt-3 aspect-square w-full rounded-2xl border border-[var(--border)] grid-bg bg-white/40 p-2 dark:bg-slate-950/40">
          <div className="relative h-full w-full">
            {grid.map((i) => {
              const cx = i % 11;
              const cy = Math.floor(i / 11);
              const isSprite = cx === sprite.x && cy === sprite.y;
              return (
                <div
                  key={i}
                  className="absolute h-[9.09%] w-[9.09%]"
                  style={{ left: `${cx * 9.09}%`, top: `${cy * 9.09}%` }}
                >
                  <div className={`m-0.5 h-full w-full rounded-md ${isSprite ? "bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] shadow-[var(--glow)]" : "bg-transparent"}`} />
                </div>
              );
            })}
            {sprite.msg && (
              <div className="absolute left-2 top-2 rounded-xl bg-white/90 px-2 py-1 text-xs font-semibold text-slate-900 shadow">
                {sprite.msg}
              </div>
            )}
          </div>
        </div>
        <div className="mt-3 text-xs font-semibold text-[var(--muted)]">Debug</div>
        <pre className="mt-2 max-h-40 overflow-auto rounded-xl border border-[var(--border)] bg-black/70 p-2 text-[10px] text-emerald-200">
          {log.join("\n") || "…"}
        </pre>
      </GlassCard>
    </div>
  );
}
