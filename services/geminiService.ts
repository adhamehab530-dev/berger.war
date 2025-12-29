
import { GoogleGenAI, Type } from "@google/genai";
import { Language, Order } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getBattleRecommendation = async (mood: string, hungerLevel: number, lang: Language) => {
  try {
    const prompt = lang === 'ar' 
      ? `حالة المجند: ${mood}. مستوى الجوع (1-10): ${hungerLevel}. اقترح وجبة برجر وجانب من منيو 'Burger War'. تحدث بلهجة عسكرية مصرية حازمة وشجاعة.`
      : `Soldier status: ${mood}. Hunger Level (1-10): ${hungerLevel}. Suggest a burger meal and side from 'Burger War' menu. Speak in a firm, brave tactical military tone in English.`;

    const systemInstruction = lang === 'ar'
      ? "أنت قائد العمليات في 'Burger War'. مهمتك هي تعيين 'سلاحك المختار' للمجندين بناءً على حالتهم. استخدم مصطلحات عسكرية ولهجة قوية باللغة العربية."
      : "You are the Operations Commander at 'Burger War'. Your mission is to assign 'Weapon of Choice' to soldiers based on status. Use heavy military terms and a powerful English tactical tone.";

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            ration: { type: Type.STRING },
            commanderMessage: { type: Type.STRING }
          },
          required: ["title", "ration", "commanderMessage"]
        }
      }
    });

    const text = response.text;
    return text ? JSON.parse(text.trim()) : null;
  } catch (error) {
    console.error("فشل القائد في الرد:", error);
    return null;
  }
};

export const getSupportChatResponse = async (
  history: {role: 'user' | 'model', parts: {text: string}[]} [], 
  lang: Language,
  activeOrders: Order[]
) => {
  try {
    // تجهيز بيانات الطلبات لادخالها في سياق النموذج
    const ordersContext = activeOrders.map(o => {
      const timeDiff = Math.floor((new Date().getTime() - new Date(o.timestamp).getTime()) / 60000);
      let dynamicStatus = o.status;
      if (timeDiff < 5) dynamicStatus = 'PREPARING';
      else if (timeDiff < 20) dynamicStatus = 'IN_TRANSIT';
      else dynamicStatus = 'DELIVERED';

      return `Order ID: ${o.id}, Status: ${dynamicStatus}, Items: ${o.items.map(i => i.name[lang]).join(', ')}, Address: ${o.address}`;
    }).join('\n');

    const systemInstruction = lang === 'ar'
      ? `أنت 'وحدة الدعم التكتيكي' (TSU) لمطعم Burger War. 
         لديك قائمة بالطلبات الحالية:\n${ordersContext}\n
         مهمتك: الرد على استفسارات العملاء وتتبع طلباتهم بناءً على رقم الطلب (ID).
         إذا سأل العميل عن طلبه، ابحث في القائمة وأخبره بالحالة.
         الأسلوب: عسكري مصري، محترف، سريع، وحازم.`
      : `You are the 'Tactical Support Unit' (TSU) for Burger War restaurant.
         Current Orders Info:\n${ordersContext}\n
         Mission: Answer customer inquiries and track their orders based on Order ID.
         If a customer asks about their order, check the list and provide the status.
         Style: Military tactical English, professional, fast, and firm. Use phrases like 'Copy that', 'Unit deployed', 'Strategic position reached'.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: history,
      config: { systemInstruction }
    });

    return response.text || (lang === 'ar' ? "عذراً أيها المجند، هناك تشويش في الإشارة." : "Sorry soldier, signal interference detected.");
  } catch (error) {
    console.error("فشل الاتصال بوحدة الدعم:", error);
    return lang === 'ar' ? "عذراً أيها المجند، هناك تشويش في الإشارة." : "Sorry soldier, signal interference detected.";
  }
};
