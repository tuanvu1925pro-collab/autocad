import React, { useState } from 'react';
import { LispTool } from '../types';
import { Download, Package, FileCode } from 'lucide-react';
import { SETUP_LISP_TEMPLATE, MAIN_LISP_HEADER } from '../constants';

interface ExportSectionProps {
  tools: LispTool[];
}

const ExportSection: React.FC<ExportSectionProps> = ({ tools }) => {
  const [packageName, setPackageName] = useState('MyCadTools');

  // Filter only ready tools
  const readyTools = tools.filter(t => t.status === 'ready' && t.code.trim().length > 0);

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadAll = () => {
    if (readyTools.length === 0) return;

    // 1. Combine all LISP code into one file
    const combinedCode = [
      MAIN_LISP_HEADER,
      ...readyTools.map(t => `\n;;; Command: ${t.commandName}\n;;; ${t.description}\n${t.code}\n(princ "\\nLoaded C:${t.commandName}")`)
    ].join('\n\n') + '\n\n(princ "\\n---------------------------------------------")\n(princ "\\nBộ công cụ đã tải thành công!")\n(princ)';

    const mainFileName = `${packageName}.lsp`;
    handleDownload(mainFileName, combinedCode);

    // 2. Generate Setup file
    const safeName = packageName.replace(/[^a-zA-Z0-9]/g, '');
    const setupCode = SETUP_LISP_TEMPLATE
      .replace(/{{PACKAGE_NAME}}/g, packageName)
      .replace(/{{SAFE_PACKAGE_NAME}}/g, safeName)
      .replace(/{{MAIN_LISP_FILE}}/g, mainFileName);

    handleDownload('setup.lsp', setupCode);
  };

  if (tools.length === 0) return null;

  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mt-8">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <Package className="text-green-400" />
            Đóng gói & Cài đặt (Package & Install)
          </h2>
          <p className="text-gray-400 text-sm mb-4">
            Tải về 2 file <code>.lsp</code> bên dưới.
            Lưu chúng vào cùng một thư mục vĩnh viễn trên máy tính.
          </p>
          
          <div className="flex flex-col gap-2 bg-black/30 p-4 rounded-lg border border-gray-700/50">
             <h4 className="text-white font-semibold text-sm">Hướng dẫn cài đặt (Installation Guide):</h4>
             <ol className="list-decimal list-inside text-sm text-gray-300 space-y-1">
               <li>Lưu file <code>{packageName}.lsp</code> và <code>setup.lsp</code> vào một thư mục (Ví dụ: <code>D:\Lisp\</code>)</li>
               <li>Mở AutoCAD.</li>
               <li>Kéo thả file <code>setup.lsp</code> từ thư mục vào màn hình vẽ AutoCAD.</li>
               <li>Xác nhận các hộp thoại bảo mật (nếu có).</li>
               <li>Xong! Lần sau mở CAD, tool sẽ tự động load.</li>
             </ol>
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full md:w-auto">
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">Tên bộ Tool</label>
            <input
              type="text"
              value={packageName}
              onChange={(e) => setPackageName(e.target.value)}
              className="bg-[#1e1e1e] border border-gray-600 rounded px-3 py-2 text-white w-full"
            />
          </div>

          <button
            onClick={downloadAll}
            disabled={readyTools.length === 0}
            className={`
              flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold text-white shadow-lg transition-all
              ${readyTools.length > 0 
                ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-500 hover:to-green-600 cursor-pointer transform hover:-translate-y-0.5' 
                : 'bg-gray-600 cursor-not-allowed opacity-50'}
            `}
          >
            <Download size={20} />
            Tải Bộ Cài Đặt ({readyTools.length} lệnh)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExportSection;
