import { useNavigate } from 'react-router-dom';

export default function Scorecard() {
  const navigate = useNavigate();

  const cards = [
    { title: "Multicast Domains", value: "24 of 26", text: "domains active", link: "Manage Domains", path: "/" },
    { title: "Producers", value: "12 of 13", text: "associations active", link: "Manage Producers", path: "/producers" },
    { title: "Consumers", value: "28 of 31", text: "associations active", link: "Manage Consumers", path: "/consumers" },
    { title: "Network health", value: "99.9%", text: "successful packet delivery", link: "View Traffic Logs", path: "/" },
  ];

  return (
    <div className="flex gap-4 w-full h-[100px] mt-4 mb-2 select-none">
      {cards.map((card, i) => (
        <div key={i} className="flex-1 bg-white border border-google-border rounded-[4px] p-[16px] flex flex-col justify-between hover:shadow-sm transition-shadow">
          <div className="text-[13px] font-medium text-google-text tracking-wide">{card.title}</div>
          <div className="flex flex-col gap-0.5 mt-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[18px] text-google-text">{card.value}</span>
              <span className="text-[13px] text-google-text-secondary">{card.text}</span>
            </div>
            <div 
              onClick={() => card.path && navigate(card.path)}
              className="text-[13px] text-google-blue font-medium hover:underline cursor-pointer w-fit mt-1"
            >
              {card.link}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
