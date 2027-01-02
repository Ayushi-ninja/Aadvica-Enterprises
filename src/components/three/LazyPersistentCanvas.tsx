"use client";

import dynamic from "next/dynamic";
import { StaticFallback } from "./StaticFallback";

export const LazyPersistentCanvas = dynamic(
  () => import("./PersistentCanvas").then((mod) => mod.PersistentCanvas),
  {
    ssr: false,
    loading: () => <StaticFallback />,
  }
);
