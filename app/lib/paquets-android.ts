// ⚠️ ÉCRIT PAR outils/publier-apk.sh : ne pas modifier à la main.
// Les paquets Android servis par le site, avec ce qu'il faut pour vérifier un téléchargement.

export type RoleDuPaquet = "arm64" | "armv7" | "universel";

export const PAQUETS_ANDROID: readonly { fichier: string; role: RoleDuPaquet; octets: number; sha256: string }[] = [
  { fichier: "cga-brcg-arm64.apk", role: "arm64", octets: 20886919, sha256: "b54b03c95853753c2825e36296d55c009d4c555dbdef0cd586eda8269ff6c9dd" },
  { fichier: "cga-brcg-armv7.apk", role: "armv7", octets: 18648497, sha256: "047d1dfb58cc16942fc95e25fb2c1fb131fc8ffde4e86b89c5499270c80044b2" },
  { fichier: "cga-brcg.apk", role: "universel", octets: 58391954, sha256: "3e50d3c66bcc79042c59e384e9f91937b275c4717f5df6e5098a0ccd432fe61d" },
];
