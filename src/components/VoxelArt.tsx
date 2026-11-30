import React from "react";

/**
 * Logo blok rumput voxel (terinspirasi dari referensi desain Blockfolio)
 */
export function VoxelGrassBlock({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      {/* Top Grass Face */}
      <polygon points="16,2 30,9 16,16 2,9" fill="#6BAF5D" />
      <polygon points="16,4 26,9 16,14 6,9" fill="#7CC06E" />
      {/* Left Dirt Face */}
      <polygon points="2,9 16,16 16,30 2,23" fill="#B57A4E" />
      <polygon points="2,9 16,16 16,20 2,13" fill="#5A9A4E" />
      {/* Right Dirt Face */}
      <polygon points="30,9 16,16 16,30 30,23" fill="#9A643D" />
      <polygon points="30,9 16,16 16,20 30,13" fill="#4D8742" />
      {/* Pixel Dirt Accents */}
      <rect x="6" y="18" width="3" height="3" fill="#8C5834" />
      <rect x="20" y="21" width="3" height="3" fill="#7A4C2B" />
    </svg>
  );
}

/**
 * Ilustrasi Hero Voxel Cozy: Langit biru lembut, awan kotak, bukit rumput, dan kucing voxel.
 */
export function VoxelCatHeroScene() {
  return (
    <svg
      viewBox="0 0 460 300"
      fill="none"
      className="w-full h-full object-cover"
      aria-label="Ilustrasi voxel kucing sehat di atas bukit rumput"
    >
      {/* Sky Gradient */}
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A7D8FF" />
          <stop offset="65%" stopColor="#DCEFFF" />
          <stop offset="100%" stopColor="#F5E6D3" />
        </linearGradient>
      </defs>
      <rect width="460" height="300" rx="24" fill="url(#skyGrad)" />

      {/* Voxel Clouds */}
      <g fill="#FFFFFF" opacity="0.92">
        <rect x="38" y="34" width="68" height="18" rx="2" />
        <rect x="52" y="24" width="38" height="12" rx="2" />
        <rect x="290" y="42" width="84" height="20" rx="2" />
        <rect x="312" y="30" width="44" height="14" rx="2" />
        <rect x="170" y="64" width="54" height="14" rx="2" />
      </g>

      {/* Distant Voxel Hills */}
      <rect x="20" y="170" width="90" height="80" fill="#8CC47E" opacity="0.6" />
      <rect x="40" y="150" width="50" height="20" fill="#8CC47E" opacity="0.6" />
      <rect x="330" y="140" width="110" height="110" fill="#7AB76B" opacity="0.7" />
      <rect x="355" y="118" width="60" height="22" fill="#7AB76B" opacity="0.7" />

      {/* Voxel Tree Right */}
      <rect x="366" y="135" width="22" height="70" fill="#9A643D" />
      <rect x="336" y="75" width="82" height="44" fill="#6BAF5D" />
      <rect x="350" y="55" width="54" height="24" fill="#7EC270" />
      <rect x="336" y="105" width="82" height="14" fill="#56944A" />

      {/* Foreground Terrain Blocks */}
      <rect x="0" y="218" width="460" height="82" fill="#B57A4E" />
      <rect x="0" y="218" width="460" height="22" fill="#6BAF5D" />
      <rect x="0" y="236" width="460" height="6" fill="#559249" />

      {/* Elevated Grass Platform for Cat */}
      <rect x="140" y="188" width="180" height="112" fill="#A66D43" />
      <rect x="140" y="188" width="180" height="22" fill="#75BC67" />
      <rect x="140" y="206" width="180" height="6" fill="#5B9B4E" />

      {/* Dirt Pixel Textures */}
      <rect x="165" y="226" width="14" height="14" fill="#8D5A35" />
      <rect x="245" y="242" width="16" height="14" fill="#8D5A35" />
      <rect x="285" y="224" width="12" height="12" fill="#C48A5E" />
      <rect x="55" y="256" width="14" height="14" fill="#9A643D" />
      <rect x="375" y="250" width="16" height="14" fill="#9A643D" />

      {/* Voxel Cat Sitting Cozy */}
      <g transform="translate(185, 108)">
        {/* Tail */}
        <rect x="74" y="42" width="16" height="12" fill="#E39752" />
        <rect x="86" y="26" width="12" height="24" fill="#D4843E" />
        {/* Body */}
        <rect x="22" y="34" width="54" height="46" fill="#EB9E58" />
        <rect x="22" y="68" width="54" height="12" fill="#D4843E" />
        {/* Belly patch */}
        <rect x="32" y="44" width="24" height="30" fill="#F5E6D3" />
        {/* Front Paws */}
        <rect x="26" y="72" width="14" height="8" fill="#FFFFFF" />
        <rect x="46" y="72" width="14" height="8" fill="#FFFFFF" />
        {/* Head */}
        <rect x="14" y="8" width="46" height="36" fill="#EB9E58" />
        <rect x="14" y="36" width="46" height="8" fill="#DC8F49" />
        {/* Ears */}
        <rect x="14" y="0" width="12" height="10" fill="#D4843E" />
        <rect x="48" y="0" width="12" height="10" fill="#D4843E" />
        <rect x="17" y="3" width="6" height="5" fill="#F5D0C5" />
        <rect x="51" y="3" width="6" height="5" fill="#F5D0C5" />
        {/* Eyes */}
        <rect x="22" y="20" width="7" height="7" fill="#2D2A26" />
        <rect x="45" y="20" width="7" height="7" fill="#2D2A26" />
        <rect x="22" y="20" width="3" height="3" fill="#FFFFFF" />
        <rect x="45" y="20" width="3" height="3" fill="#FFFFFF" />
        {/* Nose & Muzzle */}
        <rect x="31" y="26" width="12" height="10" fill="#F5E6D3" />
        <rect x="35" y="27" width="4" height="3" fill="#E07A7A" />
        {/* Medical Green Cross Collar Tag */}
        <rect x="20" y="42" width="36" height="5" fill="#6BAF5D" />
        <rect x="34" y="46" width="8" height="7" fill="#FFFFFF" />
        <rect x="37" y="47" width="2" height="5" fill="#6BAF5D" />
        <rect x="35" y="49" width="6" height="2" fill="#6BAF5D" />
      </g>

      {/* Voxel Flowers */}
      <g>
        <rect x="88" y="204" width="4" height="14" fill="#559249" />
        <rect x="84" y="198" width="12" height="8" fill="#FFFFFF" />
        <rect x="88" y="200" width="4" height="4" fill="#F5C451" />

        <rect x="345" y="206" width="4" height="12" fill="#559249" />
        <rect x="341" y="200" width="12" height="8" fill="#F5E6D3" />
        <rect x="345" y="202" width="4" height="4" fill="#B57A4E" />
      </g>
    </svg>
  );
}
