"use client";

import React from "react";
import {createPortal} from "react-dom";
import { usePathname } from "next/navigation";
import dynamic from "next/dynamic";
const PythonCompiler = dynamic(
  () => import("./PythonCompiler").then((module) => module.PythonCompiler),
  { ssr: false },
);

export const CompilerMount: React.FC = () => {
  const pathname = usePathname();

  // Strict Exclusivity Gate: Completely unmount compiler on Blogs, Updates, and Admin
  if (
    !pathname ||
    !/^\/(classes|mcqs|notes|past-papers|practice)(\/|$)/.test(pathname)
  ) {
    return null;
  }

  return <PythonCompiler placeLauncher={button=>{
    const slot=document.getElementById('compiler-launcher-slot');
    return slot ? createPortal(button,slot) : <div className="fixed bottom-6 right-6 z-50">{button}</div>;
  }} />;
};
