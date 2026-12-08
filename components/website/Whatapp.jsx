

"use client"

const groups = [
  {
    time: "12AM-3AM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Start the day in God’s presence.",
    link: "https://chat.whatsapp.com/FpLoBU5RhtR7SZwokGGVao?s=sh&p=a&mlu=0",
  },
  {
    time: "3AM-6AM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Commit the day’s work to the Lord.",
    link: "https://chat.whatsapp.com/L3v1sAIo5b1Ec5FTmqm26g?s=sh&p=a&mlu=0",
  },
  {
    time: "6AM-9AM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Pause at midday to pray and give thanks.",
    link: "https://chat.whatsapp.com/LbgEeNc9zEZIR2TRE41CH2?s=sh&p=a&mlu=0",
  },
  {
    time: "9AM-12PM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Thank God for the day and pray for family.",
    link: "https://chat.whatsapp.com/GqaMxGxx0JwL8Tt89AX9Ol?s=sh&p=a&mlu=0",
  },
  {
    time: "12PM-3PM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Thank God for the day and pray for family.",
    link: "https://chat.whatsapp.com/HF9iQlKaCnCEDhWnIKY6D6?s=sh&p=a&mlu=0",
  },
   {
    time: "3PM-6PM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Thank God for the day and pray for family.",
    link: "https://chat.whatsapp.com/KmMe4Yx12CzFdQAui2xTCU?s=sh&p=a&mlu=0",
  },
   {
    time: "6PM-9PM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Thank God for the day and pray for family.",
    link: "https://chat.whatsapp.com/DvwL0R9Cxwe1FHTlHK9wNl?s=sh&p=a&mlu=0",
  },
 {
    time: "9PM-12AM",
    name: "247 PRAYER WATCH LFC 1",
    description: "Thank God for the day and pray for family.",
    link: "https://chat.whatsapp.com/FCnpqn5zz5IJmeeo1rFmar?s=sh&p=a&mlu=0",
  },
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[18px] w-[18px] fill-current">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c0-.1-.2-.2-.5-.3z" />
    </svg>
  );
}

export default function  Whatapp() {
  return (
    <section  className="mx-auto max-w-6xl px-5 py-12 text-black">
      <h2 className="mb-2 text-center  text-[30px] font-semibold text-[#121212]">
        Join a prayer group
      </h2>
      <p className="mx-auto mb-9 max-w-xl text-center text-[16px] leading-relaxed text-black">
        Pick the prayer time that suits you and join that group on WhatsApp.
        You’ll receive prayer points and pray together with other members at
        that hour.
      </p>

<div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
    <div className="overflow-hidden flex flex-col rounded-[10px]">
<img src="/oyin.jpg" alt="whatsapp" width={580} height={550} className="h-auto w-full object-cover transition duration-500 hover:scale-105"/>
<img src="/pray.jpg" alt="whatsapp" width={580} height={550} className="h-auto w-full object-cover transition duration-500 hover:scale-105"/>
    </div>
      <ul className="w-full border-t border-slate-200">
        {groups.map((group) => (
          <li
            key={group.link}
            className="grid items-center gap-3 border-b border-slate-200 px-2 py-4 sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:gap-4"
          >
            <span className=" text-xl">
              {group.time}
            </span>
            <div className="flex-1">
              <p className="font-semibold">{group.name}</p>
              <p className="text-sm text-slate-500">{group.description}</p>
            </div>
            <a
              href={group.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Join the ${group.time} ${group.name} WhatsApp group`}
              className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-green-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800 sm:w-auto"
            >
              <WhatsAppIcon />
              Join group
            </a>
          </li>
        ))}
      </ul>
</div>
 <p className="text-end text-[16px] text-slate-500">
        All times are West Africa Time (WAT). Tapping “Join group” opens WhatsApp.
      </p>
    </section>
  );
}