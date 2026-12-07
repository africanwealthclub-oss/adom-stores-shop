// Homepage as React + Tailwind CSS v4. Theme: variable.export {format: "tailwind"}.
export function Homepage() {
  return (
    <div className="relative w-full flex flex-col items-start bg-[#FFFFFF]">
      <div className="self-stretch w-full flex flex-row py-2 px-4 justify-center items-start bg-[#0E3B22]">
        <p className="flex-1 w-full text-[#FAF7F2] font-['Manrope'] text-[13px] font-semibold text-center">Free delivery in Accra on orders over GH₵500 · New: The Ankara Edit · Pay on delivery</p>
      </div>
      <div className="self-stretch w-full flex flex-row gap-6 py-[14px] px-8 items-center bg-[#FFFFFF]">
        <div className="w-10 h-10 rounded-[10px] bg-[#1B5E3B]"></div>
        <p className="text-[#1C1A17] font-['Syne'] text-[24px] font-extrabold">Adom.</p>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">New In</p>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">Women</p>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">Men</p>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">Collections</p>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">Fabrics</p>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">Sale</p>
        <div className="flex-1 w-full flex flex-row py-[10px] px-4 items-start rounded-full bg-[#FAF7F2]">
          <p className="flex-1 w-full text-[#5F594F] font-['Manrope'] text-[14px] font-normal">Search dresses, Kente, smocks…</p>
        </div>
        <p className="text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold">Account</p>
        <div className="flex flex-row py-[10px] px-[18px] items-start rounded-full bg-[#1B5E3B]">
          <p className="text-[#FFFFFF] font-['Manrope'] text-[15px] font-bold">Bag · 2</p>
        </div>
      </div>
      <div className="self-stretch w-full h-[560px] bg-[#082A17] relative">
        <div className="absolute left-0 -top-50 w-full h-[2160px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
        <div className="absolute left-0 top-0 w-full h-[560px] opacity-55 bg-[#082A17]"></div>
        <div className="absolute left-16 top-[110px] w-full max-w-[560px] flex flex-col gap-[14px] items-start">
          <p className="self-stretch w-full max-w-[560px] text-[#C9A227] font-['Manrope'] text-[13px] font-extrabold tracking-[0.08em]">ACCRA · MADE IN AFRICA</p>
          <p className="self-stretch w-full max-w-[560px] text-[#FFFFFF] font-['Syne'] text-[64px] font-extrabold leading-[1.05]">Wear Africa.<br />Made in Accra.</p>
          <p className="self-stretch w-full max-w-[560px] text-[#E7DFD3] font-['Manrope'] text-[17px] font-normal leading-[1.5]">Ankara dresses, handwoven Kente and northern smocks — made by Ghanaian creators, priced in cedis, delivered today.</p>
          <div className="flex flex-row py-[14px] px-7 items-start rounded-[10px] bg-[#1B5E3B]">
            <p className="text-[#FFFFFF] font-['Manrope'] text-[16px] font-bold">Shop Now</p>
          </div>
          <p className="self-stretch w-full max-w-[560px] text-[#FFFFFF] font-['Manrope'] text-[12px] font-bold tracking-[0.06em]">AFRIKREA   ·   GHANA FASHION WEEK   ·   ACCRA STYLE GUIDE   ·   THE ANKARA EDIT   ·   MADE IN GHANA</p>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-col gap-4 pt-12 pr-8 pb-2 pl-8 items-start bg-[#FFFFFF]">
        <p className="self-stretch w-full max-w-[1376px] text-[#1C1A17] font-['Syne'] text-[28px] font-bold">Shop by collection</p>
        <div className="self-stretch w-full max-w-[1376px] flex flex-row gap-3 items-start bg-[#FFFFFF]">
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Ankara dresses</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Kente</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Smocks</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Fabrics</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Headwraps</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Men's wear</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-45 h-[150px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[162.29px] text-[#1C1A17] font-['Manrope'] text-[14px] font-bold">Accessories</p>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-col gap-4 pt-10 pr-8 pb-2 pl-8 items-start bg-[#FFFFFF]">
        <p className="self-stretch w-full max-w-[1376px] text-[#1C1A17] font-['Syne'] text-[28px] font-bold">Trending now</p>
        <div className="self-stretch w-full max-w-[1376px] flex flex-row gap-4 items-start bg-[#FFFFFF]">
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Ankara Midi Dress</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Ama Serwaa</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵280</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Kente Cloth — 6 Yards</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Bonwire Weavers</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵650</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Leather Tote Bag</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Abena Osei Leatherworks</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵320</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Men's African Print Shirt</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Kofi Mensah</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵180</p>
          </div>
        </div>
        <div className="self-stretch w-full max-w-[1376px] flex flex-row gap-4 items-start bg-[#FFFFFF]">
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Beaded Necklace Set</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Krobo Bead Makers</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵95</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Smock (Fugu)</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Alhassan Idrisu</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵450</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Ankara Wrap Dress — Red/Gold</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Ama Serwaa</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵295</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-[6px] items-start rounded-[16px] bg-[#FFFFFF]">
            <div className="w-80 h-85 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[332px] text-[#1C1A17] font-['Manrope'] text-[16px] font-bold leading-[1.3]">Men's Agbada — Green Cotton</p>
            <p className="self-stretch w-full max-w-[332px] text-[#5F594F] font-['Manrope'] text-[13px] font-normal">by Kwame Boateng</p>
            <p className="self-stretch w-full max-w-[332px] text-[#1B5E3B] font-['Manrope'] text-[17px] font-extrabold">GH₵520</p>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-row gap-12 py-14 px-16 items-center bg-[#FAF7F2]">
        <div className="w-[620px] h-[460px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
        <div className="w-full max-w-[560px] flex flex-col gap-3 items-start">
          <p className="self-stretch w-full max-w-[560px] text-[#1B5E3B] font-['Manrope'] text-[13px] font-extrabold leading-[1.4] tracking-[0.07em]">MEET THE AFRICAN CREATORS BEHIND EVERY PIECE</p>
          <p className="self-stretch w-full max-w-[560px] text-[#1C1A17] font-['Syne'] text-[34px] font-bold leading-[1.15]">Made in Africa, by the people who wear it.</p>
          <p className="self-stretch w-full max-w-[560px] text-[#5F594F] font-['Manrope'] text-[16px] font-normal leading-[1.55]">Every piece is made by a Ghanaian creator — weavers in Bonwire, tailors in Osu, bead makers in Krobo. When you buy, the creator is named on the piece and paid fairly.</p>
          <p className="self-stretch w-full max-w-[560px] text-[#1C1A17] font-['Manrope'] text-[15px] font-normal leading-[1.7]">✓ 20 creators — named on every product page<br />✓ Handwoven Kente from Bonwire, woven to order<br />✓ Made in Accra — dresses cut and sewn in Osu</p>
        </div>
      </div>
      <div className="self-stretch w-full h-[420px] bg-[#082A17] relative">
        <div className="absolute left-0 top-[-450px] w-full h-[2160px] [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
        <div className="absolute left-0 top-0 w-full h-[420px] opacity-50 bg-[#082A17]"></div>
        <div className="absolute left-16 top-30 w-full max-w-[520px] flex flex-col gap-[10px] items-start">
          <p className="self-stretch w-full max-w-[520px] text-[#C9A227] font-['Manrope'] text-[13px] font-extrabold tracking-[0.08em]">THE ANKARA EDIT</p>
          <p className="self-stretch w-full max-w-[520px] text-[#FFFFFF] font-['Syne'] text-[40px] font-bold">Bold prints, easy fits.</p>
          <p className="self-stretch w-full max-w-[520px] text-[#E7DFD3] font-['Manrope'] text-[16px] font-normal">Shop the look for weddings, church and Fridays.</p>
          <div className="flex flex-row py-[14px] px-7 items-start rounded-[10px] bg-[#FFFFFF]">
            <p className="text-[#0E3B22] font-['Manrope'] text-[16px] font-bold">Shop the Look</p>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-row gap-6 py-7 px-8 items-start bg-[#FFFFFF]">
        <p className="flex-1 w-full text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold leading-[1.4]">★ 4.8 — customer reviews</p>
        <p className="flex-1 w-full text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold leading-[1.4]">Buyer protection on every order</p>
        <p className="flex-1 w-full text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold leading-[1.4]">Worldwide delivery from Accra</p>
        <p className="flex-1 w-full text-[#1C1A17] font-['Manrope'] text-[15px] font-semibold leading-[1.4]">Easy returns — 3 days, unused items</p>
      </div>
      <div className="self-stretch w-full flex flex-col gap-4 pt-6 pr-8 pb-2 pl-8 items-start bg-[#FFFFFF]">
        <p className="self-stretch w-full max-w-[1376px] text-[#1C1A17] font-['Syne'] text-[28px] font-bold">What customers say</p>
        <div className="self-stretch w-full max-w-[1376px] flex flex-row gap-4 items-start bg-[#FFFFFF]">
          <div className="flex-1 w-full flex flex-col gap-2 p-5 items-start rounded-[16px] bg-[#FAF7F2]">
            <p className="self-stretch w-full max-w-[292px] text-[#1C1A17] font-['Manrope'] text-[15px] font-normal leading-[1.5]">“The dress fits exactly like the photo. Wore it to a wedding in Kumasi.”</p>
            <p className="self-stretch w-full max-w-[292px] text-[#1B5E3B] font-['Manrope'] text-[13px] font-bold">★★★★★  Akosua M.</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-2 p-5 items-start rounded-[16px] bg-[#FAF7F2]">
            <p className="self-stretch w-full max-w-[292px] text-[#1C1A17] font-['Manrope'] text-[15px] font-normal leading-[1.5]">“Real handwoven Kente, you can feel the difference.”</p>
            <p className="self-stretch w-full max-w-[292px] text-[#1B5E3B] font-['Manrope'] text-[13px] font-bold">★★★★★  Kwabena O.</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-2 p-5 items-start rounded-[16px] bg-[#FAF7F2]">
            <p className="self-stretch w-full max-w-[292px] text-[#1C1A17] font-['Manrope'] text-[15px] font-normal leading-[1.5]">“My Friday shirt now. Breathable, and the print has not faded.”</p>
            <p className="self-stretch w-full max-w-[292px] text-[#1B5E3B] font-['Manrope'] text-[13px] font-bold">★★★★★  Yaw D.</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-2 p-5 items-start rounded-[16px] bg-[#FAF7F2]">
            <p className="self-stretch w-full max-w-[292px] text-[#1C1A17] font-['Manrope'] text-[15px] font-normal leading-[1.5]">“Good leather, fits my laptop and lunch.”</p>
            <p className="self-stretch w-full max-w-[292px] text-[#1B5E3B] font-['Manrope'] text-[13px] font-bold">★★★★★  Adwoa S.</p>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-col gap-4 pt-6 pr-8 pb-2 pl-8 items-start bg-[#FFFFFF]">
        <p className="self-stretch w-full max-w-[1376px] text-[#1C1A17] font-['Syne'] text-[28px] font-bold">Shop the Gram</p>
        <div className="self-stretch w-full max-w-[1376px] flex flex-row gap-4 items-start bg-[#FFFFFF]">
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-80 h-80 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[308px] text-[#1C1A17] font-['Manrope'] text-[13px] font-bold">Ankara Midi Dress · GH₵280</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-80 h-80 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[308px] text-[#1C1A17] font-['Manrope'] text-[13px] font-bold">Smock (Fugu) · GH₵450</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-80 h-80 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[308px] text-[#1C1A17] font-['Manrope'] text-[13px] font-bold">Ankara Maxi Gown · GH₵340</p>
          </div>
          <div className="flex-1 w-full flex flex-col pr-3 pb-3 pl-3 items-start rounded-[16px] bg-[#FAF7F2]">
            <div className="w-80 h-80 [background-size:cover] /* hero photo: Pexels 10698019, set as <img> in the build, not a CSS background */"></div>
            <p className="self-stretch w-full max-w-[308px] text-[#1C1A17] font-['Manrope'] text-[13px] font-bold">Men's Agbada · GH₵520</p>
          </div>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-col gap-[10px] py-14 px-8 items-center bg-[#0E3B22]">
        <p className="self-stretch w-full max-w-[1376px] text-[#FFFFFF] font-['Syne'] text-[30px] font-bold text-center">Get 10% off your first order</p>
        <p className="self-stretch w-full max-w-[1376px] text-[#E7DFD3] font-['Manrope'] text-[15px] font-normal text-center">Join the list for new drops and restocks. No spam, one email a week.</p>
        <div className="w-full max-w-[420px] flex flex-row py-3 px-5 items-start rounded-full bg-[#FFFFFF]">
          <p className="flex-1 w-full text-[#5F594F] font-['Manrope'] text-[15px] font-normal">Your email address</p>
        </div>
      </div>
      <div className="self-stretch w-full flex flex-col gap-6 pt-12 pr-8 pb-6 pl-8 items-start bg-[#0E3B22]">
        <div className="self-stretch w-full max-w-[1376px] flex flex-row gap-8 items-start">
          <div className="flex-1 w-full flex flex-col gap-2 items-start">
            <p className="self-stretch w-full max-w-[320px] text-[#FFFFFF] font-['Manrope'] text-[13px] font-extrabold tracking-[0.06em]">SHOP</p>
            <p className="self-stretch w-full max-w-[320px] text-[#E7DFD3] font-['Manrope'] text-[14px] font-normal leading-[1.8]">New In · Women · Men · Fabrics · Sale</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-2 items-start">
            <p className="self-stretch w-full max-w-[320px] text-[#FFFFFF] font-['Manrope'] text-[13px] font-extrabold tracking-[0.06em]">CREATORS</p>
            <p className="self-stretch w-full max-w-[320px] text-[#E7DFD3] font-['Manrope'] text-[14px] font-normal leading-[1.8]">Sell with us · Become a creator · About Adom Stores</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-2 items-start">
            <p className="self-stretch w-full max-w-[320px] text-[#FFFFFF] font-['Manrope'] text-[13px] font-extrabold tracking-[0.06em]">HELP</p>
            <p className="self-stretch w-full max-w-[320px] text-[#E7DFD3] font-['Manrope'] text-[14px] font-normal leading-[1.8]">Track an order · Shipping &amp; delivery · Returns · Contact</p>
          </div>
          <div className="flex-1 w-full flex flex-col gap-2 items-start">
            <p className="self-stretch w-full max-w-[320px] text-[#FFFFFF] font-['Manrope'] text-[13px] font-extrabold tracking-[0.06em]">ABOUT</p>
            <p className="self-stretch w-full max-w-[320px] text-[#E7DFD3] font-['Manrope'] text-[14px] font-normal leading-[1.8]">Osu, Accra · WhatsApp +233 24 000 0000 · MoMo · Visa · Mastercard</p>
          </div>
        </div>
        <p className="self-stretch w-full max-w-[1376px] text-[#B4A894] font-['Manrope'] text-[13px] font-normal">© 2026 Adom Stores — SAMPLE demo shop, Accra. Not a real store.  ·  Pay with MoMo · Visa · Mastercard · Pay on delivery</p>
      </div>
    </div>
  );
}

