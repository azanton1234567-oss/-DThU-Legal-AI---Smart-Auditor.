/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  ShieldQuestion, 
  FileText, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  Info,
  Scale,
  Gavel,
  Loader2,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { analyzeContract, AuditResult } from '@/src/lib/gemini';

export default function App() {
  const [contract, setContract] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalysis = async () => {
    if (!contract.trim()) {
      setError("Vui lòng dán nội dung hợp đồng để bắt đầu!");
      return;
    }
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await analyzeContract(contract);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Có lỗi xảy ra khi phân tích bằng AI. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'Safe': return <ShieldCheck className="w-5 h-5 text-green-600" />;
      case 'Warning': return <ShieldQuestion className="w-5 h-5 text-amber-600" />;
      case 'Critical': return <ShieldAlert className="w-5 h-5 text-red-600" />;
      default: return <Info className="w-5 h-5 text-blue-600" />;
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Safe': return 'bg-[#d1fae5] border-[#059669] text-[#059669]';
      case 'Warning': return 'bg-[#fef3c7] border-[#d97706] text-[#d97706]';
      case 'Critical': return 'bg-[#fee2e2] border-[#dc2626] text-[#dc2626]';
      default: return 'bg-blue-50 border-blue-200 text-blue-700';
    }
  };

  return (
    <div className="h-screen w-full bg-[#f1f5f9] text-[#1e293b] flex flex-col overflow-hidden font-sans">
      {/* Header */}
      <header className="bg-[#1e3a8a] text-white px-6 h-16 flex items-center justify-between shrink-0 shadow-md z-50">
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <h1 className="text-[18px] font-extrabold tracking-tight leading-none">DThU Legal AI - Smart Auditor</h1>
          <p className="text-[11px] opacity-80 mt-1">Hệ thống soát xét rủi ro hợp đồng dân sự • Trường Đại học Đồng Tháp</p>
        </motion.div>
        
        <div className="flex items-center gap-4">
          <Badge className="bg-white/20 hover:bg-white/30 text-white border-none text-[10px] font-bold uppercase py-1 px-2.5 rounded">
            Nhập môn AI & Công nghệ số
          </Badge>
        </div>
      </header>

      <main className="flex-grow p-4 grid grid-cols-[440px_1fr] gap-4 overflow-hidden">
        
        {/* Left Column: Input */}
        <motion.section 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg border border-[#cbd5e1] flex flex-col overflow-hidden shadow-sm"
        >
          <div className="px-4 py-3 border-b border-[#cbd5e1] bg-[#f8fafc] flex items-center justify-between">
            <h2 className="text-[13px] font-bold text-[#1e3a8a] uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Nội dung hợp đồng
            </h2>
            <span className="text-[10px] text-[#64748b]">Dữ liệu mẫu: Hợp đồng thuê nhà</span>
          </div>
          
          <div className="p-4 flex-grow flex flex-col gap-3 overflow-hidden">
            <Textarea
              className="flex-grow border-[#cbd5e1] rounded-md p-3 text-[13px] leading-relaxed resize-none bg-white text-[#334155] focus-visible:ring-2 focus-visible:ring-[#3b82f6] focus-visible:border-transparent overflow-y-auto"
              placeholder="Dán nội dung hợp đồng dân sự tại đây để AI bắt đầu phân tích..."
              value={contract}
              onChange={(e) => setContract(e.target.value)}
            />
            
            <Button
              onClick={handleAnalysis}
              disabled={loading}
              className="bg-[#1e3a8a] hover:bg-blue-900 text-white h-12 font-bold text-[13px] uppercase tracking-wide gap-2 shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>ĐANG PHÂN TÍCH...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  <span>BẮT ĐẦU SOÁT XÉT BẰNG AI</span>
                </>
              )}
            </Button>

            {contract && (
              <div className="space-y-2 shrink-0">
                <p className="text-[11px] font-bold text-[#64748b] uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5" />
                  Xem nhanh (Raw Preview - Scrollable)
                </p>
                <div className="box bg-white p-3 text-[12px] font-mono rounded border-[#cbd5e1] shadow-inner overflow-auto">
                  {contract}
                </div>
              </div>
            )}
            
            {error && (
              <div className="p-2 bg-red-50 border border-red-200 rounded text-red-700 text-[11px] font-bold flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                {error}
              </div>
            )}
          </div>
        </motion.section>

        {/* Right Column: Results */}
        <motion.section 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg border border-[#cbd5e1] flex flex-col overflow-hidden shadow-sm"
        >
          <div className="px-4 py-3 border-b border-[#cbd5e1] bg-[#f8fafc] flex items-center justify-between">
            <h2 className="text-[13px] font-bold text-[#1e3a8a] uppercase tracking-wider flex items-center gap-2">
              <Gavel className="w-4 h-4" />
              Kết quả phân tích pháp lý
            </h2>
            {result && (
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${
                result.riskLevel === 'Safe' ? 'bg-[#d1fae5] text-[#059669] border-[#a7f3d0]' : 
                result.riskLevel === 'Warning' ? 'bg-[#fef3c7] text-[#d97706] border-[#fde68a]' : 
                'bg-[#fee2e2] text-[#dc2626] border-[#fecaca]'
              }`}>
                {result.riskLevel === 'Safe' ? '✅ AN TOÀN (SAFE)' : 
                 result.riskLevel === 'Warning' ? '⚠️ CẦN LƯU Ý (WARNING)' : 
                 '🚨 RỦI RO CAO (CRITICAL)'}
              </div>
            )}
          </div>
          
          <div className="flex-grow overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              {!result && !loading ? (
                <motion.div 
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-grow flex flex-col items-center justify-center p-10 text-center space-y-3"
                >
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 border border-dashed border-slate-200">
                    <Search className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-slate-500 text-[13px] font-bold">Chưa có dữ liệu phân tích</h3>
                    <p className="text-slate-400 text-[11px] max-w-[240px] mx-auto">Vui lòng nhập nội dung hợp đồng và nhấn nút phân tích.</p>
                  </div>
                </motion.div>
              ) : loading ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-4 space-y-3"
                >
                  <div className="h-12 bg-slate-50 animate-pulse rounded border" />
                  <div className="space-y-3">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-24 bg-slate-50 animate-pulse rounded border" />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <div className="flex-grow flex flex-col overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#cbd5e1] flex items-center justify-between shrink-0">
                    <span className="text-[12px] font-bold">Tìm thấy {result.detectedIssues.length} rủi ro pháp lý tiềm ẩn</span>
                    <span className="text-[11px] text-[#64748b]">Cập nhật: Bộ luật Dân sự 2015</span>
                  </div>
                  
                  <ScrollArea className="flex-grow">
                    <div className="p-3 space-y-3">
                      {result.detectedIssues.map((issue, idx) => (
                        <motion.div 
                          key={issue.id}
                          initial={{ opacity: 0, x: 5 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="border border-[#cbd5e1] rounded-md overflow-hidden bg-white"
                        >
                          <div className={`px-3 py-2 border-b border-[#cbd5e1] flex justify-between items-center ${
                            result.riskLevel === 'Critical' ? 'bg-[#fdf2f2]' : 'bg-[#f8fafc]'
                          }`}>
                            <span className={`text-[13px] font-bold ${
                              result.riskLevel === 'Critical' ? 'text-[#dc2626]' : 'text-[#1e293b]'
                            }`}>
                              {idx + 1}. {issue.title}
                            </span>
                            <span className="text-[10px] font-bold text-[#64748b] uppercase">MỨC ĐỘ: {result.riskLevel === 'Critical' ? 'CAO' : result.riskLevel === 'Warning' ? 'TRUNG BÌNH' : 'THẤP'}</span>
                          </div>
                          
                          <div className="p-3 space-y-2">
                            <p className="text-[12px] leading-normal text-[#1e293b]">
                              {issue.description}
                            </p>
                            
                            <div className="bg-[#f1f5f9] border-l-4 border-[#1e3a8a] p-2 rounded-r">
                              <div className="text-[10px] font-bold text-[#1e3a8a] uppercase mb-0.5">Căn cứ pháp lý:</div>
                              <p className="text-[11px] text-[#1e293b] leading-tight">{issue.legalReference}</p>
                            </div>
                            
                            <div className="bg-[#d1fae5] text-[#059669] p-2 rounded border border-dashed border-[#059669]">
                              <div className="text-[10px] font-bold uppercase mb-0.5">Gợi ý sửa đổi:</div>
                              <p className="text-[11px] italic leading-tight">"{issue.suggestion}"</p>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </ScrollArea>
                </div>
              )}
            </AnimatePresence>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="h-10 bg-white border-t border-[#cbd5e1] flex items-center justify-center shrink-0">
        <p className="text-[11px] text-[#64748b]">
          © 2024 DThU LegalTech Team • Phân hệ AI trong Luật học • Bộ luật Dân sự 2015
        </p>
      </footer>
    </div>
  );
}
