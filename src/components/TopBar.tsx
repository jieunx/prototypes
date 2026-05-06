export default function TopBar() {
  return (
    <div className="h-12 w-full border-b border-google-border flex items-center justify-between px-4 bg-white shrink-0 shadow-sm z-50">
      <div className="flex items-center gap-4">
        <div className="w-4 h-3.5 flex flex-col justify-between cursor-pointer">
          <div className="w-full h-0.5 bg-gray-600 rounded"></div>
          <div className="w-full h-0.5 bg-gray-600 rounded"></div>
          <div className="w-full h-0.5 bg-gray-600 rounded"></div>
        </div>
        <div className="flex items-center gap-1 cursor-pointer">
          <img src="https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg" alt="Google" className="h-6" />
          <span className="text-google-text text-[18px] tracking-tight">Cloud</span>
        </div>
        <div className="border border-google-border rounded-[4px] px-3 py-1.5 text-sm flex items-center justify-between gap-6 ml-4 cursor-pointer hover:bg-gray-50 flex-1 min-w-[200px]">
          <span className="font-medium text-google-text text-[13px] tracking-wide">CN FE Playground</span>
          <span className="text-[10px] text-gray-500">▼</span>
        </div>
      </div>
      
      <div className="flex-1 max-w-[720px] px-4">
        <div className="w-full bg-gray-100 rounded-[4px] flex items-center px-4 py-1.5 border border-transparent focus-within:border-google-blue focus-within:bg-white focus-within:shadow-sm">
          <input type="text" placeholder="Search (/) for resources, docs, products, and more" className="bg-transparent outline-none w-full text-[15px] font-sans placeholder-gray-500" />
          <div className="border-l border-gray-300 pl-3 ml-2 text-google-blue text-sm font-medium flex items-center cursor-pointer">
            <span className="mr-1">⚲</span> Search
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5 text-gray-600">
        <div className="w-5 h-5 flex items-center justify-center cursor-pointer hover:text-black">
          <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M19 8h-1V6c0-3.31-2.69-6-6-6S6 2.69 6 6v2H5c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-7-6c2.21 0 4 1.79 4 4v2H8V6c0-2.21 1.79-4 4-4zm7 18H5V10h14v10z"></path></svg>
        </div>
        <div className="w-5 h-5 flex items-center justify-center cursor-pointer hover:text-black">
          <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"></path></svg>
        </div>
        <div className="w-5 h-5 flex items-center justify-center cursor-pointer hover:text-black">
          <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"></path></svg>
        </div>
        <div className="w-5 h-5 flex items-center justify-center cursor-pointer hover:text-black">
          <svg fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg>
        </div>
        <div className="w-8 h-8 rounded-full bg-orange-600 text-white flex items-center justify-center font-bold cursor-pointer text-sm">
          A
        </div>
      </div>
    </div>
  );
}
