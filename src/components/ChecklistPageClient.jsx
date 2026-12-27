"use client";

import { useState, useCallback, useEffect } from "react";
import ChecklistSection from "./ChecklistSection";
import TravelPrepSection from "./TravelPrepSection";
import ReadinessSummary from "./ReadinessSummary";
import ToastNotification from "./ToastNotification";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import {
  CHECKLIST_STORAGE_KEY,
  PACKING_STORAGE_KEY,
  sanitizeChecklistIds,
  sanitizePackingIds,
  migrateLegacyChecklistStorage,
} from "@/lib/checklistStorage";
import {
  CHECKLIST_TASKS,
  PACKING_CATEGORIES,
  ALL_PACKING_ITEM_IDS,
} from "@/data/yatraData";

const EMPTY_LIST = [];

export default function ChecklistPageClient() {
  useEffect(() => {
    migrateLegacyChecklistStorage();
  }, []);

  const [checkedTaskIds, setCheckedTaskIds] = useLocalStorage(
    CHECKLIST_STORAGE_KEY,
    EMPTY_LIST,
    sanitizeChecklistIds
  );
  const [packedItemIds, setPackedItemIds] = useLocalStorage(
    PACKING_STORAGE_KEY,
    EMPTY_LIST,
    sanitizePackingIds
  );
  const [toast, setToast] = useState(null);

  const checklistTotal = CHECKLIST_TASKS.length;
  const checklistDone = checkedTaskIds.filter((id) =>
    CHECKLIST_TASKS.some((task) => task.id === id)
  ).length;

  const packingTotal = ALL_PACKING_ITEM_IDS.length;
  const packingDone = packedItemIds.filter((id) =>
    ALL_PACKING_ITEM_IDS.includes(id)
  ).length;

  const overallTotal = checklistTotal + packingTotal;
  const overallPercent =
    overallTotal === 0
      ? 0
      : Math.round(((checklistDone + packingDone) / overallTotal) * 100);

  const handleToggleTask = useCallback(
    (taskId) => {
      setCheckedTaskIds((prev) =>
        prev.includes(taskId)
          ? prev.filter((id) => id !== taskId)
          : [...prev, taskId]
      );
    },
    [setCheckedTaskIds]
  );

  const handleResetChecklist = useCallback(() => {
    if (checkedTaskIds.length === 0) return;
    const backup = [...checkedTaskIds];
    setCheckedTaskIds([]);
    setToast({
      message: "Yatra checklist reset.",
      undoAction: () => setCheckedTaskIds(backup),
    });
  }, [checkedTaskIds, setCheckedTaskIds]);

  const handleTogglePackingItem = useCallback(
    (itemId) => {
      setPackedItemIds((prev) =>
        prev.includes(itemId)
          ? prev.filter((id) => id !== itemId)
          : [...prev, itemId]
      );
    },
    [setPackedItemIds]
  );

  const handleResetPacking = useCallback(() => {
    if (packedItemIds.length === 0) return;
    const backup = [...packedItemIds];
    setPackedItemIds([]);
    setToast({
      message: "Packing checklist reset.",
      undoAction: () => setPackedItemIds(backup),
    });
  }, [packedItemIds, setPackedItemIds]);

  const handleCopySummary = useCallback(async () => {
    const remainingTasks = CHECKLIST_TASKS.filter(
      (task) => !checkedTaskIds.includes(task.id)
    );
    const packingLines = PACKING_CATEGORIES.map((category) => {
      const done = category.items.filter((item) =>
        packedItemIds.includes(item.id)
      ).length;
      return `- ${category.title}: ${done}/${category.items.length} packed`;
    });

    const summaryText = [
      `YatraMate Readiness Summary (${overallPercent}% ready)`,
      `Yatra Checklist: ${checklistDone}/${checklistTotal} completed`,
      ...packingLines,
      "",
      remainingTasks.length > 0
        ? `Next pending tasks:\n${remainingTasks
            .slice(0, 3)
            .map((t) => `- ${t.title}`)
            .join("\n")}`
        : "All preparation checklist tasks are complete!",
      "",
      "Official SMVDSB Toll-Free Helpline: 1800-180-7212",
      "Official Portal: https://www.maavaishnodevi.org",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setToast({ message: "Readiness summary copied to clipboard." });
    } catch {
      setToast({ message: "Clipboard unavailable — use Print List instead." });
    }
  }, [
    checkedTaskIds,
    packedItemIds,
    checklistDone,
    checklistTotal,
    overallPercent,
  ]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleUndo = useCallback(() => {
    if (toast?.undoAction) toast.undoAction();
    setToast(null);
  }, [toast]);

  return (
    <div className="pt-8">
      <ChecklistSection
        checkedTaskIds={checkedTaskIds}
        onToggleTask={handleToggleTask}
        onResetChecklist={handleResetChecklist}
      />

      <div className="border-t border-sand-200/80 bg-ivory-100/60">
        <TravelPrepSection
          packedItemIds={packedItemIds}
          onTogglePackingItem={handleTogglePackingItem}
          onResetPacking={handleResetPacking}
        />
      </div>

      <ReadinessSummary
        checklistDone={checklistDone}
        checklistTotal={checklistTotal}
        packingDone={packingDone}
        packingTotal={packingTotal}
        overallPercent={overallPercent}
        onCopySummary={handleCopySummary}
        onPrint={handlePrint}
      />

      <ToastNotification
        toast={toast}
        onDismiss={() => setToast(null)}
        onUndo={handleUndo}
      />
    </div>
  );
}
