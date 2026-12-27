"use client";

import { useState } from "react";
import { Check, RotateCcw, CalendarClock, Sparkles } from "lucide-react";
import { CHECKLIST_PHASES, CHECKLIST_TASKS } from "@/data/yatraData";

export default function ChecklistSection({
  checkedTaskIds,
  onToggleTask,
  onResetChecklist,
}) {
  const [selectedPhase, setSelectedPhase] = useState("All");

  const totalCount = CHECKLIST_TASKS.length;
  const completedCount = CHECKLIST_TASKS.filter((task) =>
    checkedTaskIds.includes(task.id)
  ).length;
  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const visibleTasks =
    selectedPhase === "All"
      ? CHECKLIST_TASKS
      : CHECKLIST_TASKS.filter((task) => task.phase === selectedPhase);

  return (
    <section
      id="checklist"
      className="scroll-mt-20 py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">
              Interactive Planner
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
              Yatra Preparation Checklist
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-navy-900/70">
              Track each essential step leading up to your departure. Changes
              save automatically in <strong>this browser only</strong>{" "}
              (preserved across refreshes and restarts, not synced across other
              devices).
            </p>
          </div>

          <button
            type="button"
            onClick={onResetChecklist}
            disabled={completedCount === 0}
            className="self-start lg:self-auto inline-flex items-center gap-2 rounded-full border border-sand-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-900 shadow-xs hover:border-navy-900/40 hover:bg-ivory-100 disabled:opacity-45 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer no-print focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Checklist
          </button>
        </div>

        {/* Progress Overview Card */}
        <div className="mt-8 rounded-3xl bg-navy-950 text-ivory-50 p-6 sm:p-7 shadow-xl shadow-navy-950/12 border border-navy-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              {/* Circular SVG Progress Ring */}
              <div className="relative flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center shrink-0">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 64 64">
                  <circle
                    cx="32"
                    cy="32"
                    r="27"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="27"
                    fill="none"
                    stroke="#D9A74A"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={169.65}
                    strokeDashoffset={169.65 - (169.65 * percentage) / 100}
                    className="transition-all duration-500 ease-out"
                  />
                </svg>
                <span className="absolute text-sm font-bold text-ivory-50 tabular-nums">
                  {percentage}%
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-xl font-semibold text-ivory-50">
                    {percentage === 100
                      ? "All preparation tasks complete"
                      : "Your preparation progress"}
                  </h3>
                  {percentage === 100 && (
                    <Sparkles className="h-4 w-4 text-gold-400" />
                  )}
                </div>
                <p className="mt-1 text-sm text-ivory-200/80 tabular-nums">
                  <span className="font-semibold text-gold-300">
                    {completedCount} of {totalCount}
                  </span>{" "}
                  tasks completed
                  {completedCount < totalCount &&
                    ` · ${totalCount - completedCount} remaining`}
                </p>
              </div>
            </div>

            {/* Linear Percentage Bar */}
            <div className="w-full sm:w-64 lg:w-72">
              <div className="flex items-center justify-between text-xs text-ivory-200/75 mb-2 tabular-nums">
                <span>Completion</span>
                <span className="font-semibold text-gold-300">
                  {percentage}%
                </span>
              </div>
              <div
                className="h-2.5 w-full rounded-full bg-white/12 overflow-hidden"
                role="progressbar"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Yatra checklist completion percentage"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-500 ease-out"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Phase Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-2 no-print"
          role="tablist"
          aria-label="Filter checklist tasks by phase"
        >
          {CHECKLIST_PHASES.map((phase) => {
            const active = selectedPhase === phase;
            const phaseCount =
              phase === "All"
                ? CHECKLIST_TASKS.length
                : CHECKLIST_TASKS.filter((t) => t.phase === phase).length;

            return (
              <button
                key={phase}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPhase(phase)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 ${
                  active
                    ? "bg-navy-950 text-ivory-50 shadow-sm"
                    : "bg-white text-navy-900/75 border border-sand-200 hover:border-gold-400/70 hover:text-navy-950"
                }`}
              >
                <span>{phase}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    active ? "text-gold-300" : "text-navy-900/45"
                  }`}
                >
                  {phaseCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Checklist Grid */}
        <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {visibleTasks.map((task) => {
            const isChecked = checkedTaskIds.includes(task.id);
            return (
              <li key={task.id}>
                <label
                  htmlFor={`task-${task.id}`}
                  className={`group flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5 transition-all duration-200 cursor-pointer select-none ${
                    isChecked
                      ? "bg-gold-50/70 border-gold-300/80 shadow-xs"
                      : "bg-white border-sand-200 hover:border-gold-400/70 hover:shadow-md hover:shadow-navy-950/5"
                  }`}
                >
                  <div className="relative flex items-center justify-center mt-0.5 shrink-0">
                    <input
                      id={`task-${task.id}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => onToggleTask(task.id)}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex h-5.5 w-5.5 items-center justify-center rounded-md border transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500 peer-focus-visible:ring-offset-2 ${
                        isChecked
                          ? "bg-navy-950 border-navy-950 text-gold-400"
                          : "bg-ivory-50 border-sand-300 text-transparent group-hover:border-gold-500"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.75]" />
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-sm sm:text-[15px] font-semibold leading-snug transition-colors ${
                          isChecked
                            ? "text-navy-900/55 line-through decoration-gold-600/60"
                            : "text-navy-950"
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <p
                      className={`mt-1.5 text-xs sm:text-sm leading-relaxed transition-colors ${
                        isChecked ? "text-navy-900/45" : "text-navy-900/68"
                      }`}
                    >
                      {task.detail}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] font-medium">
                      <span className="rounded-full bg-ivory-100 border border-sand-200 px-2.5 py-0.5 text-navy-900/70">
                        {task.phase}
                      </span>
                      <span className="inline-flex items-center gap-1 text-gold-700">
                        <CalendarClock className="h-3 w-3" />
                        {task.timing}
                      </span>
                    </div>
                  </div>
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
