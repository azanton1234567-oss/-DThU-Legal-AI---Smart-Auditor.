import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export interface DetectedIssue {
  id: number;
  title: string;
  description: string;
  legalReference: string;
  suggestion: string;
}

export interface AuditResult {
  riskLevel: "Safe" | "Warning" | "Critical";
  summary: string;
  detectedIssues: DetectedIssue[];
}

export async function analyzeContract(content: string): Promise<AuditResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Hãy đóng vai một chuyên gia pháp lý Việt Nam. Hãy soát xét rủi ro trong nội dung hợp đồng dân sự sau đây dựa trên Bộ luật Dân sự 2015.
    
Nội dung hợp đồng:
${content}

Yêu cầu:
1. Xác định mức độ rủi ro (Safe, Warning, Critical).
2. Tóm tắt ngắn gọn các điểm cần lưu ý.
3. Liệt kê danh sách các vấn đề phát hiện được, mỗi vấn đề bao gồm: tiêu đề, mô tả chi tiết, trích dẫn điều luật tương ứng trong Bộ luật Dân sự 2015, và gợi ý sửa đổi.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          riskLevel: {
            type: Type.STRING,
            enum: ["Safe", "Warning", "Critical"],
            description: "Mức độ rủi ro của hợp đồng."
          },
          summary: {
            type: Type.STRING,
            description: "Tóm tắt ngắn gọn kết quả phân tích."
          },
          detectedIssues: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.INTEGER },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                legalReference: { type: Type.STRING },
                suggestion: { type: Type.STRING }
              },
              required: ["id", "title", "description", "legalReference", "suggestion"]
            }
          }
        },
        required: ["riskLevel", "summary", "detectedIssues"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as AuditResult;
  } catch (error) {
    console.error("Failed to parse AI response:", error);
    throw new Error("Không thể phân tích kết quả từ AI.");
  }
}
