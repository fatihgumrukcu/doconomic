"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useEditorStore } from "@/store/editor-store";
import type {
  DrawAnnotation, HighlightAnnotation,
  TextAnnotation, ShapeAnnotation,
} from "@/store/editor-store";
import { cn } from "@/lib/utils";

/* ─── Constants ─────────────────────────────────────────────── */

const CURSOR_MAP: Record<string, string> = {
  select: "default",
  text: "crosshair",
  draw: "crosshair",
  erase: "cell",
  highlight: "crosshair",
  shapes: "crosshair",
};

const DEFAULT_W = 220;
const MIN_W = 120;
const MIN_H = 36;
const DEFAULT_FONT_SIZE = 14;

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

interface Point { x: number; y: number }

/* ─── TextBox ────────────────────────────────────────────────── */

interface TextBoxProps {
  ann: TextAnnotation;
  isEditing: boolean;
  isSelected: boolean;
  textMode: boolean;
  eraseMode: boolean;
  onStartEdit: () => void;
  onSelect: () => void;
  onContentChange: (v: string) => void;
  onMove: (x: number, y: number) => void;
  onResize: (w: number, h: number) => void;
  onDelete: () => void;
}

function TextBox({
  ann, isEditing, isSelected, textMode, eraseMode,
  onStartEdit, onSelect, onContentChange, onMove, onResize, onDelete,
}: TextBoxProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const active = isEditing || isSelected;

  /* auto-focus when editing begins */
  React.useEffect(() => {
    if (!isEditing) return;
    const t = textareaRef.current;
    if (!t) return;
    t.focus();
    const len = t.value.length;
    t.setSelectionRange(len, len);
  }, [isEditing]);

  /* auto-grow height with content */
  React.useEffect(() => {
    const t = textareaRef.current;
    if (!t) return;
    t.style.height = "auto";
    t.style.height = `${Math.max(MIN_H, t.scrollHeight)}px`;
  }, [ann.content, ann.w]);

  /* drag to move */
  function startDrag(e: React.MouseEvent) {
    e.preventDefault();
    const ox = e.clientX - ann.x;
    const oy = e.clientY - ann.y;
    const move = (me: MouseEvent) => onMove(me.clientX - ox, me.clientY - oy);
    const up = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  }

  /* resize from SE corner */
  function startResize(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const startW = ann.w;
    const startH = ann.h;
    const move = (me: MouseEvent) => {
      onResize(
        Math.max(MIN_W, startW + me.clientX - startX),
        Math.max(MIN_H, startH + me.clientY - startY),
      );
    };
    const up = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
  }

  function handleBoxMouseDown(e: React.MouseEvent) {
    e.stopPropagation();
    if (eraseMode) { onDelete(); return; }
    if (textMode) {
      onStartEdit();
    } else {
      onSelect();
      if (!isEditing) startDrag(e);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="absolute"
      style={{ left: ann.x, top: ann.y, width: ann.w, minHeight: MIN_H, zIndex: active ? 30 : 20 }}
    >
      {/* Drag handle — appears above box when selected but not typing */}
      {isSelected && !isEditing && (
        <div
          className="absolute -top-6 left-1/2 -translate-x-1/2 flex h-6 cursor-move items-center rounded-t-md border border-b-0 border-primary/30 bg-primary/8 px-2 select-none"
          onMouseDown={(e) => { e.stopPropagation(); startDrag(e); }}
        >
          <div className="flex gap-0.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-0.5 w-3 rounded-full bg-primary/50" />
            ))}
          </div>
        </div>
      )}

      {/* Box wrapper */}
      <div
        className={cn(
          "relative rounded-[3px] transition-all duration-100",
          isEditing && [
            "ring-1 ring-primary",
            "shadow-[0_0_0_3px_rgba(7,68,206,0.10)]",
            "bg-white/[0.03]",
          ],
          isSelected && !isEditing && "ring-1 ring-primary/55",
          !active && !eraseMode && "hover:ring-1 hover:ring-primary/25",
          eraseMode && "hover:opacity-40",
        )}
        onMouseDown={handleBoxMouseDown}
        onDoubleClick={(e) => { e.stopPropagation(); onStartEdit(); }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={ann.content}
          onChange={(e) => {
            onContentChange(e.target.value);
            const t = e.currentTarget;
            t.style.height = "auto";
            t.style.height = `${Math.max(MIN_H, t.scrollHeight)}px`;
          }}
          onFocus={onStartEdit}
          onMouseDown={(e) => { if (!isEditing) e.preventDefault(); }}
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Escape") (e.target as HTMLTextAreaElement).blur();
          }}
          placeholder={isEditing ? "Type here…" : ""}
          readOnly={!isEditing}
          rows={1}
          className={cn(
            "block w-full resize-none bg-transparent outline-none",
            "px-2 py-1.5 leading-relaxed text-foreground",
            "placeholder:text-muted-foreground/35",
            !isEditing && "cursor-inherit select-none",
          )}
          style={{
            fontSize: ann.fontSize,
            minHeight: MIN_H,
            height: "auto",
            overflow: "hidden",
            caretColor: "#0744CE",
          }}
        />

        {/* SE resize grip */}
        {active && (
          <div
            className="absolute bottom-0 right-0 h-4 w-4 cursor-se-resize"
            onMouseDown={startResize}
          >
            <svg
              width="10" height="10" viewBox="0 0 10 10"
              className="absolute bottom-0.5 right-0.5 text-primary/50"
            >
              <path
                d="M8 3L3 8M9 6L6 9M9 9h0"
                stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"
              />
            </svg>
          </div>
        )}

        {/* Corner handles when selected, not editing */}
        {isSelected && !isEditing && (
          <>
            <div className="pointer-events-none absolute -left-1 -top-1 h-2.5 w-2.5 rounded-sm border border-primary bg-white shadow-sm" />
            <div className="pointer-events-none absolute -right-1 -top-1 h-2.5 w-2.5 rounded-sm border border-primary bg-white shadow-sm" />
            <div className="pointer-events-none absolute -bottom-1 -left-1 h-2.5 w-2.5 rounded-sm border border-primary bg-white shadow-sm" />
            <div
              className="absolute -bottom-1 -right-1 h-2.5 w-2.5 cursor-se-resize rounded-sm border border-primary bg-white shadow-sm"
              onMouseDown={(e) => { e.stopPropagation(); startResize(e); }}
            />
          </>
        )}
      </div>
    </motion.div>
  );
}

/* ─── Annotation Layer ───────────────────────────────────────── */

interface PdfAnnotationLayerProps {
  page: number;
  width: number;
  height: number;
}

export function PdfAnnotationLayer({ page, width, height }: PdfAnnotationLayerProps) {
  const {
    activeTool, annotations,
    addAnnotation, removeAnnotation, updateAnnotation,
  } = useEditorStore();

  /* text interaction state — local only */
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  /* clear text selection when switching to a non-text/select tool */
  React.useEffect(() => {
    if (activeTool !== "text" && activeTool !== "select") {
      setEditingId(null);
      setSelectedId(null);
    }
  }, [activeTool]);

  /* draw / highlight / shape gesture state */
  const [drawing, setDrawing] = React.useState<Point[] | null>(null);
  const [dragRect, setDragRect] = React.useState<{ x: number; y: number; w: number; h: number } | null>(null);

  const pageAnnotations = annotations.filter((a) => a.page === page);

  function relPos(e: React.MouseEvent): Point {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  /* ── layer mouse handlers ── */

  function onLayerMouseDown(e: React.MouseEvent) {
    const p = relPos(e);

    if (activeTool === "text") {
      setEditingId(null);
      setSelectedId(null);
      const id = uid();
      addAnnotation({
        id, type: "text", page,
        x: p.x, y: p.y,
        w: DEFAULT_W, h: MIN_H,
        content: "",
        fontSize: DEFAULT_FONT_SIZE,
        color: "#1A1A2E",
      } as TextAnnotation);
      setEditingId(id);
      return;
    }

    if (activeTool === "select" || activeTool === "erase") {
      setEditingId(null);
      setSelectedId(null);
      return;
    }

    e.preventDefault();

    if (activeTool === "draw") {
      setDrawing([p]);
    } else if (activeTool === "highlight" || activeTool === "shapes") {
      setDragRect({ x: p.x, y: p.y, w: 0, h: 0 });
    }
  }

  function onLayerMouseMove(e: React.MouseEvent) {
    if (activeTool === "draw" && drawing) {
      e.preventDefault();
      const p = relPos(e);
      setDrawing((prev) => (prev ? [...prev, p] : prev));
    } else if ((activeTool === "highlight" || activeTool === "shapes") && dragRect) {
      e.preventDefault();
      const p = relPos(e);
      setDragRect((prev) => prev ? { ...prev, w: p.x - prev.x, h: p.y - prev.y } : prev);
    }
  }

  function onLayerMouseUp() {
    if (activeTool === "draw" && drawing && drawing.length > 1) {
      addAnnotation({
        id: uid(), type: "draw", page,
        points: drawing, color: "#0744CE", strokeWidth: 2,
      } as DrawAnnotation);
    } else if (activeTool === "highlight" && dragRect && Math.abs(dragRect.w) > 4 && Math.abs(dragRect.h) > 4) {
      addAnnotation({
        id: uid(), type: "highlight", page,
        x: dragRect.w < 0 ? dragRect.x + dragRect.w : dragRect.x,
        y: dragRect.h < 0 ? dragRect.y + dragRect.h : dragRect.y,
        w: Math.abs(dragRect.w), h: Math.abs(dragRect.h),
        color: "rgba(255,220,0,0.38)",
      } as HighlightAnnotation);
    } else if (activeTool === "shapes" && dragRect && Math.abs(dragRect.w) > 4 && Math.abs(dragRect.h) > 4) {
      addAnnotation({
        id: uid(), type: "shape", page,
        x: dragRect.w < 0 ? dragRect.x + dragRect.w : dragRect.x,
        y: dragRect.h < 0 ? dragRect.y + dragRect.h : dragRect.y,
        w: Math.abs(dragRect.w), h: Math.abs(dragRect.h),
      } as ShapeAnnotation);
    }
    setDrawing(null);
    setDragRect(null);
  }

  function ptsToD(pts: Point[]) {
    return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  }

  const normRect = (r: { x: number; y: number; w: number; h: number }) => ({
    x: r.w < 0 ? r.x + r.w : r.x,
    y: r.h < 0 ? r.y + r.h : r.y,
    w: Math.abs(r.w),
    h: Math.abs(r.h),
  });

  return (
    <div
      className="absolute inset-0 z-20"
      style={{ width, height, cursor: CURSOR_MAP[activeTool] ?? "default" }}
      onMouseDown={onLayerMouseDown}
      onMouseMove={onLayerMouseMove}
      onMouseUp={onLayerMouseUp}
    >
      {/* ── SVG: draw paths + shape outlines ── */}
      <svg
        className="pointer-events-none absolute inset-0 overflow-visible"
        width={width}
        height={height}
      >
        {pageAnnotations
          .filter((a): a is DrawAnnotation => a.type === "draw")
          .map((a) => (
            <path
              key={a.id}
              d={ptsToD(a.points)}
              stroke={a.color}
              strokeWidth={a.strokeWidth}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn(activeTool === "erase" && "pointer-events-auto cursor-cell hover:opacity-40")}
              onClick={(e) => { if (activeTool === "erase") { e.stopPropagation(); removeAnnotation(a.id); } }}
            />
          ))}

        {pageAnnotations
          .filter((a): a is ShapeAnnotation => a.type === "shape")
          .map((a) => (
            <rect
              key={a.id}
              x={a.x} y={a.y} width={a.w} height={a.h}
              stroke="#0744CE" strokeWidth={1.5} fill="rgba(7,68,206,0.06)" rx={2}
              className={cn(activeTool === "erase" && "pointer-events-auto cursor-cell hover:opacity-40")}
              onClick={(e) => { if (activeTool === "erase") { e.stopPropagation(); removeAnnotation(a.id); } }}
            />
          ))}

        {drawing && (
          <path
            d={ptsToD(drawing)}
            stroke="#0744CE" strokeWidth={2} fill="none"
            strokeLinecap="round" strokeLinejoin="round" opacity={0.75}
          />
        )}

        {activeTool === "shapes" && dragRect && (() => {
          const r = normRect(dragRect);
          return (
            <rect
              x={r.x} y={r.y} width={r.w} height={r.h}
              stroke="#0744CE" strokeWidth={1.5}
              fill="rgba(7,68,206,0.06)" strokeDasharray="4 2" rx={2}
            />
          );
        })()}
      </svg>

      {/* ── Highlight rects ── */}
      {pageAnnotations
        .filter((a): a is HighlightAnnotation => a.type === "highlight")
        .map((a) => (
          <div
            key={a.id}
            className={cn(
              "absolute pointer-events-none",
              activeTool === "erase" && "pointer-events-auto cursor-cell hover:opacity-40",
            )}
            style={{ left: a.x, top: a.y, width: a.w, height: a.h, background: a.color }}
            onClick={(e) => { if (activeTool === "erase") { e.stopPropagation(); removeAnnotation(a.id); } }}
          />
        ))}

      {activeTool === "highlight" && dragRect && (() => {
        const r = normRect(dragRect);
        return (
          <div
            className="pointer-events-none absolute"
            style={{ left: r.x, top: r.y, width: r.w, height: r.h, background: "rgba(255,220,0,0.38)" }}
          />
        );
      })()}

      {/* ── Text boxes ── */}
      {pageAnnotations
        .filter((a): a is TextAnnotation => a.type === "text")
        .map((a) => (
          <TextBox
            key={a.id}
            ann={a}
            isEditing={editingId === a.id}
            isSelected={selectedId === a.id}
            textMode={activeTool === "text"}
            eraseMode={activeTool === "erase"}
            onStartEdit={() => { setEditingId(a.id); setSelectedId(null); }}
            onSelect={() => { setSelectedId(a.id); setEditingId(null); }}
            onContentChange={(content) =>
              updateAnnotation(a.id, { content } as Partial<TextAnnotation>)
            }
            onMove={(x, y) => updateAnnotation(a.id, { x, y } as Partial<TextAnnotation>)}
            onResize={(w, h) => updateAnnotation(a.id, { w, h } as Partial<TextAnnotation>)}
            onDelete={() => removeAnnotation(a.id)}
          />
        ))}
    </div>
  );
}
