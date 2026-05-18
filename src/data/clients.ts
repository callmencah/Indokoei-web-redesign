export interface Client {
  id: number;
  name: string;
  logo: string;
  type: "group" | "government" | "private";
}

export const clients: Client[] = [
  // Group Companies
  { id: 1, name: "Nippon Koei Co., Ltd.", logo: "NK", type: "group" },
  { id: 2, name: "Philkoei International", logo: "PK", type: "group" },
  { id: 3, name: "Nippon Koei Vietnam", logo: "NKV", type: "group" },
  { id: 4, name: "Nippon Koei India", logo: "NKI", type: "group" },
  { id: 5, name: "Nippon Koei Bangladesh", logo: "NKB", type: "group" },
  { id: 6, name: "Nippon Koei LAC", logo: "NKL", type: "group" },
  { id: 7, name: "BDP Holdings Limited", logo: "BDP", type: "group" },
  // Government Clients
  { id: 8, name: "Kementerian PUPR", logo: "PUPR", type: "government" },
  { id: 9, name: "BPJT", logo: "BPJT", type: "government" },
  { id: 10, name: "PT PLN (Persero)", logo: "PLN", type: "government" },
  { id: 11, name: "Bappenas", logo: "BPPN", type: "government" },
  { id: 12, name: "ADB", logo: "ADB", type: "government" },
  { id: 13, name: "World Bank", logo: "WB", type: "government" },
  { id: 14, name: "JICA", logo: "JICA", type: "government" },
  // Private
  { id: 15, name: "Weatherford International", logo: "WFT", type: "private" },
  { id: 16, name: "PT KITIC", logo: "KITIC", type: "private" },
];
