"use client";

export default function DeferredMaterialSymbols() {
  return (
    <link
      rel="stylesheet"
      href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
      media="print"
      onLoad={(e) => {
        const target = e.currentTarget;
        target.media = "all";
      }}
    />
  );
}
