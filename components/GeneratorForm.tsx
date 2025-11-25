import React, { useState } from 'react';
import { Plus, Terminal } from 'lucide-react';
import { LispTool } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface GeneratorFormProps {
  onAdd: (tool: LispTool) => void;
}

const GeneratorForm: React.FC<GeneratorFormProps> = ({ onAdd }) => {
  const [commandName, setCommandName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commandName.trim() || !description.trim()) return;

    // Clean command name (remove spaces, special chars)
    const cleanCmd = commandName.replace(/[^a-zA-Z0-9_-]/g, '');

    const newTool: LispTool = {
      id: uuidv4(),
      commandName: cleanCmd,
      description: description,
      code: '',
      status: 'draft',
    };

    onAdd(newTool);
    setCommandName('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-cad-panel p-6 rounded-xl border border-dashed border-gray-600 mb-8">
      <h2 className="text-lg font-semibold mb-4 text-white flex items-center gap-2">
        <Plus size={20} className="text-cad-accent" />
        Thêm lệnh mới (Add New Command)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-400 mb-1">Tên lệnh tắt (Command)</label>
          <div className="relative">
             <span className="absolute left-3 top-2.5 text-gray-500 font-mono">C:</span>
             <input
              type="text"
              value={commandName}
              onChange={(e) => setCommandName(e.target.value)}
              placeholder="TD"
              className="w-full bg-[#1e1e1e] border border-gray-700 rounded p-2 pl-8 text-white focus:outline-none focus:border-cad-accent font-mono"
              required
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">VD: TinhDienTich, NoiLine...</p>
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-400 mb-1">Mô tả chức năng (Prompt)</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tính tổng diện tích các hình kín được chọn và ghi ra text..."
              className="w-full bg-[#1e1e1e] border border-gray-700 rounded p-2 text-white focus:outline-none focus:border-cad-accent"
              required
            />
            <button
              type="submit"
              className="bg-cad-accent hover:bg-blue-600 text-white px-6 py-2 rounded font-medium transition-colors flex items-center gap-2"
            >
              <Terminal size={18} />
              Thêm
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">Mô tả càng chi tiết, AI viết code càng chính xác.</p>
        </div>
      </div>
    </form>
  );
};

export default GeneratorForm;
