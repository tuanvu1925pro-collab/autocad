import React, { useState } from 'react';
import { LispTool } from '../types';
import { Trash2, Edit2, Play, CheckCircle, AlertCircle, Loader2, Save } from 'lucide-react';
import { generateLispCode } from '../services/geminiService';

interface ToolCardProps {
  tool: LispTool;
  onUpdate: (id: string, updates: Partial<LispTool>) => void;
  onDelete: (id: string) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCode, setEditedCode] = useState(tool.code);

  const handleGenerate = async () => {
    onUpdate(tool.id, { status: 'generating' });
    try {
      const result = await generateLispCode(tool.commandName, tool.description);
      onUpdate(tool.id, { code: result.code, status: 'ready' });
      setEditedCode(result.code);
    } catch (error) {
      console.error(error);
      onUpdate(tool.id, { status: 'error' });
    }
  };

  const handleSaveCode = () => {
    onUpdate(tool.id, { code: editedCode });
    setIsEditing(false);
  };

  return (
    <div className="bg-cad-panel border border-gray-700 rounded-lg p-4 mb-4 shadow-md transition-all hover:border-cad-accent/50">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="text-xl font-bold text-cad-accent font-mono flex items-center gap-2">
            C:{tool.commandName.toUpperCase()}
            {tool.status === 'ready' && <CheckCircle size={16} className="text-green-500" />}
            {tool.status === 'error' && <AlertCircle size={16} className="text-red-500" />}
          </h3>
          <p className="text-gray-400 text-sm mt-1">{tool.description}</p>
        </div>
        <div className="flex gap-2">
          {tool.status === 'draft' || tool.status === 'error' ? (
             <button
             onClick={handleGenerate}
             disabled={tool.status === 'generating'}
             className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors flex items-center gap-1"
             title="Tạo Code AI"
           >
             {tool.status === 'generating' ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
             <span className="text-xs font-semibold">TẠO CODE</span>
           </button>
          ) : (
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="p-2 bg-gray-700 hover:bg-gray-600 text-gray-200 rounded transition-colors"
              title="Chỉnh sửa Code"
            >
              <Edit2 size={16} />
            </button>
          )}
         
          <button
            onClick={() => onDelete(tool.id)}
            className="p-2 bg-gray-700 hover:bg-red-900/50 text-red-400 rounded transition-colors"
            title="Xóa"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {(tool.status === 'ready' || tool.status === 'generating' || isEditing) && (
        <div className="mt-4 bg-[#1e1e1e] rounded overflow-hidden border border-gray-800">
          <div className="bg-[#2d2d2d] px-3 py-1 text-xs text-gray-500 flex justify-between items-center">
            <span>AutoLISP Preview</span>
            {isEditing && (
               <button onClick={handleSaveCode} className="text-green-400 hover:text-green-300 flex items-center gap-1">
                 <Save size={12} /> Lưu thay đổi
               </button>
            )}
          </div>
          {tool.status === 'generating' ? (
            <div className="p-8 flex flex-col items-center justify-center text-gray-500 gap-3">
              <Loader2 size={32} className="animate-spin text-cad-accent" />
              <p>AI đang viết mã LISP cho bạn...</p>
            </div>
          ) : (
            isEditing ? (
              <textarea
                value={editedCode}
                onChange={(e) => setEditedCode(e.target.value)}
                className="w-full h-64 p-3 bg-transparent text-cad-cmd font-mono text-sm resize-y focus:outline-none focus:ring-1 focus:ring-cad-accent border-none"
                spellCheck={false}
              />
            ) : (
              <pre className="p-3 text-cad-cmd font-mono text-sm overflow-x-auto code-scroll max-h-64 whitespace-pre-wrap">
                {tool.code}
              </pre>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default ToolCard;
