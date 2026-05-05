// ─────────────────────────────────────────────────────────────
// Tool icons — using real uploaded icons from /public
// ─────────────────────────────────────────────────────────────

import Image from "next/image";

export type Tool = { name: string; iconPath: string };

export const TOOL_ICONS: Tool[] = [
  { name: "Adobe Photoshop", iconPath: "/icon-ps.svg" },
  { name: "Adobe Illustrator", iconPath: "/icon-ai.svg" },
  { name: "Adobe Premiere Pro", iconPath: "/icon-pr.svg" },
  { name: "Adobe After Effects", iconPath: "/icon-ae.svg" },
  { name: "Autodesk Maya", iconPath: "/icon-maya.jpg" },
  { name: "ZBrush", iconPath: "/icon-zbrush.jpg" },
  { name: "Blender", iconPath: "/icon-blender.jpg" },
  { name: "Unreal Engine", iconPath: "/icon-unreal.jpg" },
  { name: "CapCut", iconPath: "/icon-capcut.jpg" },
];

// Adobe icons as inline SVG (since we don't have JPGs for these)
export function getToolIcon(tool: Tool) {
  // For Adobe apps, render inline SVG
  if (tool.name.includes("Photoshop")) {
    return (
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[30px]">
        <rect width="50" height="50" rx="9" fill="#001E36"/>
        <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#31A8FF" fontFamily="Arial, sans-serif">Ps</text>
      </svg>
    );
  }
  if (tool.name.includes("Illustrator")) {
    return (
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[30px]">
        <rect width="50" height="50" rx="9" fill="#330000"/>
        <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#FF9A00" fontFamily="Arial, sans-serif">Ai</text>
      </svg>
    );
  }
  if (tool.name.includes("Premiere")) {
    return (
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[30px]">
        <rect width="50" height="50" rx="9" fill="#00005B"/>
        <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle" fontSize="19" fontWeight="bold" fill="#9999FF" fontFamily="Arial, sans-serif">Pr</text>
      </svg>
    );
  }
  if (tool.name.includes("After Effects")) {
    return (
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[30px]">
        <rect width="50" height="50" rx="9" fill="#00005B"/>
        <text x="50%" y="56%" dominantBaseline="middle" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#9999FF" fontFamily="Arial, sans-serif">Ae</text>
      </svg>
    );
  }
  
  // For all others (Maya, ZBrush, Blender, Unreal, CapCut), use real images
  return (
    <Image
      src={tool.iconPath}
      alt={tool.name}
      width={30}
      height={30}
      className="w-[30px] h-[30px] object-contain rounded-[6px]"
      unoptimized
    />
  );
}
