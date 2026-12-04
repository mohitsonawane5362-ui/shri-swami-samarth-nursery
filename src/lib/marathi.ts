import type { AvailabilityStatus, Plant, PlantImage } from "@/types/database";

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getDiscountPercent(original: number, sale: number): number {
  if (!original || original <= sale) return 0;
  return Math.round(((original - sale) / original) * 100);
}

export function getAvailability(stockQty: number): {
  label: AvailabilityStatus;
  tone: "available" | "low" | "out";
} {
  if (stockQty <= 0) return { label: "सध्या उपलब्ध नाही", tone: "out" };
  if (stockQty <= 5) return { label: "मर्यादित साठा", tone: "low" };
  return { label: "उपलब्ध आहे", tone: "available" };
}

export function getEnvironmentLabel(env: Plant["environment"]): string {
  if (env === "indoor") return "घरातील झाड";
  if (env === "outdoor") return "घराबाहेरील झाड";
  return "घरातील व घराबाहेरील दोन्ही";
}

export function getPhotoTypeLabel(type: PlantImage["photo_type"]): {
  label: string;
  isActual: boolean;
} {
  switch (type) {
    case "actual":
      return { label: "प्रत्यक्ष विक्रीचे झाड", isActual: true };
    case "closeup":
      return { label: "पाने / फुलांचे जवळून छायाचित्र (प्रत्यक्ष)", isActual: true };
    case "pot":
      return { label: "कुंडी व सध्याचा आकार (प्रत्यक्ष)", isActual: true };
    case "imperfection":
      return { label: "सध्याच्या झाडाची वास्तविक स्थिती", isActual: true };
    case "environment":
      return { label: "परिसरातील दृश्य", isActual: true };
    case "mature":
      return { label: "पूर्ण वाढीनंतरचे प्रातिनिधिक छायाचित्र", isActual: false };
  }
}

export function buildWhatsAppPurchaseUrl(params: {
  whatsappNumber: string;
  businessName: string;
  plantName: string;
  plantCode: string;
  unitPrice: number;
  quantity: number;
  productUrl: string;
}): string {
  const cleanPhone = params.whatsappNumber.replace(/[^0-9]/g, "");
  const total = params.unitPrice * params.quantity;
  const message = [
    `नमस्कार! मला तुमच्या ${params.businessName} वेबसाइटवरील खालील झाड खरेदी करायचे आहे.`,
    `झाडाचे नाव: ${params.plantName}`,
    `झाडाचा क्रमांक: ${params.plantCode}`,
    `एका झाडाची किंमत: ₹${params.unitPrice}`,
    `झाडांची संख्या: ${params.quantity}`,
    `अंदाजित एकूण किंमत: ₹${total}`,
    `झाडाची लिंक: ${params.productUrl}`,
    `i want this tree`,
    `कृपया झाडाची उपलब्धता आणि ते मिळण्याची व्यवस्था कळवा. धन्यवाद!`,
  ].join("\n");

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(whatsappNumber: string, businessName: string): string {
  const cleanPhone = whatsappNumber.replace(/[^0-9]/g, "");
  const msg = `नमस्कार! मला ${businessName} रोपवाटिकेतील झाडांबद्दल माहिती हवी आहे.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
}

export function getPrimaryImage(plant: Plant): string {
  const imgs = plant.images || [];
  const primary = imgs.find((i) => i.is_primary) || imgs[0];
  return primary?.image_url || "/images/demo/money_plant.jpg";
}
