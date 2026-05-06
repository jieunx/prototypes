import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function SideNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(!location.pathname.includes('/setup'));

  useEffect(() => {
    if (location.pathname.includes('/setup')) {
      setIsExpanded(false);
    } else {
      setIsExpanded(true);
    }
  }, [location.pathname]);

  const navItems: any[] = [
    { label: "Load balancing" },
    { label: "Cloud DNS" },
    { label: "Cloud CDN" },
    { label: "Cloud NAT" },
    { label: "Cloud Service Mesh" },
    { label: "Service Directory" },
    { label: "Cloud Domains" },
    { label: "Private Service Connect" },
    { label: "SSL policies" },
    { label: "Service Extensions" },
    { 
      label: "Cloud Multicast",
      active: location.pathname === '/' || location.pathname.includes('/setup') || location.pathname.includes('/domains') || location.pathname.includes('/domain-activations'),
      path: "/"
    },
  ];

  return (
    <div className={`h-full border-r border-google-border bg-white flex flex-col shrink-0 transition-all duration-300 ease-in-out ${isExpanded ? 'w-64' : 'w-16'} overflow-hidden shadow-sm z-40 relative group/nav`}>
      <div className="h-[49px] border-b border-google-border flex items-center px-4 gap-3 shrink-0">
        <div className={`w-5 h-5 shrink-0 flex items-center justify-center cursor-pointer ${!isExpanded && 'mx-auto'}`}>
          <svg className="w-4 h-4 text-gray-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z"></path></svg>
        </div>
        <div className={`font-medium tracking-wide text-google-text text-[15px] whitespace-nowrap overflow-hidden transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 w-0'}`}>
          Network Services
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {navItems.map((item, idx) => (
          <div key={idx}>
            <div 
              onClick={() => item.path && navigate(item.path)}
              className={`h-11 flex items-center px-4 cursor-pointer relative hover:bg-[#f1f3f4] transition-colors duration-200 group ${item.active && !item.children ? 'bg-[#e8f0fe] text-blue-700' : 'text-[#3c4043]'}`}
            >
              {item.active && !item.children && <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-google-blue rounded-r" />}
              <div className={`w-5 h-5 shrink-0 flex items-center justify-center transition-colors duration-200 ${(item.active && !item.children) ? 'text-blue-600' : 'text-gray-500'}`}>
                 <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 100-16 8 8 0 000 16z"></path></svg>
              </div>
              <div className={`ml-4 text-[13px] font-medium whitespace-nowrap transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'opacity-0 w-0 ml-0 group-hover/nav:opacity-100 group-hover/nav:w-auto overflow-hidden'}`}>
                {item.label}
              </div>
              </div>
          </div>
        ))}
      </div>

      <div className="h-12 border-t border-google-border flex items-center justify-start px-4 mt-auto">
        <button onClick={() => setIsExpanded(!isExpanded)} className="w-6 h-6 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors duration-200" title={isExpanded ? "Collapse panel" : "Expand panel"}>
          {isExpanded ? '◂|' : '|▸'}
        </button>
      </div>
    </div>
  );
}
