import { Link } from 'react-router-dom';

export default function ActionBar({ 
  title = "Cloud Multicast", 
  hideActions = false 
}: { 
  title?: string;
  hideActions?: boolean;
}) {
  return (
    <div className="flex items-center px-6 h-[49px] border-b border-google-border shrink-0 bg-white sticky top-0 z-10 w-full shadow-[0_1px_2px_0_rgba(60,64,67,0.1)]">
      <div className="flex items-center justify-between gap-8 w-full max-w-[1400px]">
        <div className="flex items-center gap-6">
          {hideActions && (
            <Link to="/" className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-google-text-secondary transition-colors text-[18px] pb-0.5" title="Back">
              ←
            </Link>
          )}
          <div className="text-[18px] font-normal tracking-wide text-[#202124] cursor-default">{title}</div>
          
          {!hideActions && (
            <Link to="/setup" className="text-google-blue font-medium hover:bg-blue-50 px-2 py-1 rounded transition-colors flex items-center gap-2 group ml-2">
              <div className="w-4 h-4 bg-google-blue text-white rounded-[2px] flex items-center justify-center text-[16px] leading-[0] font-bold pb-0.5 shadow-sm">
                +
              </div>
              <span className="text-[13px]">Setup Cloud Multicast</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
