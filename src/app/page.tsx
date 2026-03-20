"use client";

import React, { useEffect, useState } from "react";
import BoardLayout from "@/components/layout/BoardLayout";
import KanbanBoard  from "@/components/board/KanbanBoard";

export default function HomePage() {
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  if (!hasHydrated) {
    return <div></div>;
  }

  return (
    <BoardLayout>
      <KanbanBoard />
    </BoardLayout>
  );
}
