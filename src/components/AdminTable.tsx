interface AdminTableProps {
  title: string;
  actionText: string;
  actionClick?: () => void;
  columns: string[];
  data: any[][];
}

export default function AdminTable({ title, actionText, actionClick, columns, data }: AdminTableProps) {
  return (
    <div className="flex flex-col mb-10 w-full">
      <div className="flex items-center gap-4 mb-3">
        <h3 className="text-[18px] text-google-text tracking-wide">{title}</h3>
        <button onClick={actionClick} className="text-[13px] font-medium text-google-blue hover:underline cursor-pointer">{actionText}</button>
      </div>
      
      <div className="flex flex-col border border-google-border bg-white rounded-[2px] w-full">
        {/* Filter Bar */}
        <div className="flex items-center px-4 py-[10px] border-b border-google-border text-[13px] text-google-text gap-3">
          <div className="flex items-center gap-2 cursor-pointer">
            <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24"><path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"></path></svg>
            <span className="font-medium">Filter</span>
          </div>
          <input type="text" placeholder="Filter table" className="flex-1 outline-none text-google-text-secondary placeholder-gray-400" />
          <div className="flex items-center gap-4 text-google-text-secondary">
            <span className="cursor-pointer font-bold text-lg hover:text-black">×</span>
            <span className="cursor-pointer hover:text-black">❓</span>
            <span className="cursor-pointer hover:text-black">▤</span>
          </div>
        </div>

        {/* Table layout */}
        <div className="w-full overflow-x-auto">
          <table className="w-full text-left text-[13px] whitespace-nowrap">
            <thead className="bg-[#f8f9fa] border-b border-google-border font-medium text-google-text">
              <tr>
                <th className="px-4 py-2 w-8 border-r border-[#e8eaed]">
                  <input type="checkbox" className="w-[14px] h-[14px] rounded-[2px] border-gray-400 accent-google-blue" />
                </th>
                {columns.map((col, i) => (
                  <th key={i} className={`px-4 py-2 ${i < columns.length - 1 ? 'border-r border-[#e8eaed]' : ''} hover:bg-gray-100 cursor-pointer`}>
                    <div className="flex items-center gap-1">
                      {col} {i === 0 && <span className="text-[10px]">↑</span>}
                    </div>
                  </th>
                ))}
                <th className="px-4 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 2} className="px-6 py-12 text-center bg-white border-b border-google-border">
                    <div className="flex flex-col items-center justify-center space-y-4">
                      <div className="text-google-text-secondary text-[15px]">No data to display</div>
                      {actionText && actionClick && (
                        <button
                          onClick={actionClick}
                          className="bg-google-blue text-white px-4 py-1.5 rounded-[2px] text-[13px] font-medium hover:bg-blue-600 transition-colors shadow-sm"
                        >
                          {actionText.includes('Setup') ? 'Setup Cloud Multicast' : actionText}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((row, i) => (
                  <tr key={i} className="border-b last:border-0 border-google-border hover:bg-[#f1f3f4] transition-colors group">
                    <td className="px-4 py-1.5 border-r border-[#e8eaed]">
                      <input type="checkbox" className="w-[14px] h-[14px] rounded-[2px] border-gray-400 accent-google-blue" />
                    </td>
                    {row.map((cell, j) => (
                      <td key={j} className={`px-4 py-1.5 ${j < row.length - 1 ? 'border-r border-[#e8eaed]' : ''} ${j === 0 ? 'text-google-blue hover:underline cursor-pointer' : 'text-google-text'}`}>
                        {cell}
                      </td>
                    ))}
                    <td className="px-4 py-1.5 text-center cursor-pointer text-gray-500 hover:text-black">⋮</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-google-border text-[12px] text-google-text-secondary flex justify-end items-center gap-6">
          <span>Rows per page: <select className="bg-transparent border-0 font-medium ml-1 cursor-pointer"><option>20 ▼</option></select></span>
          <span>1–10 of {Math.max(10, data.length)}</span>
          <div className="flex gap-4 cursor-pointer text-gray-400">
            <span className="hover:text-black">|&lt;</span>
            <span className="hover:text-black">&lt;</span>
            <span className="hover:text-black">&gt;</span>
            <span className="hover:text-black">&gt;|</span>
          </div>
        </div>
      </div>
    </div>
  );
}
