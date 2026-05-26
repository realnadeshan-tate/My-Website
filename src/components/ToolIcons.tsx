import Image from "next/image";

export type Tool = {
  name: string;
  iconPath?: string;
  isAdobe?: boolean;
  adobeCode?: string;
  adobeBg?: string;
  adobeColor?: string;
};

export const TOOL_ICONS: Tool[] = [
  { name: "Adobe Photoshop",    isAdobe: true, adobeCode: "Ps", adobeBg: "#001E36", adobeColor: "#31A8FF" },
  { name: "Adobe Illustrator",  isAdobe: true, adobeCode: "Ai", adobeBg: "#330000", adobeColor: "#FF9A00" },
  { name: "Adobe Premiere Pro", isAdobe: true, adobeCode: "Pr", adobeBg: "#00005B", adobeColor: "#9999FF" },
  { name: "Adobe After Effects",isAdobe: true, adobeCode: "Ae", adobeBg: "#00005B", adobeColor: "#9999FF" },
  { name: "Autodesk Maya",      iconPath: "/icon-maya.jpg" },
  { name: "ZBrush",             iconPath: "/icon-zbrush.jpg" },
  { name: "Blender",            iconPath: "/icon-blender.jpg" },
  { name: "Unreal Engine",      iconPath: "/icon-unreal.jpg" },
  { name: "CapCut",             iconPath: "/icon-capcut.jpg" },
];

export function getToolIcon(tool: Tool) {
  if (tool.isAdobe && tool.adobeCode) {
    return (
      <svg viewBox="0 0 50 50" xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[30px]">
        <rect width="50" height="50" rx="9" fill={tool.adobeBg} />
        <text
          x="50%" y="56%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="20"
          fontWeight="bold"
          fill={tool.adobeColor}
          fontFamily="Arial, sans-serif"
        >
          {tool.adobeCode}
        </text>
      </svg>
    );
  }

  if (tool.iconPath) {
    return (
      <Image
        src={tool.iconPath}
        alt={tool.name}
        width={30}
        height={30}
        className="w-[30px] h-[30px] object-contain rounded-[4px]"
        unoptimized
      />
    );
  }

  return null;
}
