// ⚠️ ÉCRIT PAR outils/publier-apk.sh : ne pas modifier à la main.
// Les paquets Android servis par le site, avec ce qu'il faut pour vérifier un téléchargement.

export type RoleDuPaquet = "arm64" | "armv7" | "universel";

export const PAQUETS_ANDROID: readonly { fichier: string; role: RoleDuPaquet; octets: number; sha256: string }[] = [
  { fichier: "cga-brcg-arm64.apk", role: "arm64", octets: 20886919, sha256: "50261828d79651c6cabb530cf31e93e8e24978d5f700360997a4aaca18700b3d" },
  { fichier: "cga-brcg-armv7.apk", role: "armv7", octets: 18648497, sha256: "b3b19462abe5fdb652b3295bf72acdc9fb80913d80ed74ccb08c1423f2b5e59c" },
  { fichier: "cga-brcg.apk", role: "universel", octets: 58391954, sha256: "5f6f430658d3cad7a7dc4c95091a0679dca28cd2f26332c9b7cba63a79a52a83" },
];
