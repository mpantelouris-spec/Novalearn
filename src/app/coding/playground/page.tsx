import { BlockPlayground } from "@/components/coding/block-playground";

export const metadata = { title: "Coding Playground" };

export default function CodingPlaygroundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Coding Playground</h1>
          <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">
            Drag blocks, reorder them, and run your program. This is a live, working visual coding surface—extend it with sprites, sounds, and physics in your own deployment.
          </p>
        </div>
      </div>
      <BlockPlayground />
    </div>
  );
}
