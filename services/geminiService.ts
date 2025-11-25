import { GoogleGenAI } from "@google/genai";
import { GenerationResponse } from '../types';

const getAiClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateLispCode = async (commandName: string, description: string): Promise<GenerationResponse> => {
  try {
    const ai = getAiClient();
    
    // Using flash for speed and code generation capabilities
    const modelId = "gemini-2.5-flash"; 

    const prompt = `
      Bạn là một chuyên gia lập trình AutoLISP cho AutoCAD.
      Nhiệm vụ: Viết một đoạn mã AutoLISP hoàn chỉnh thực hiện yêu cầu sau.
      
      Tên lệnh (Command Name): c:${commandName}
      Yêu cầu chức năng: ${description}

      Yêu cầu kỹ thuật:
      1. Bắt đầu bằng (defun c:${commandName} ...).
      2. Sử dụng (vl-load-com) nếu cần thiết.
      3. Xử lý lỗi cơ bản (error handling) bằng cách định nghĩa lại hàm *error*.
      4. Đảm bảo biến cục bộ được khai báo đầy đủ để tránh xung đột.
      5. Thêm comments giải thích ngắn gọn bằng tiếng Việt hoặc tiếng Anh.
      6. CHỈ TRẢ VỀ MÃ CODE TRONG KHỐI CODE BLOCK. Không thêm lời dẫn dài dòng bên ngoài.
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        temperature: 0.2, // Low temperature for precise code
      }
    });

    const text = response.text || "";
    
    // Extract code from markdown code blocks if present
    const match = text.match(/```(?:lisp|scheme)?([\s\S]*?)```/);
    const code = match ? match[1].trim() : text.trim();

    return {
      code: code
    };

  } catch (error) {
    console.error("Lisp generation error:", error);
    throw error;
  }
};
